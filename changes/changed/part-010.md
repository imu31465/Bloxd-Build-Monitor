# Changed — Bundle Modifications Report (Part 010 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `10 / 119` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (2842 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1284. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15207-L15209` → after: `L15207-L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15207-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15207-L15209) · [Before (L15207-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15207-L15209)

```diff
-                           share: xx.share,
-                           players: (Hx = xx.fromPlayers, Bx > 0 ? Math.min(Hx, Bx) : Hx),
-                           later: Ex
+                           share: TT.share,
+                           players: (NT = TT.fromPlayers, xT > 0 ? Math.min(NT, xT) : NT),
+                           later: wT
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15211` → after: `L15211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15211) · [Before (L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15211)

```diff
-                         var Hx
+                         var NT
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15213-L15220` → after: `L15213-L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15213-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15213-L15220) · [Before (L15213-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15213-L15220)

```diff
-                       ox = [vx.step, vx.mostLost, xx.lowestShare].filter((xx => null !== xx && Kx.includes(xx)));
-                     return [...new Set(ox)].map((Ex => {
-                       const Hx = function(xx, Ex) {
-                           const Hx = new Set([Ex]),
-                             Kx = [Ex];
-                           for (; Kx.length > 0;) {
-                             const Ex = Kx.shift();
-                             for (const rx of xx) rx.from !== Ex || Hx.has(rx.to) || (Hx.add(rx.to), Kx.push(rx.to))
+                       YT = [rT.step, rT.mostLost, TT.lowestShare].filter((TT => null !== TT && dT.includes(TT)));
+                     return [...new Set(YT)].map((wT => {
+                       const NT = function(TT, wT) {
+                           const NT = new Set([wT]),
+                             dT = [wT];
+                           for (; dT.length > 0;) {
+                             const wT = dT.shift();
+                             for (const yT of TT) yT.from !== wT || NT.has(yT.to) || (NT.add(yT.to), dT.push(yT.to))
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15222-L15225` → after: `L15222-L15225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15222-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15222-L15225) · [Before (L15222-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15222-L15225)

```diff
-                           return Hx
-                         }(xx.steps, Ex.to),
-                         vx = Kx.filter((xx => xx !== Ex && Hx.has(xx.from)));
-                       return rx(Ex, vx.map((xx => rx(xx, []))))
+                           return NT
+                         }(TT.steps, wT.to),
+                         rT = dT.filter((TT => TT !== wT && NT.has(TT.from)));
+                       return yT(wT, rT.map((TT => yT(TT, []))))
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15228` → after: `L15228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15228) · [Before (L15228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15228)

```diff
-                   if ("progressStep" === (null === vx || void 0 === vx ? void 0 : vx.kind)) {
+                   if ("progressStep" === (null === rT || void 0 === rT ? void 0 : rT.kind)) {
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15230-L15236` → after: `L15230-L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15230-L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15230-L15236) · [Before (L15230-L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15230-L15236)

```diff
-                       progression: xx
-                     } = vx, Ex = xx.values[0].players, Hx = xx.steps.filter((xx => xx.from.players >= Ex * qa)), Kx = (Hx, Kx) => ({
-                       from: Ma(xx.eventType, Hx.from.value),
-                       to: Ma(xx.eventType, Hx.to.value),
-                       isOrLater: Hx.reached > Hx.to.players,
-                       fromPlayers: Hx.from.players,
-                       lost: Hx.lost,
+                       progression: TT
+                     } = rT, wT = TT.values[0].players, NT = TT.steps.filter((TT => TT.from.players >= wT * Eu)), dT = (NT, dT) => ({
+                       from: su(TT.eventType, NT.from.value),
+                       to: su(TT.eventType, NT.to.value),
+                       isOrLater: NT.reached > NT.to.players,
+                       fromPlayers: NT.from.players,
+                       lost: NT.lost,
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15240-L15241` → after: `L15240-L15241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15240-L15241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15240-L15241) · [Before (L15240-L15241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15240-L15241)

```diff
-                         gameCategory: xx.gameCategory,
-                         eventType: xx.eventType,
+                         gameCategory: TT.gameCategory,
+                         eventType: TT.eventType,
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15244-L15248` → after: `L15244-L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15244-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15244-L15248) · [Before (L15244-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15244-L15248)

```diff
-                       share: Hx.share,
-                       players: Hx.from.players * Math.min(1, Ex > 0 && Bx > 0 ? Bx / Ex : 1),
-                       later: Kx
-                     }), rx = [vx.step, vx.mostLost, xx.lowestShare].filter((xx => null !== xx && Hx.includes(xx)));
-                     return [...new Set(rx)].map((xx => Kx(xx, Hx.slice(Hx.indexOf(xx) + 1).map((xx => Kx(xx, []))))))
+                       share: NT.share,
+                       players: NT.from.players * Math.min(1, wT > 0 && xT > 0 ? xT / wT : 1),
+                       later: dT
+                     }), yT = [rT.step, rT.mostLost, TT.lowestShare].filter((TT => null !== TT && NT.includes(TT)));
+                     return [...new Set(yT)].map((TT => dT(TT, NT.slice(NT.indexOf(TT) + 1).map((TT => dT(TT, []))))))
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15253-L15270` → after: `L15253-L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15253-L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15253-L15270) · [Before (L15253-L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15253-L15270)

```diff
-                 function ma(xx, Ex) {
-                   const Hx = op(xx);
-                   return Hx.startsWith(`${Ex}: `) ? Hx.slice(Ex.length + 2) : null
-                 }
- 
-                 function La(xx, Ex) {
-                   var Hx, Kx;
-                   const rx = function(xx) {
-                     var Ex, Hx, Kx, rx;
-                     const vx = null !== (Ex = null === (Hx = xx.playerTotals) || void 0 === Hx ? void 0 : Hx.playerTotals) && void 0 !== Ex ? Ex : {},
-                       Bx = null !== (Kx = null === (rx = xx.flow) || void 0 === rx ? void 0 : rx.edges) && void 0 !== Kx ? Kx : [];
-                     let ox = null;
-                     return cp(vx, ((Ex, Hx, Kx) => {
-                       var rx;
-                       const vx = null === (rx = xx.worldCode) || void 0 === rx ? void 0 : rx.events.find((xx => xx.isLiteralType && xx.eventType === Hx));
-                       if (!Da.test(Hx) || void 0 === vx || null !== vx.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+                 function nu(TT, wT) {
+                   const NT = Gh(TT);
+                   return NT.startsWith(`${wT}: `) ? NT.slice(wT.length + 2) : null
+                 }
+ 
+                 function vu(TT, wT) {
+                   var NT, dT;
+                   const yT = function(TT) {
+                     var wT, NT, dT, yT;
+                     const rT = null !== (wT = null === (NT = TT.playerTotals) || void 0 === NT ? void 0 : NT.playerTotals) && void 0 !== wT ? wT : {},
+                       xT = null !== (dT = null === (yT = TT.flow) || void 0 === yT ? void 0 : yT.edges) && void 0 !== dT ? dT : [];
+                     let YT = null;
+                     return Vh(rT, ((wT, NT, dT) => {
+                       var yT;
+                       const rT = null === (yT = TT.worldCode) || void 0 === yT ? void 0 : yT.events.find((TT => TT.isLiteralType && TT.eventType === NT));
+                       if (!gu.test(NT) || void 0 === rT || null !== rT.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15272-L15273` → after: `L15272-L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15272-L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15272-L15273) · [Before (L15272-L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15272-L15273)

```diff
-                             value: Ex,
-                             players: Hx
+                             value: wT,
+                             players: NT
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15275-L15276` → after: `L15275-L15276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15275-L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15275-L15276) · [Before (L15275-L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15275-L15276)

```diff
-                         })).sort(((xx, Ex) => Ex.players - xx.players)),
-                         cx = new Map(fx.map(((xx, Ex) => {
+                         })).sort(((TT, wT) => wT.players - TT.players)),
+                         oT = new Map(GT.map(((TT, wT) => {
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15278-L15280` → after: `L15278-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15278-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15278-L15280) · [Before (L15278-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15278-L15280)

```diff
-                             value: Hx
-                           } = xx;
-                           return [Hx, Ex]
+                             value: NT
+                           } = TT;
+                           return [NT, wT]
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15282` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15282) · [Before (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15282)

```diff
-                         Tx = fx.every((xx => {
+                         VT = GT.every((TT => {
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15284-L15286` → after: `L15284-L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15284-L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15284-L15286) · [Before (L15284-L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15284-L15286)

```diff
-                             value: Ex
-                           } = xx;
-                           return vx.values.includes(Ex)
+                             value: wT
+                           } = TT;
+                           return rT.values.includes(wT)
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15288` → after: `L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15288) · [Before (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15288)

```diff
-                         px = fx.slice(1).every(((xx, Ex) => {
+                         hT = GT.slice(1).every(((TT, wT) => {
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15290-L15292` → after: `L15290-L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15290-L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15290-L15292) · [Before (L15290-L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15290-L15292)

```diff
-                             players: Hx
-                           } = xx;
-                           return Hx < fx[Ex].players
+                             players: NT
+                           } = TT;
+                           return NT < GT[wT].players
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15294-L15298` → after: `L15294-L15298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15294-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15294-L15298) · [Before (L15294-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15294-L15298)

```diff
-                         hx = Bx.some((xx => {
-                           var Ex, Kx;
-                           const rx = cx.get(null !== (Ex = ma(xx.from, Hx)) && void 0 !== Ex ? Ex : ""),
-                             vx = cx.get(null !== (Kx = ma(xx.to, Hx)) && void 0 !== Kx ? Kx : "");
-                           return void 0 !== rx && void 0 !== vx && rx > vx
+                         mT = xT.some((TT => {
+                           var wT, dT;
+                           const yT = oT.get(null !== (wT = nu(TT.from, NT)) && void 0 !== wT ? wT : ""),
+                             rT = oT.get(null !== (dT = nu(TT.to, NT)) && void 0 !== dT ? dT : "");
+                           return void 0 !== yT && void 0 !== rT && yT > rT
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15300-L15304` → after: `L15300-L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15300-L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15300-L15304) · [Before (L15300-L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15300-L15304)

```diff
-                         Px = null === ox || fx[0].players > ox.values[0].players;
-                       fx.length >= na && Tx && px && !hx && Px && (ox = {
-                         gameCategory: Ex,
-                         eventType: Hx,
-                         values: fx
+                         WT = null === YT || GT[0].players > YT.values[0].players;
+                       GT.length >= lu && VT && hT && !mT && WT && (YT = {
+                         gameCategory: wT,
+                         eventType: NT,
+                         values: GT
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15306-L15309` → after: `L15306-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15306-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15306-L15309) · [Before (L15306-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15306-L15309)

```diff
-                     })), ox
-                   }(xx);
-                   if (null === rx) return [];
-                   const vx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0,
+                     })), YT
+                   }(TT);
+                   if (null === yT) return [];
+                   const rT = null !== (NT = null === (dT = TT.stats) || void 0 === dT ? void 0 : dT.rankingWindow.uniquePlayers) && void 0 !== NT ? NT : 0,
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15311-L15317` → after: `L15311-L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15311-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15311-L15317) · [Before (L15311-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15311-L15317)

```diff
-                       values: Bx,
-                       eventType: ox
-                     } = rx,
-                     fx = Bx[0].players,
-                     cx = {
-                       gameCategory: rx.gameCategory,
-                       eventType: ox,
+                       values: xT,
+                       eventType: YT
+                     } = yT,
+                     GT = xT[0].players,
+                     oT = {
+                       gameCategory: yT.gameCategory,
+                       eventType: YT,
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15320-L15325` → after: `L15320-L15325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15320-L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15320-L15325) · [Before (L15320-L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15320-L15325)

```diff
-                     Tx = Bx.slice(1).flatMap(((xx, Hx) => {
-                       const Kx = Bx[Hx];
-                       return Kx.players >= Ex && Kx.players >= fx * qa ? [{
-                         from: Kx,
-                         to: xx,
-                         lost: Kx.players - xx.players
+                     VT = xT.slice(1).flatMap(((TT, NT) => {
+                       const dT = xT[NT];
+                       return dT.players >= wT && dT.players >= GT * Eu ? [{
+                         from: dT,
+                         to: TT,
+                         lost: dT.players - TT.players
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15328-L15330` → after: `L15328-L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15328-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15328-L15330) · [Before (L15328-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15328-L15330)

```diff
-                     px = (xx, Ex) => ({
-                       from: xx.from.value,
-                       to: xx.to.value,
+                     hT = (TT, wT) => ({
+                       from: TT.from.value,
+                       to: TT.to.value,
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15332-L15333` → after: `L15332-L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15332-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15332-L15333) · [Before (L15332-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15332-L15333)

```diff
-                       fromPlayers: xx.from.players,
-                       lost: xx.lost,
+                       fromPlayers: TT.from.players,
+                       lost: TT.lost,
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15336-L15340` → after: `L15336-L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15336-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15336-L15340) · [Before (L15336-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15336-L15340)

```diff
-                       selection: cx,
-                       group: ox,
-                       share: xx.to.players / xx.from.players,
-                       players: xx.from.players * Math.min(1, fx > 0 && vx > 0 ? vx / fx : 1),
-                       later: Ex
+                       selection: oT,
+                       group: YT,
+                       share: TT.to.players / TT.from.players,
+                       players: TT.from.players * Math.min(1, GT > 0 && rT > 0 ? rT / GT : 1),
+                       later: wT
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15342-L15347` → after: `L15342-L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15342-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15342-L15347) · [Before (L15342-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15342-L15347)

```diff
-                     hx = [...Tx].sort(((xx, Ex) => Ex.lost - xx.lost))[0],
-                     Px = [...Tx].sort(((xx, Ex) => xx.to.players / xx.from.players - Ex.to.players / Ex.from.players))[0];
-                   return [...new Set([hx, Px])].flatMap((xx => {
-                     if (void 0 === xx) return [];
-                     const Ex = Tx.slice(Tx.indexOf(xx) + 1).map((xx => px(xx, [])));
-                     return [px(xx, Ex)]
+                     mT = [...VT].sort(((TT, wT) => wT.lost - TT.lost))[0],
+                     WT = [...VT].sort(((TT, wT) => TT.to.players / TT.from.players - wT.to.players / wT.from.players))[0];
+                   return [...new Set([mT, WT])].flatMap((TT => {
+                     if (void 0 === TT) return [];
+                     const wT = VT.slice(VT.indexOf(TT) + 1).map((TT => hT(TT, [])));
+                     return [hT(TT, wT)]
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15351` → after: `L15351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15351) · [Before (L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15351)

```diff
-                 function Oa(xx, Ex) {
+                 function Ju(TT, wT) {
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15353-L15359` → after: `L15353-L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15353-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15353-L15359) · [Before (L15353-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15353-L15359)

```diff
-                     share: Hx,
-                     players: Kx,
-                     later: rx,
-                     ...vx
-                   } = xx, Bx = 1 - Hx - Xa;
-                   return Bx > 0 && Kx >= Ex && vx.fromPlayers >= Ex ? {
-                     ...vx,
+                     share: NT,
+                     players: dT,
+                     later: yT,
+                     ...rT
+                   } = TT, xT = 1 - NT - Lu;
+                   return xT > 0 && dT >= wT && rT.fromPlayers >= wT ? {
+                     ...rT,
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15361` → after: `L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15361) · [Before (L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15361)

```diff
-                     score: Bx * Kx
+                     score: xT * dT
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15365-L15370` → after: `L15365-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15365-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15365-L15370) · [Before (L15365-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15365-L15370)

```diff
-                 function Wa(xx, Ex, Hx, Kx, rx, vx) {
-                   if (Hx.length < na || Hx[0].players < Kx) return null;
-                   const Bx = Hx.slice(1).flatMap(((xx, Ex) => {
-                     const vx = Hx[Ex],
-                       Bx = rx > 0 ? Math.min(vx.players, rx) : vx.players;
-                     return vx.players >= Kx ? [(1 - Math.min(1, xx.players / vx.players) - Xa) * Bx] : []
+                 function Ou(TT, wT, NT, dT, yT, rT) {
+                   if (NT.length < lu || NT[0].players < dT) return null;
+                   const xT = NT.slice(1).flatMap(((TT, wT) => {
+                     const rT = NT[wT],
+                       xT = yT > 0 ? Math.min(rT.players, yT) : rT.players;
+                     return rT.players >= dT ? [(1 - Math.min(1, TT.players / rT.players) - Lu) * xT] : []
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15374-L15391` → after: `L15374-L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15374-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15374-L15391) · [Before (L15374-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15374-L15391)

```diff
-                     eventType: xx,
-                     order: Ex,
-                     values: Hx.slice(0, wa),
-                     hasMore: Hx.length > wa,
-                     selection: vx,
-                     score: Math.max(0, ...Bx)
-                   }
-                 }
- 
-                 function ia(xx, Ex, Hx) {
-                   var Kx, rx, vx, Bx;
-                   const ox = null !== (Kx = null === (rx = xx.stats) || void 0 === rx ? void 0 : rx.rankingWindow.uniquePlayers) && void 0 !== Kx ? Kx : 0,
-                     fx = null !== (vx = null === (Bx = Ex.dropoff) || void 0 === Bx ? void 0 : Bx.mostAboveMedian) && void 0 !== vx ? vx : null;
-                   if (null === fx || ox < Hx) return null;
-                   const cx = oj(fx);
-                   if (null === cx.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: TT,
+                     order: wT,
+                     values: NT.slice(0, bu),
+                     hasMore: NT.length > bu,
+                     selection: rT,
+                     score: Math.max(0, ...xT)
+                   }
+                 }
+ 
+                 function Cu(TT, wT, NT) {
+                   var dT, yT, rT, xT;
+                   const YT = null !== (dT = null === (yT = TT.stats) || void 0 === yT ? void 0 : yT.rankingWindow.uniquePlayers) && void 0 !== dT ? dT : 0,
+                     GT = null !== (rT = null === (xT = wT.dropoff) || void 0 === xT ? void 0 : xT.mostAboveMedian) && void 0 !== rT ? rT : null;
+                   if (null === GT || YT < NT) return null;
+                   const oT = GF(GT);
+                   if (null === oT.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15393-L15396` → after: `L15393-L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15393-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15393-L15396) · [Before (L15393-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15393-L15396)

```diff
-                     minute: cx.minute,
-                     ended: cx.endedPercent,
-                     typicalEnded: cx.medianEndedPercent,
-                     score: Tx / 100 * ox
+                     minute: oT.minute,
+                     ended: oT.endedPercent,
+                     typicalEnded: oT.medianEndedPercent,
+                     score: VT / 100 * YT
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15400-L15401` → after: `L15400-L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15400-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15400-L15401) · [Before (L15400-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15400-L15401)

```diff
-                 function za(xx, Ex) {
-                   const Hx = 1 === xx.events.filter((xx => xx.eventType === Ex.eventType)).length;
+                 function Zu(TT, wT) {
+                   const NT = 1 === TT.events.filter((TT => TT.eventType === wT.eventType)).length;
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15403-L15405` → after: `L15403-L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15403-L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15403-L15405) · [Before (L15403-L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15403-L15405)

```diff
-                     gameCategory: xx.gameCategoryId,
-                     eventType: Ex.eventType,
-                     eventValue: Hx ? null : Ex.eventValue
+                     gameCategory: TT.gameCategoryId,
+                     eventType: wT.eventType,
+                     eventValue: NT ? null : wT.eventValue
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15409-L15413` → after: `L15409-L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15409-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15409-L15413) · [Before (L15409-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15409-L15413)

```diff
-                 function Na(xx, Ex) {
-                   var Hx, Kx;
-                   const rx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0,
-                     vx = [...xx.heatmaps].sort(((xx, Ex) => Ex.players.totalCount - xx.players.totalCount))[0];
-                   if (void 0 === vx || rx < Ex) return null;
+                 function Iu(TT, wT) {
+                   var NT, dT;
+                   const yT = null !== (NT = null === (dT = TT.stats) || void 0 === dT ? void 0 : dT.rankingWindow.uniquePlayers) && void 0 !== NT ? NT : 0,
+                     rT = [...TT.heatmaps].sort(((TT, wT) => wT.players.totalCount - TT.players.totalCount))[0];
+                   if (void 0 === rT || yT < wT) return null;
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15415-L15422` → after: `L15415-L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15415-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15415-L15422) · [Before (L15415-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15415-L15422)

```diff
-                     areas: Bx,
-                     total: ox
-                   } = QY(vx.players), fx = Bx[0];
-                   if (void 0 === fx || ox <= 0 || fx.count / ox < Va) return null;
-                   const cx = xx => ({
-                       x: xx.x,
-                       z: xx.z,
-                       y: xx.busiestY
+                     areas: xT,
+                     total: YT
+                   } = bR(rT.players), GT = xT[0];
+                   if (void 0 === GT || YT <= 0 || GT.count / YT < cu) return null;
+                   const oT = TT => ({
+                       x: TT.x,
+                       z: TT.z,
+                       y: TT.busiestY
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15424)

```diff
-                     Tx = fx.count / ox;
+                     VT = GT.count / YT;
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15427-L15432` → after: `L15427-L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15427-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15427-L15432) · [Before (L15427-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15427-L15432)

```diff
-                     category: vx.gameCategoryId,
-                     square: cx(fx),
-                     share: Tx,
-                     next: Bx.slice(1, 1 + la).filter((xx => xx.count / ox >= Ia)).map((xx => ({
-                       square: cx(xx),
-                       share: xx.count / ox
+                     category: rT.gameCategoryId,
+                     square: oT(GT),
+                     share: VT,
+                     next: xT.slice(1, 1 + ju).filter((TT => TT.count / YT >= Ku)).map((TT => ({
+                       square: oT(TT),
+                       share: TT.count / YT
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15435)

```diff
-                       gameCategory: vx.gameCategoryId,
+                       gameCategory: rT.gameCategoryId,
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15439-L15454` → after: `L15439-L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15439-L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15439-L15454) · [Before (L15439-L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15439-L15454)

```diff
-                     score: (Tx - Va) * rx
-                   }
-                 }
-                 const Ca = /^(?:checkpoint|wave|island|zone|level)s?$/, sa = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function xR(xx, Ex) {
-                   var Hx, Kx, rx, vx;
-                   if (! function(xx) {
-                       var Ex, Hx, Kx, rx;
-                       const vx = xx.worldCode;
-                       return [...(null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.functions) && void 0 !== Ex ? Ex : []).map((xx => xx.name)), ...(null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.constants) && void 0 !== Hx ? Hx : []).map((xx => xx.name)), ...( … [truncated]
-                     }(xx)) return null;
-                   const Bx = xx.heatmaps.some((xx => xx.players.totalCount > 0 || xx.events.some((xx => xx.heatmap.totalCount > 0)))),
-                     ox = xx.missing.some((xx => Fa.test(xx)));
-                   if ((null !== (Hx = null === (Kx = xx.flow) || void 0 === Kx ? void 0 : Kx.edges.length) && void 0 !== Hx ? Hx : 0) > 0 || Ex.progressions.length > 0 || Bx || ox) return null;
-                   const fx = Object.values(null !== (rx = null === (vx = xx.playerTotals) || void 0 === vx ? void 0 : vx.playerTotals) && void 0 !== rx ? rx : {}).flatMap((xx => Object.keys(xx)));
+                     score: (VT - cu) * yT
+                   }
+                 }
+                 const tu = /^(?:checkpoint|wave|island|zone|level)s?$/, Qu = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function Hu(TT, wT) {
+                   var NT, dT, yT, rT;
+                   if (! function(TT) {
+                       var wT, NT, dT, yT;
+                       const rT = TT.worldCode;
+                       return [...(null !== (wT = null === rT || void 0 === rT ? void 0 : rT.functions) && void 0 !== wT ? wT : []).map((TT => TT.name)), ...(null !== (NT = null === rT || void 0 === rT ? void 0 : rT.constants) && void 0 !== NT ? NT : []).map((TT => TT.name)), ...( … [truncated]
+                     }(TT)) return null;
+                   const xT = TT.heatmaps.some((TT => TT.players.totalCount > 0 || TT.events.some((TT => TT.heatmap.totalCount > 0)))),
+                     YT = TT.missing.some((TT => eu.test(TT)));
+                   if ((null !== (NT = null === (dT = TT.flow) || void 0 === dT ? void 0 : dT.edges.length) && void 0 !== NT ? NT : 0) > 0 || wT.progressions.length > 0 || xT || YT) return null;
+                   const GT = Object.values(null !== (yT = null === (rT = TT.playerTotals) || void 0 === rT ? void 0 : rT.playerTotals) && void 0 !== yT ? yT : {}).flatMap((TT => Object.keys(TT)));
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15457)

```diff
-                     line: MZ(xx.worldCode, fx),
+                     line: pB(TT.worldCode, GT),
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15462-L15475` → after: `L15462-L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15462-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15462-L15475) · [Before (L15462-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15462-L15475)

```diff
-                 function ER(xx) {
-                   var Ex, Hx, Kx, rx;
-                   const vx = jY(xx),
-                     Bx = null !== (Ex = null === (Hx = xx.stats) || void 0 === Hx ? void 0 : Hx.rankingWindow.uniquePlayers) && void 0 !== Ex ? Ex : 0,
-                     ox = Bx >= Qa && Bx < ba,
-                     fx = ox ? Qa : ba,
-                     cx = function(xx, Ex) {
-                       return xx.flatMap((xx => {
-                         const Hx = Oa(xx, Ex);
-                         if (null === Hx) return [];
-                         const Kx = xx.later.map((xx => Oa(xx, Ex))).filter((xx => null !== xx && xx.lost >= Hx.lost * Ua)).sort(((xx, Ex) => Ex.lost - xx.lost))[0];
-                         return [void 0 === Kx ? Hx : {
-                           ...Hx,
-                           next: Kx
+                 function Tf(TT) {
+                   var wT, NT, dT, yT;
+                   const rT = RR(TT),
+                     xT = null !== (wT = null === (NT = TT.stats) || void 0 === NT ? void 0 : NT.rankingWindow.uniquePlayers) && void 0 !== wT ? wT : 0,
+                     YT = xT >= Uu && xT < Xu,
+                     GT = YT ? Uu : Xu,
+                     oT = function(TT, wT) {
+                       return TT.flatMap((TT => {
+                         const NT = Ju(TT, wT);
+                         if (null === NT) return [];
+                         const dT = TT.later.map((TT => Ju(TT, wT))).filter((TT => null !== TT && TT.lost >= NT.lost * qu)).sort(((TT, wT) => wT.lost - TT.lost))[0];
+                         return [void 0 === dT ? NT : {
+                           ...NT,
+                           next: dT
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15477-L15482` → after: `L15477-L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15477-L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15477-L15482) · [Before (L15477-L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15477-L15482)

```diff
-                       })).sort(((xx, Ex) => Ex.score - xx.score)).slice(0, ya)
-                     }([...ea(xx, vx, fx), ...La(xx, fx)], fx),
-                     Tx = null !== (Kx = ox ? function(xx, Ex, Hx) {
-                       var Kx, rx;
-                       const vx = Bj(null !== (Kx = null === (rx = xx.playerTotals) || void 0 === rx ? void 0 : rx.playerTotals) && void 0 !== Kx ? Kx : {}, Ex)[0];
-                       if (void 0 === vx) return null;
+                       })).sort(((TT, wT) => wT.score - TT.score)).slice(0, Pu)
+                     }([...pu(TT, rT, GT), ...vu(TT, GT)], GT),
+                     VT = null !== (dT = YT ? function(TT, wT, NT) {
+                       var dT, yT;
+                       const rT = YF(null !== (dT = null === (yT = TT.playerTotals) || void 0 === yT ? void 0 : yT.playerTotals) && void 0 !== dT ? dT : {}, wT)[0];
+                       if (void 0 === rT) return null;
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15484-L15485` → after: `L15484-L15485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15484-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15484-L15485) · [Before (L15484-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15484-L15485)

```diff
-                         eventType: Bx
-                       } = vx, ox = vx.values.map((xx => {
+                         eventType: xT
+                       } = rT, YT = rT.values.map((TT => {
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15487-L15489` → after: `L15487-L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15487-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15487-L15489) · [Before (L15487-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15487-L15489)

```diff
-                           value: Ex,
-                           players: Hx
-                         } = xx;
+                           value: wT,
+                           players: NT
+                         } = TT;
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15491-L15492` → after: `L15491-L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15491-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15491-L15492) · [Before (L15491-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15491-L15492)

```diff
-                           name: Ma(Bx, Ex),
-                           players: Hx
+                           name: su(xT, wT),
+                           players: NT
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15494-L15496` → after: `L15494-L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15494-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15494-L15496) · [Before (L15494-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15494-L15496)

```diff
-                       })), fx = {
-                         gameCategory: vx.gameCategory,
-                         eventType: Bx,
+                       })), GT = {
+                         gameCategory: rT.gameCategory,
+                         eventType: xT,
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15498-L15500` → after: `L15498-L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15498-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15498-L15500) · [Before (L15498-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15498-L15500)

```diff
-                       }, cx = Wa(Bx, "number", ox, Ex, Hx, fx), Tx = vx.steps.filter((xx => xx.from.players >= ka && 1 - xx.share > Xa)).sort(((xx, Ex) => xx.share - Ex.share || Ex.lost - xx.lost))[0];
-                       return "ladder" !== (null === cx || void 0 === cx ? void 0 : cx.kind) || void 0 === Tx ? cx : {
-                         ...cx,
+                       }, oT = Ou(xT, "number", YT, wT, NT, GT), VT = rT.steps.filter((TT => TT.from.players >= zu && 1 - TT.share > Lu)).sort(((TT, wT) => TT.share - wT.share || wT.lost - TT.lost))[0];
+                       return "ladder" !== (null === oT || void 0 === oT ? void 0 : oT.kind) || void 0 === VT ? oT : {
+                         ...oT,
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15502-L15506` → after: `L15502-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15502-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15502-L15506) · [Before (L15502-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15502-L15506)

```diff
-                           from: Ma(Bx, Tx.from.value),
-                           to: Ma(Bx, Tx.to.value),
-                           fromPlayers: Tx.from.players,
-                           reached: Tx.reached,
-                           isOrLater: Tx.reached > Tx.to.players
+                           from: su(xT, VT.from.value),
+                           to: su(xT, VT.to.value),
+                           fromPlayers: VT.from.players,
+                           reached: VT.reached,
+                           isOrLater: VT.reached > VT.to.players
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15509-L15515` → after: `L15509-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15509-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15509-L15515) · [Before (L15509-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15509-L15515)

```diff
-                     }(xx, fx, Bx) : null) && void 0 !== Kx ? Kx : 0 === cx.length ? function(xx, Ex, Hx) {
-                       var Kx, rx;
-                       let vx = null;
-                       return cp(null !== (Kx = null === (rx = xx.playerTotals) || void 0 === rx ? void 0 : rx.playerTotals) && void 0 !== Kx ? Kx : {}, ((xx, Kx, rx) => {
-                         if (!Da.test(Kx)) return;
-                         const Bx = Wa(Kx, "players", Object.entries(rx).map((xx => {
-                           let [Ex, Hx] = xx;
+                     }(TT, GT, xT) : null) && void 0 !== dT ? dT : 0 === oT.length ? function(TT, wT, NT) {
+                       var dT, yT;
+                       let rT = null;
+                       return Vh(null !== (dT = null === (yT = TT.playerTotals) || void 0 === yT ? void 0 : yT.playerTotals) && void 0 !== dT ? dT : {}, ((TT, dT, yT) => {
+                         if (!gu.test(dT)) return;
+                         const xT = Ou(dT, "players", Object.entries(yT).map((TT => {
+                           let [wT, NT] = TT;
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15517-L15518` → after: `L15517-L15518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15517-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15517-L15518) · [Before (L15517-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15517-L15518)

```diff
-                             name: Ex,
-                             players: Hx
+                             name: wT,
+                             players: NT
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15520-L15522` → after: `L15520-L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15520-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15520-L15522) · [Before (L15520-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15520-L15522)

```diff
-                         })).sort(((xx, Ex) => Ex.players - xx.players)), Ex, Hx, {
-                           gameCategory: xx,
-                           eventType: Kx,
+                         })).sort(((TT, wT) => wT.players - TT.players)), wT, NT, {
+                           gameCategory: TT,
+                           eventType: dT,
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15525-L15537` → after: `L15525-L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15525-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15525-L15537) · [Before (L15525-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15525-L15537)

```diff
-                         "ladder" === (null === Bx || void 0 === Bx ? void 0 : Bx.kind) && (null === vx || Bx.values[0].players > vx.values[0].players) && (vx = Bx)
-                       })), vx
-                     }(xx, fx, Bx) : null,
-                     px = null === Tx ? cx : [Tx],
-                     hx = ia(xx, vx, fx),
-                     Px = null !== (rx = function(xx, Ex) {
-                       var Hx, Kx;
-                       const rx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0;
-                       if (rx < Ex) return null;
-                       let vx = null;
-                       for (const Bx of xx.heatmaps)
-                         for (const Hx of Bx.events) {
-                           if (!tP(Hx.eventType) || null !== NT(Hx.eventType, Hx.eventValue, xx.worldCode)) continue;
+                         "ladder" === (null === xT || void 0 === xT ? void 0 : xT.kind) && (null === rT || xT.values[0].players > rT.values[0].players) && (rT = xT)
+                       })), rT
+                     }(TT, GT, xT) : null,
+                     hT = null === VT ? oT : [VT],
+                     mT = Cu(TT, rT, GT),
+                     WT = null !== (yT = function(TT, wT) {
+                       var NT, dT;
+                       const yT = null !== (NT = null === (dT = TT.stats) || void 0 === dT ? void 0 : dT.rankingWindow.uniquePlayers) && void 0 !== NT ? NT : 0;
+                       if (yT < wT) return null;
+                       let rT = null;
+                       for (const xT of TT.heatmaps)
+                         for (const NT of xT.events) {
+                           if (!XW(NT.eventType) || null !== QV(NT.eventType, NT.eventValue, TT.worldCode)) continue;
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15539-L15542` → after: `L15539-L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15539-L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15539-L15542) · [Before (L15539-L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15539-L15542)

```diff
-                             areas: Kx,
-                             total: rx
-                           } = QY(Hx.heatmap), ox = Kx[0];
-                           void 0 === ox || rx < Ex || ox.count / rx < Va || null !== vx && ox.count <= vx.count || (vx = {
+                             areas: dT,
+                             total: yT
+                           } = bR(NT.heatmap), YT = dT[0];
+                           void 0 === YT || yT < wT || YT.count / yT < cu || null !== rT && YT.count <= rT.count || (rT = {
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15544` → after: `L15544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15544) · [Before (L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15544)

```diff
-                             category: Bx.gameCategoryId,
+                             category: xT.gameCategoryId,
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15546-L15548` → after: `L15546-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15546-L15548) · [Before (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15546-L15548)

```diff
-                               x: ox.x,
-                               z: ox.z,
-                               y: ox.busiestY
+                               x: YT.x,
+                               z: YT.z,
+                               y: YT.busiestY
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15550-L15553` → after: `L15550-L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15550-L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15550-L15553) · [Before (L15550-L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15550-L15553)

```diff
-                             count: ox.count,
-                             total: rx,
-                             death: "" === Hx.eventValue ? null : `${Hx.eventType}: ${Hx.eventValue}`,
-                             selection: za(Bx, Hx)
+                             count: YT.count,
+                             total: yT,
+                             death: "" === NT.eventValue ? null : `${NT.eventType}: ${NT.eventValue}`,
+                             selection: Zu(xT, NT)
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15556-L15558` → after: `L15556-L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15556-L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15556-L15558) · [Before (L15556-L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15556-L15558)

```diff
-                       return null === vx ? null : {
-                         ...vx,
-                         score: (vx.count / vx.total - Va) * rx
+                       return null === rT ? null : {
+                         ...rT,
+                         score: (rT.count / rT.total - cu) * yT
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15560-L15571` → after: `L15560-L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15560-L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15560-L15571) · [Before (L15560-L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15560-L15571)

```diff
-                     }(xx, fx)) && void 0 !== rx ? rx : Na(xx, fx),
-                     Zx = null !== hx && (0 === px.length || hx.score > px[0].score) ? [hx, ...px] : px,
-                     jx = (null === Px ? Zx : [...Zx, Px]).map((xx => ox ? {
-                       ...xx,
-                       fewPlayers: Bx
-                     } : xx)),
-                     Yx = xR(xx, vx);
-                   return null === Yx ? jx : [...jx, Yx]
-                 }
- 
-                 function HR(xx) {
-                   return ` ${xx.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const KR=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function rR(xx,Ex){const Hx=HR(Ex);switch(xx.kind){case"step":{const Ex=function(xx){var Ex,Hx;return nu … [truncated]
+                     }(TT, GT)) && void 0 !== yT ? yT : Iu(TT, GT),
+                     BT = null !== mT && (0 === hT.length || mT.score > hT[0].score) ? [mT, ...hT] : hT,
+                     FT = (null === WT ? BT : [...BT, WT]).map((TT => YT ? {
+                       ...TT,
+                       fewPlayers: xT
+                     } : TT)),
+                     RT = Hu(TT, rT);
+                   return null === RT ? FT : [...FT, RT]
+                 }
+ 
+                 function wf(TT) {
+                   return ` ${TT.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Nf=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function df(TT,wT){const NT=wf(wT);switch(TT.kind){case"step":{const wT=function(TT){var wT,NT;return nu … [truncated]
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15573` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15573) · [Before (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15573)

```diff
-                     Ex[1]
+                     wT[1]
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15576` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15576) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15576)

```diff
-                     Ex[2]
+                     wT[2]
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15578)

```diff
-                   `]}(xx).some((xx=>function(xx,Ex){const Hx=HR(Ex).trim();return""!==Hx&&xx.includes(`
+                   `]}(TT).some((TT=>function(TT,wT){const NT=wf(wT).trim();return""!==NT&&TT.includes(`
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15580` → after: `L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15580) · [Before (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15580)

```diff
-                     Hx
+                     NT
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15582)

```diff
-                   `)}(Hx,xx)));return Kx(xx.to)||Kx(xx.from)&&null!==Ex&&Hx.includes(`
+                   `)}(NT,TT)));return dT(TT.to)||dT(TT.from)&&null!==wT&&NT.includes(`
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15584)

```diff
-                     Ex
+                     wT
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15586` → after: `L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15586) · [Before (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15586)

```diff
-                   `)}case"deaths":case"place":{const{square:Hx}=xx;return function(xx){return[...xx.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((xx=>({x:Number(xx[1]),z:Number(xx[2])})))}(Ex).some((xx=>function(xx,Ex){return xx.x>=Ex.x&&xx.x<Ex.x+RY& … [truncated]
+                   `)}case"deaths":case"place":{const{square:NT}=TT;return function(TT){return[...TT.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((TT=>({x:Number(TT[1]),z:Number(TT[2])})))}(wT).some((TT=>function(TT,wT){return TT.x>=wT.x&&TT.x<wT.x+kR& … [truncated]
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15588` → after: `L15588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15588) · [Before (L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15588)

```diff
-                     Kx
+                     dT
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15592)

```diff
-                     Kx
+                     dT
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15596)

```diff
-                     Kx
+                     dT
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15600) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15600)

```diff
-                     Kx
+                     dT
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15604` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15604) · [Before (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15604)

```diff
-                     xx
+                     TT
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15606)

```diff
-                   `)))}}}function vR(xx,Ex,Hx){if("young"===Hx){var Kx;const Hx=[xx.reduce(((xx,Ex)=>"unseen"!==Ex.kind&&(null===xx||Ex.score>xx.score)?Ex:xx),null),null!==(Kx=xx.find((xx=>"unseen"===xx.kind)))&&void 0!==Kx?Kx:null].find((xx=>null!==xx&&!rR(xx,Ex)));return void 0 … [truncated]
+                   `)))}}}function yf(TT,wT,NT){if("young"===NT){var dT;const NT=[TT.reduce(((TT,wT)=>"unseen"!==wT.kind&&(null===TT||wT.score>TT.score)?wT:TT),null),null!==(dT=TT.find((TT=>"unseen"===TT.kind)))&&void 0!==dT?dT:null].find((TT=>null!==TT&&!df(TT,wT)));return void 0 … [truncated]
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15608` → after: `L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15608) · [Before (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15608)

```diff
-                     xx
+                     TT
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15611` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15611) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15611)

```diff
-                     Kx[2]
+                     dT[2]
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15615) · [Before (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15615)

```diff
-                     xx
+                     TT
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15618` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15618) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15618)

```diff
-                     Ex
+                     wT
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15622` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15622) · [Before (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15622)

```diff
-                     xx.x
+                     TT.x
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15625` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15625) · [Before (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15625)

```diff
-                     xx.x + Hx
+                     TT.x + NT
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15627` → after: `L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15627) · [Before (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15627)

```diff
-                     xx.z
+                     TT.z
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15630)

```diff
-                     xx.z + Hx
+                     TT.z + NT
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15633` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15633) · [Before (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15633)

```diff
-                     Ex ? ` (height y ${xx.y})` : ""
+                     wT ? ` (height y ${TT.y})` : ""
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15637` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15637) · [Before (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15637)

```diff
-                     xx.x + Ex
+                     TT.x + wT
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15639` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15639) · [Before (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15639)

```diff
-                     xx.z + Ex
+                     TT.z + wT
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15641` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15641) · [Before (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15641)

```diff
-                   `}const TR=/^(?:by|of|from|to|in|at|on|the|a|an|with|and|or|death|deaths|die|died|dies|dead|fell|slain|burnt|froze|frozen|wave|level|round|stage|checkpoint|zone|island)$/;function pR(xx,Ex){if(null===xx)return[`
+                   `}const of=/^(?:by|of|from|to|in|at|on|the|a|an|with|and|or|death|deaths|die|died|dies|dead|fell|slain|burnt|froze|frozen|wave|level|round|stage|checkpoint|zone|island)$/;function Vf(TT,wT){if(null===TT)return[`
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15643)

```diff
-                     Ex("deaths")
+                     wT("deaths")
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15645) · [Before (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15645)

```diff
-                   `];const Hx=xx.indexOf(": "),Kx=-1===Hx?null:function(xx){const Ex=xx.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((xx=>""!==xx));return Ex.length>0&&Ex.length<=3&&Ex.every((xx=>/^[A-Za-z]+$/.test(xx)&&!/^[a-z]{3,}ed$/i.test(xx)&&!TR.test(xx.toLowe … [truncated]
+                   `];const NT=TT.indexOf(": "),dT=-1===NT?null:function(TT){const wT=TT.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((TT=>""!==TT));return wT.length>0&&wT.length<=3&&wT.every((TT=>/^[A-Za-z]+$/.test(TT)&&!/^[a-z]{3,}ed$/i.test(TT)&&!of.test(TT.toLowe … [truncated]
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15647` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15647) · [Before (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15647)

```diff
-                     Ex("deaths logged as")
+                     wT("deaths logged as")
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15651` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15651) · [Before (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15651)

```diff
-                     Kx
+                     dT
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15654)

```diff
-                     Ex("deaths")
+                     wT("deaths")
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15658` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15658) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15658)

```diff
-                     xx.to
+                     TT.to
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15661` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15661) · [Before (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15661)

```diff
-                     Hx("or later")
+                     NT("or later")
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15665) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15665)

```diff
-                     vB(xx.group)
+                     Gx(TT.group)
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15667)

```diff
-                     xx.from
+                     TT.from
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15670` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15670) · [Before (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15670)

```diff
-                     xx.to
+                     TT.to
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15674` → after: `L15674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15674) · [Before (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15674)

```diff
-                     BB(xx.lost)
+                     ox(TT.lost)
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15677` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15677) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15677)

```diff
-                     Hx("of the")
+                     NT("of the")
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15680` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15680) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15680)

```diff
-                     BB(xx.fromPlayers)
+                     ox(TT.fromPlayers)
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15683` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15683) · [Before (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15683)

```diff
-                     Hx("players who reached")
+                     NT("players who reached")
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15686` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15686) · [Before (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15686)

```diff
-                     xx.from
+                     TT.from
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15689` → after: `L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15689) · [Before (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15689)

```diff
-                     Hx("didn't reach")
+                     NT("didn't reach")
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15692` → after: `L15692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15692) · [Before (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15692)

```diff
-                     rx
+                     yT
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15694)

```diff
-                     fx
+                     GT
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15697)

```diff
-                     vx
+                     rT
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15700` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15700) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15700)

```diff
-                     Hx("in 100 players who get to")
+                     NT("in 100 players who get to")
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15703` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15703) · [Before (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15703)

```diff
-                     xx.from
+                     TT.from
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15706` → after: `L15706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15706) · [Before (L15706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15706)

```diff
-                     Hx("don't get to")
+                     NT("don't get to")
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15709` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15709) · [Before (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15709)

```diff
-                     rx
+                     yT
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15713` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15713) · [Before (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15713)

```diff
-                     vx
+                     rT
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15716` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15716) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15716)

```diff
-                     Hx("of every 100 players who reach")
+                     NT("of every 100 players who reach")
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15719` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15719) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15719)

```diff
-                     xx.from
+                     TT.from
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15721` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15721) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15721)

```diff
-                     BB(xx.fromPlayers)
+                     ox(TT.fromPlayers)
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15723` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15723) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15723)

```diff
-                     Hx("don't reach")
+                     NT("don't reach")
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15726` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15726) · [Before (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15726)

```diff
-                     rx
+                     yT
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15728)

```diff
-                     BB(xx.fromPlayers - xx.lost)
+                     ox(TT.fromPlayers - TT.lost)
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15730) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15730)

```diff
-                     fx
+                     GT
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15734` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15734) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15734)

```diff
-                     vx
+                     rT
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15737)

```diff
-                     Hx("of every 100 players who reach")
+                     NT("of every 100 players who reach")
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15740)

```diff
-                     xx.from
+                     TT.from
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15743)

```diff
-                     Hx("don't reach")
+                     NT("don't reach")
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15746)

```diff
-                     rx
+                     yT
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15748` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15748) · [Before (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15748)

```diff
-                       BB(xx.lost)
+                       ox(TT.lost)
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15751` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15751) · [Before (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15751)

```diff
-                       Hx("of")
+                       NT("of")
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15754` → after: `L15754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15754) · [Before (L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15754)

```diff
-                       BB(xx.fromPlayers)
+                       ox(TT.fromPlayers)
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15756` → after: `L15756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15756) · [Before (L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15756)

```diff
-                       fx
+                       GT
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15759) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15759)

```diff
-                     Hx("in")
+                     NT("in")
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15762)

```diff
-                     xx.category
+                     TT.category
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15766) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15766)

```diff
-                     BB(xx.count)
+                     ox(TT.count)
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15769) · [Before (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15769)

```diff
-                     Hx("of")
+                     NT("of")
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15772)

```diff
-                     BB(xx.total)
+                     ox(TT.total)
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15774) · [Before (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15774)

```diff
-                   `:null,Bx=BR(xx.count,xx.total),ox=pR(xx.death,Hx);return Ex?{label:2*xx.count>xx.total?Hx("Most deaths"):Hx("Many deaths"),parts:[null!==vx&&void 0!==vx?vx:`
+                   `:null,xT=rf(TT.count,TT.total),YT=Vf(TT.death,NT);return wT?{label:2*TT.count>TT.total?NT("Most deaths"):NT("Many deaths"),parts:[null!==rT&&void 0!==rT?rT:`
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15776` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15776) · [Before (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15776)

```diff
-                     Bx
+                     xT
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15779) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15779)

```diff
-                     Hx("in 100")
+                     NT("in 100")
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15783` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15783) · [Before (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15783)

```diff
-                     Hx("happen near")
+                     NT("happen near")
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15786)

```diff
-                     cR(xx.square)
+                     Gf(TT.square)
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15789` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15789) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15789)

```diff
-                     rx
+                     yT
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15793) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15793)

```diff
-                     Hx("Death hotspot")
+                     NT("Death hotspot")
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15796) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15796)

```diff
-                     rx
+                     yT
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15798` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15798) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15798)

```diff
-                   `,parts:[null!==vx&&void 0!==vx?vx:`
+                   `,parts:[null!==rT&&void 0!==rT?rT:`
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15800` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15800) · [Before (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15800)

```diff
-                     Bx
+                     xT
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15803` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15803) · [Before (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15803)

```diff
-                     Hx("of every 100")
+                     NT("of every 100")
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15807` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15807) · [Before (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15807)

```diff
-                     rx
+                     yT
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15810` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15810) · [Before (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15810)

```diff
-                     Hx("in the past week happened at")
+                     NT("in the past week happened at")
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15813` → after: `L15813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15813) · [Before (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15813)

```diff
-                     fR(xx.square)
+                     Yf(TT.square)
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15817)

```diff
-                     Hx("in")
+                     NT("in")
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15820)

```diff
-                     xx.category
+                     TT.category
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15824) · [Before (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15824)

```diff
-                     Hx("near")
+                     NT("near")
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15827` → after: `L15827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15827) · [Before (L15827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15827)

```diff
-                     cR(xx.square)
+                     Gf(TT.square)
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15830)

```diff
-                     Kx
+                     dT
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15832` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15832) · [Before (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15832)

```diff
-                     rx
+                     yT
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15835` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15835) · [Before (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15835)

```diff
-                     Hx("in 100 minutes of play")
+                     NT("in 100 minutes of play")
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15839` → after: `L15839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15839) · [Before (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15839)

```diff
-                     fR(Ex, !1)
+                     Yf(wT, !1)
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15841` → after: `L15841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15841) · [Before (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15841)

```diff
-                       BR(Kx, 1)
+                       rf(dT, 1)
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15844` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15844) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15844)

```diff
-                       Hx("of 100")
+                       NT("of 100")
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15847)

```diff
-                     Hx("Busiest place")
+                     NT("Busiest place")
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15850` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15850) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15850)

```diff
-                     Kx
+                     dT
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15854` → after: `L15854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15854) · [Before (L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15854)

```diff
-                     fR(xx.square)
+                     Yf(TT.square)
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15856` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15856) · [Before (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15856)

```diff
-                     Hx("with")
+                     NT("with")
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15859` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15859) · [Before (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15859)

```diff
-                     rx
+                     yT
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15862` → after: `L15862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15862) · [Before (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15862)

```diff
-                     Hx("of every 100 minutes played")
+                     NT("of every 100 minutes played")
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15865` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15865) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15865)

```diff
-                     0 === vx.length ? "" : `; ${Hx("next busiest")}: ${vx.join(", ")}`
+                     0 === rT.length ? "" : `; ${NT("next busiest")}: ${rT.join(", ")}`
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15869` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15869) · [Before (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15869)

```diff
-                     Kx
+                     dT
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15871` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15871) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15871)

```diff
-                     BB(rx)
+                     ox(yT)
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15874)

```diff
-                     0 === Ex ? ` ${Hx("players")}` : ""
+                     0 === wT ? ` ${NT("players")}` : ""
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15878` → after: `L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15878) · [Before (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15878)

```diff
-                     Hx("Players per")
+                     NT("Players per")
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15881` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15881) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15881)

```diff
-                     xx.eventType
+                     TT.eventType
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15884) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15884)

```diff
-                     Hx("event")
+                     NT("event")
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15888` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15888) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15888)

```diff
-                     Hx("Players at each")
+                     NT("Players at each")
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15891` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15891) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15891)

```diff
-                     xx.eventType
+                     TT.eventType
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15894` → after: `L15894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15894) · [Before (L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15894)

```diff
-                     oR(vx.from, vx.to)
+                     xf(rT.from, rT.to)
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15897` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15897) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15897)

```diff
-                     vx.isOrLater ? ` ${Hx("or later")}` : ""
+                     rT.isOrLater ? ` ${NT("or later")}` : ""
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15900` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15900) · [Before (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15900)

```diff
-                     Hx("loses the most")
+                     NT("loses the most")
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15902` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15902) · [Before (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15902)

```diff
-                     BB(vx.fromPlayers)
+                     ox(rT.fromPlayers)
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15905` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15905) · [Before (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15905)

```diff
-                     BB(vx.reached)
+                     ox(rT.reached)
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15908)

```diff
-                     Hx("players")
+                     NT("players")
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15912` → after: `L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15912) · [Before (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15912)

```diff
-                     rx
+                     yT
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15914` → after: `L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15914) · [Before (L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15914)

```diff
-                     Ex.join(", ")
+                     wT.join(", ")
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15917` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15917) · [Before (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15917)

```diff
-                     xx.hasMore ? ", \u2026" : ""
+                     TT.hasMore ? ", \u2026" : ""
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15920` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15920) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15920)

```diff
-                     Bx
+                     xT
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15924)

```diff
-                     rx
+                     yT
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15927` → after: `L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15927) · [Before (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15927)

```diff
-                     Hx("This line, first inside")
+                     NT("This line, first inside")
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15930` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15930) · [Before (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15930)

```diff
-                     Hx("would log it")
+                     NT("would log it")
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15933` → after: `L15933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15933) · [Before (L15933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15933)

```diff
-                     Hx("between minute")
+                     NT("between minute")
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15936)

```diff
-                     xx.minute - 1
+                     TT.minute - 1
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15939` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15939) · [Before (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15939)

```diff
-                     Hx("and")
+                     NT("and")
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15942` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15942) · [Before (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15942)

```diff
-                     xx.minute
+                     TT.minute
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15946` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15946) · [Before (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15946)

```diff
-                     Hx("Minute")
+                     NT("Minute")
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15949` → after: `L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15949) · [Before (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15949)

```diff
-                     xx.minute
+                     TT.minute
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15953` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15953) · [Before (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15953)

```diff
-                     xx.ended
+                     TT.ended
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15956` → after: `L15956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15956) · [Before (L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15956)

```diff
-                     Hx("in 100 plays end")
+                     NT("in 100 plays end")
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15959` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15959) · [Before (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15959)

```diff
-                     Kx
+                     dT
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15961` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15961) · [Before (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15961)

```diff
-                     Hx("most games")
+                     NT("most games")
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15963` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15963) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15963)

```diff
-                     xx.typicalEnded
+                     TT.typicalEnded
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15966` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15966) · [Before (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15966)

```diff
-                     xx.ended
+                     TT.ended
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15969)

```diff
-                     Hx("of every 100 sessions end")
+                     NT("of every 100 sessions end")
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15972` → after: `L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15972) · [Before (L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15972)

```diff
-                     Kx
+                     dT
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15975` → after: `L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15975) · [Before (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15975)

```diff
-                     Hx("in a typical Bloxd game")
+                     NT("in a typical Bloxd game")
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15977` → after: `L15977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15977) · [Before (L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15977)

```diff
-                     xx.typicalEnded
+                     TT.typicalEnded
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15980` → after: `L15980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15980) · [Before (L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15980)

```diff
-                     Hx("do")
+                     NT("do")
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15984` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15984) · [Before (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15984)

```diff
-                     Hx("Only")
+                     NT("Only")
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15987` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15987) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15987)

```diff
-                     BB(xx.fewPlayers)
+                     ox(TT.fewPlayers)
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15990)

```diff
-                     Hx("players this week, so this is a hint.")
+                     NT("players this week, so this is a hint.")
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15994` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15994) · [Before (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15994)

```diff
-                     Hx("Only")
+                     NT("Only")
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15997` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L15997) · [Before (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L15997)

```diff
-                     BB(xx.fewPlayers)
+                     ox(TT.fewPlayers)
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16000` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16000) · [Before (L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16000)

```diff
-                     Hx("players this week, so this is a hint:")
+                     NT("players this week, so this is a hint:")
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16004` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16004) · [Before (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16004)

```diff
-                     Bx
+                     xT
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16007` → after: `L16007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16007) · [Before (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16007)

```diff
-                     rx
+                     yT
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16009` → after: `L16009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16009) · [Before (L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16009)

```diff
-                   `,...vx]:[Bx,...Kx.parts]}}function ZR(xx,Ex){var Hx,Kx;const rx=null!==(Hx=null===(Kx=xx.stats)||void 0===Kx?void 0:Kx.rankingWindow.uniquePlayers)&&void 0!==Hx?Hx:0;return xx.heatmaps.flatMap((Hx=>Hx.events.flatMap((Kx=>{if(!tP(Kx.eventType)||null!==NT(Kx.even … [truncated]
+                   `,...rT]:[xT,...dT.parts]}}function Wf(TT,wT){var NT,dT;const yT=null!==(NT=null===(dT=TT.stats)||void 0===dT?void 0:dT.rankingWindow.uniquePlayers)&&void 0!==NT?NT:0;return TT.heatmaps.flatMap((NT=>NT.events.flatMap((dT=>{if(!XW(dT.eventType)||null!==QV(dT.even … [truncated]
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16011` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16011) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16011)

```diff
-                     Kx.eventType
+                     dT.eventType
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16013` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16013) · [Before (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16013)

```diff
-                     Kx.eventValue
+                     dT.eventValue
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16015` → after: `L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16015) · [Before (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16015)

```diff
-                   `,selection:za(Hx,Kx),score:(ox.count/Bx-Va)*rx}]}))))}function jR(xx){var Ex,Hx;if((null!==(Ex=null===(Hx=xx.stats)||void 0===Hx?void 0:Hx.rankingWindow.uniquePlayers)&&void 0!==Ex?Ex:0)<ba)return[];const Kx=ia(xx,jY(xx),ba),rx=Na(xx,ba);return[...null===Kx?[]: … [truncated]
+                   `,selection:Zu(NT,dT),score:(YT.count/xT-cu)*yT}]}))))}function Bf(TT){var wT,NT;if((null!==(wT=null===(NT=TT.stats)||void 0===NT?void 0:NT.rankingWindow.uniquePlayers)&&void 0!==wT?wT:0)<Xu)return[];const dT=Cu(TT,RR(TT),Xu),yT=Iu(TT,Xu);return[...null===dT?[]: … [truncated]
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16017` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16017) · [Before (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16017)

```diff
-                     Ex[Hx - 1]
+                     wT[NT - 1]
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16020` → after: `L16020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16020) · [Before (L16020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16020)

```diff
-                     xx
+                     TT
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16022` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16022) · [Before (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16022)

```diff
-                   `])).some((xx=>dR.test(xx)))&&!Ex.some((xx=>GR.test(xx)))}(op(xx.to))&&xx.players>=SR&&xx.players>=xx.fromPlayers*YR));if(1!==rx.length)return null;const[vx]=rx;return{step:Ex.from,fromPlayers:vx.fromPlayers,event:op(vx.to),players:vx.players}}function RR(xx){re … [truncated]
+                   `])).some((TT=>Sf.test(TT)))&&!wT.some((TT=>Af.test(TT)))}(Gh(TT.to))&&TT.players>=Rf&&TT.players>=TT.fromPlayers*Ff));if(1!==yT.length)return null;const[rT]=yT;return{step:wT.from,fromPlayers:rT.fromPlayers,event:Gh(rT.to),players:rT.players}}function uf(TT){re … [truncated]
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16024-L16025` → after: `L16024-L16025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16024-L16025) · [Before (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16024-L16025)

```diff
-                     Bx.params[rx]
-                   })`;return lZ(vx,Bx.callback,Bx.params[Ex],Hx,ox,Kx)}}function IR(xx){return Ex=>{const Hx=MZ(Ex,[]);return null!==Hx&&xx.test(Hx.code)?Hx:null}}const lR=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),yR=new … [truncated]
+                     xT.params[yT]
+                   })`;return qB(rT,xT.callback,xT.params[wT],NT,YT,dT)}}function Pf(TT){return wT=>{const NT=pB(wT,[]);return null!==NT&&TT.test(NT.code)?NT:null}}const qf=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),zf=new … [truncated]
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16027` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16027) · [Before (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16027)

```diff
-                     Ex("and")
+                     wT("and")
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16031` → after: `L16031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16031) · [Before (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16031)

```diff
-                     xx
+                     TT
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16034` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16034) · [Before (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16034)

```diff
-                     Ex
+                     wT
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16036` → after: `L16036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16036) · [Before (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16036)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ft(xx,Ex){return xx.filter((xx=>xx.fromPlayers>=Math.max(xt,Ex*Et)&&1-xx.reached/xx.fromPlayers>sR)).sort(((xx,Ex)=>xx.reached/xx.fromPlayers-Ex.reached/Ex.fromPlayers||Ex.fromPlayers-Ex.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Vk(TT,wT){return TT.filter((TT=>TT.fromPlayers>=Math.max(wk,wT*Nk)&&1-TT.reached/TT.fromPlayers>Tk)).sort(((TT,wT)=>TT.reached/TT.fromPlayers-wT.reached/wT.fromPlayers||wT.fromPlayers-wT.reached … [truncated]
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16038) · [Before (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16038)

```diff
-                     fx.from.split(" / ").slice(0, -1).join(" / ")
+                     GT.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16040` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16040) · [Before (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16040)

```diff
-                     xx.type
+                     TT.type
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16042` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16042) · [Before (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16042)

```diff
-                   `,Kx=null!==(Bx=vx.get(Hx))&&void 0!==Bx?Bx:{steps:[],firstPlayers:0,lastFrom:fx.from,lastNumber:-1/0};Kx.steps.push({from:Bt(fx.from),to:Bt(fx.to),fromPlayers:fx.fromPlayers,reached:fx.players,isEnd:!1}),Kx.firstPlayers=Math.max(Kx.firstPlayers,fx.fromPlayers), … [truncated]
+                   `,dT=null!==(xT=rT.get(NT))&&void 0!==xT?xT:{steps:[],firstPlayers:0,lastFrom:GT.from,lastNumber:-1/0};dT.steps.push({from:Yk(GT.from),to:Yk(GT.to),fromPlayers:GT.fromPlayers,reached:GT.players,isEnd:!1}),dT.firstPlayers=Math.max(dT.firstPlayers,GT.fromPlayers), … [truncated]
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16044` → after: `L16044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16044) · [Before (L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16044)

```diff
-                     Ex.type
+                     wT.type
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16047` → after: `L16047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16047) · [Before (L16047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16047)

```diff
-                     Ex.value
+                     wT.value
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16049-L16050` → after: `L16049-L16050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16049-L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16049-L16050) · [Before (L16049-L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16049-L16050)

```diff
-                   `)})),Hx=void 0===xx?fx.steps:[...fx.steps,{from:Bt(xx.from),to:Bt(xx.to),fromPlayers:xx.fromPlayers,reached:xx.players,isEnd:!0}];Hx.length>=CR&&fx.firstPlayers>=Ex&&(null===ox||fx.firstPlayers>ox.firstPlayers)&&(ox={steps:Hx,firstPlayers:fx.firstPlayers})}retu … [truncated]
-                     Ex.toLocaleString("en-US")
+                   `)})),NT=void 0===TT?GT.steps:[...GT.steps,{from:Yk(TT.from),to:Yk(TT.to),fromPlayers:TT.fromPlayers,reached:TT.players,isEnd:!0}];NT.length>=Hf&&GT.firstPlayers>=wT&&(null===YT||GT.firstPlayers>YT.firstPlayers)&&(YT={steps:NT,firstPlayers:GT.firstPlayers})}retu … [truncated]
+                     wT.toLocaleString("en-US")
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16052` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16052) · [Before (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16052)

```diff
-                     Ex
+                     wT
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16055` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16055) · [Before (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16055)

```diff
-                     Hx(xx.fromPlayers)
+                     NT(TT.fromPlayers)
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16058-L16059` → after: `L16058-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16058-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16058-L16059) · [Before (L16058-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16058-L16059)

```diff
-                     Hx(xx.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,Wv.f)(Ex,Kx,(0,Wv.n)("\\d,.")).length>0}(xx,Hx))).slice(0,"young"===Kx?0:OY(Kx)?rt:Kt)}function Yt(xx,Ex,Hx,Kx){const rx=OY(Hx),vx=Ex[0]===xx.steps[0],Bx=Kx(vx?"Hardest steps":"Next hardest steps"),ox="week"===xx.since?Kx("pas … [truncated]
+                     NT(TT.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,tr.d)(wT,dT,(0,tr.i)("\\d,.")).length>0}(TT,NT))).slice(0,"young"===dT?0:CR(dT)?rk:yk)}function Ak(TT,wT,NT,dT){const yT=CR(NT),rT=wT[0]===TT.steps[0],xT=dT(rT?"Hardest steps":"Next hardest steps"),YT="week"===TT.since?dT("pas … [truncated]
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16061` → after: `L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16061) · [Before (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16061)

```diff
-                     Bx
+                     xT
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16063` → after: `L16063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16063) · [Before (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16063)

```diff
-                     ox
+                     YT
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16066` → after: `L16066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16066) · [Before (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16066)

```diff
-                     Kx("get to")
+                     dT("get to")
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16069` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16069) · [Before (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16069)

```diff
-                     Ex.to
+                     wT.to
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16073` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16073) · [Before (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16073)

```diff
-                     xx.isFew ? `${BB(vx)} ${Kx("of the")} ${BB(Ex.fromPlayers)}` : `${Bx=vx,ox=Ex.fromPlayers,String(Bx>0?Math.max(1,Math.round(Bx/ox*100)):0)} ${Kx("in 100")}`
+                     TT.isFew ? `${ox(rT)} ${dT("of the")} ${ox(wT.fromPlayers)}` : `${xT=rT,YT=wT.fromPlayers,String(xT>0?Math.max(1,Math.round(xT/YT*100)):0)} ${dT("in 100")}`
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16076` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16076) · [Before (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16076)

```diff
-                     Kx("players who get to")
+                     dT("players who get to")
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16079` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16079) · [Before (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16079)

```diff
-                     Ex.from
+                     wT.from
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16082` → after: `L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16082) · [Before (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16082)

```diff
-                     Kx("don't")
+                     dT("don't")
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16085` → after: `L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16085) · [Before (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16085)

```diff
-                     rx
+                     yT
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16089` → after: `L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16089) · [Before (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16089)

```diff
-                     Math.round(vx / Ex.fromPlayers * 100)
+                     Math.round(rT / wT.fromPlayers * 100)
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16092` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16092) · [Before (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16092)

```diff
-                     BB(Ex.fromPlayers)
+                     ox(wT.fromPlayers)
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16095` → after: `L16095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16095) · [Before (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16095)

```diff
-                     BB(Ex.reached)
+                     ox(wT.reached)
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16098` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16098) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16098)

```diff
-                     Kx("players")
+                     dT("players")
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16100` → after: `L16100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16100) · [Before (L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16100)

```diff
-                       cx
+                       oT
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16103-L16104` → after: `L16103-L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16103-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16103-L16104) · [Before (L16103-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16103-L16104)

```diff
-                       Kx("get no further")
-                     }) `,fx]}}))}}const St=10,dt=.25,Gt=.9,ut=20,Rt=.15,tt=5,At=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,bt=3,Qt=3,nt=2,wt=5,Dt=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       dT("get no further")
+                     }) `,GT]}}))}}const Dk=10,Mk=.25,uk=.9,fk=20,kk=.15,Xk=5,Uk=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,lk=3,bk=3,gk=2,ek=5,Lk=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16106` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16106) · [Before (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16106)

```diff
-                     xx.eventType
+                     TT.eventType
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16109` → after: `L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16109) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16109)

```diff
-                     Hx
+                     NT
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16111` → after: `L16111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16111) · [Before (L16111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16111)

```diff
-                   `))})))return null;const Ex=Object.fromEntries(xx.values.map((xx=>{let{value:Ex,players:Hx}=xx;return[Ex,Hx]}))),Hx=Bj({[xx.gameCategory]:{[xx.eventType]:Ex}},tt)[0];if(void 0===Hx)return null;const Kx=Hx.steps.filter((xx=>xx.from.players>=tt&&1-xx.share>Rt)).so … [truncated]
+                   `))})))return null;const wT=Object.fromEntries(TT.values.map((TT=>{let{value:wT,players:NT}=TT;return[wT,NT]}))),NT=YF({[TT.gameCategory]:{[TT.eventType]:wT}},Xk)[0];if(void 0===NT)return null;const dT=NT.steps.filter((TT=>TT.from.players>=Xk&&1-TT.share>kk)).so … [truncated]
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16113` → after: `L16113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16113) · [Before (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16113)

```diff
-                     Zx
+                     BT
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16115` → after: `L16115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16115) · [Before (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16115)

```diff
-                     jx
+                     FT
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16119` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16119) · [Before (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16119)

```diff
-                     pB(Ex)
+                     Bx(wT)
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16123` → after: `L16123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16123) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16123)

```diff
-                     Ex
+                     wT
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16127` → after: `L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16127) · [Before (L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16127)

```diff
-                     Ex
+                     wT
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16131` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16131) · [Before (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16131)

```diff
-                     Ex
+                     wT
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16133` → after: `L16133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16133) · [Before (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16133)

```diff
-                   es `))}))}function lt(xx,Ex){const Hx=xx.valueKeys.length<=Ex.valueKeys.length?xx:Ex,Kx=new Set(Hx===xx?Ex.valueKeys:xx.valueKeys),rx=Hx.valueKeys.filter((xx=>Kx.has(xx))).length;return rx>0&&2*rx>=Hx.valueKeys.length}function yt(xx,Ex,Hx){const Kx="young"===Ex, … [truncated]
+                   es `))}))}function qk(TT,wT){const NT=TT.valueKeys.length<=wT.valueKeys.length?TT:wT,dT=new Set(NT===TT?wT.valueKeys:TT.valueKeys),yT=NT.valueKeys.filter((TT=>dT.has(TT))).length;return yT>0&&2*yT>=NT.valueKeys.length}function zk(TT,wT,NT){const dT="young"===wT, … [truncated]
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16135` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16135) · [Before (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16135)

```diff
-                     Ut(xx, Kx, vx, Hx)
+                     sk(TT, dT, rT, NT)
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16139` → after: `L16139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16139) · [Before (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16139)

```diff
-                     BB(rx.players)
+                     ox(yT.players)
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16142` → after: `L16142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16142) · [Before (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16142)

```diff
-                     Kx("players so far")
+                     dT("players so far")
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16146` → after: `L16146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16146) · [Before (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16146)

```diff
-                     BB(rx.players)
+                     ox(yT.players)
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16149` → after: `L16149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16149) · [Before (L16149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16149)

```diff
-                     Kx("players sent it")
+                     dT("players sent it")
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16152` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16152) · [Before (L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16152)

```diff
-                     Hx
+                     NT
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16156` → after: `L16156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16156) · [Before (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16156)

```diff
-                     rx
+                     yT
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16158` → after: `L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16158) · [Before (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16158)

```diff
-                     BB(vx)
+                     ox(rT)
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16161` → after: `L16161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16161) · [Before (L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16161)

```diff
-                     0 === Hx || Ex ? ` ${Kx("players")}` : ""
+                     0 === NT || wT ? ` ${dT("players")}` : ""
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16165` → after: `L16165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16165) · [Before (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16165)

```diff
-                     xx.join(", ")
+                     TT.join(", ")
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16168` → after: `L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16168) · [Before (L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16168)

```diff
-                     rx.hasMore ? ", \u2026" : ""
+                     yT.hasMore ? ", \u2026" : ""
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16172` → after: `L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16172) · [Before (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16172)

```diff
-                     vx
+                     rT
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16174` → after: `L16174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16174) · [Before (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16174)

```diff
-                     Hx
+                     NT
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16177` → after: `L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16177) · [Before (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16177)

```diff
-                     vx
+                     rT
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16179` → after: `L16179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16179) · [Before (L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16179)

```diff
-                       Hx
+                       NT
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16182` → after: `L16182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16182) · [Before (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16182)

```diff
-                       rx.isFirstAndLast ? "" : `, ${Kx("most first")}`
+                       yT.isFirstAndLast ? "" : `, ${dT("most first")}`
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16185` → after: `L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16185) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16185)

```diff
-                     rx.to
+                     yT.to
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16188` → after: `L16188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16188) · [Before (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16188)

```diff
-                     Kx("or later")
+                     dT("or later")
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16192` → after: `L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16192) · [Before (L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16192)

```diff
-                     BB(rx.fromPlayers)
+                     ox(yT.fromPlayers)
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16195` → after: `L16195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16195) · [Before (L16195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16195)

```diff
-                     Kx("players got to")
+                     dT("players got to")
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16198` → after: `L16198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16198) · [Before (L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16198)

```diff
-                     rx.from
+                     yT.from
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16200` → after: `L16200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16200) · [Before (L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16200)

```diff
-                     Kx("only")
+                     dT("only")
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16203` → after: `L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16203) · [Before (L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16203)

```diff
-                     BB(rx.reached)
+                     ox(yT.reached)
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16206` → after: `L16206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16206) · [Before (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16206)

```diff
-                     Kx("got to")
+                     dT("got to")
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16209` → after: `L16209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16209) · [Before (L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16209)

```diff
-                     xx
+                     TT
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16211` → after: `L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16211) · [Before (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16211)

```diff
-                     Hx
+                     NT
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16214` → after: `L16214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16214) · [Before (L16214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16214)

```diff
-                     rx.from
+                     yT.from
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16217` → after: `L16217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16217) · [Before (L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16217)

```diff
-                     xx
+                     TT
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16220` → after: `L16220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16220) · [Before (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16220)

```diff
-                     Kx("loses the most")
+                     dT("loses the most")
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16222` → after: `L16222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16222) · [Before (L16222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16222)

```diff
-                     BB(rx.fromPlayers)
+                     ox(yT.fromPlayers)
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16225` → after: `L16225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16225) · [Before (L16225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16225)

```diff
-                     BB(rx.reached)
+                     ox(yT.reached)
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16228` → after: `L16228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16228) · [Before (L16228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16228)

```diff
-                     Kx("players")
+                     dT("players")
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16230` → after: `L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16230) · [Before (L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16230)

```diff
-                     Hx
+                     NT
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16232` → after: `L16232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16232) · [Before (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16232)

```diff
-                     Kx("few players")
+                     dT("few players")
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16236` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16236) · [Before (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16236)

```diff
-                     Kx("the usual number is about")
+                     dT("the usual number is about")
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16239` → after: `L16239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16239) · [Before (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16239)

```diff
-                     Bv(rx.median)
+                     or(yT.median)
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16241` → after: `L16241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16241) · [Before (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16241)

```diff
-                     Kx("this week")
+                     dT("this week")
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16244` → after: `L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16244) · [Before (L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16244)

```diff
-                     Kx("the middle number this week is")
+                     dT("the middle number this week is")
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16247` → after: `L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16247) · [Before (L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16247)

```diff
-                     Bv(rx.median)
+                     or(yT.median)
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16249` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16249) · [Before (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16249)

```diff
-                     Kx("and half are between")
+                     dT("and half are between")
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16252` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16252) · [Before (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16252)

```diff
-                     Bv(rx.p25)
+                     or(yT.p25)
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16255` → after: `L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16255) · [Before (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16255)

```diff
-                     Kx("and")
+                     dT("and")
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16258` → after: `L16258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16258) · [Before (L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16258)

```diff
-                     Bv(rx.p75)
+                     or(yT.p75)
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16260` → after: `L16260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16260) · [Before (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16260)

```diff
-                       BB(rx.players)
+                       ox(yT.players)
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16263` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16263) · [Before (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16263)

```diff
-                       Kx("players")
+                       dT("players")
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16266` → after: `L16266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16266) · [Before (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16266)

```diff
-                       xx
+                       TT
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16269` → after: `L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16269) · [Before (L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16269)

```diff
-                     2 * rx.count > rx.total ? Kx("most happen near") : Kx("lots happen near")
+                     2 * yT.count > yT.total ? dT("most happen near") : dT("lots happen near")
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16272` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16272) · [Before (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16272)

```diff
-                     rx.x + xx
+                     yT.x + TT
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16274` → after: `L16274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16274) · [Before (L16274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16274)

```diff
-                     rx.z + xx
+                     yT.z + TT
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16276` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16276) · [Before (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16276)

```diff
-                     Kx("this week")
+                     dT("this week")
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16279-L16282` → after: `L16279-L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16279-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16279-L16282) · [Before (L16279-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16279-L16282)

```diff
-                     function(xx, Ex) {
-                       const Hx = Ex > 0 ? Math.round(xx / Ex * 100) : 0;
-                       return String(xx > 0 ? Math.max(1, Hx) : 0)
-                     }(rx.count, rx.total)
+                     function(TT, wT) {
+                       const NT = wT > 0 ? Math.round(TT / wT * 100) : 0;
+                       return String(TT > 0 ? Math.max(1, NT) : 0)
+                     }(yT.count, yT.total)
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16285` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16285) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16285)

```diff
-                     Kx("of every 100 in the past week happened at")
+                     dT("of every 100 in the past week happened at")
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16288` → after: `L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16288) · [Before (L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16288)

```diff
-                     rx.x
+                     yT.x
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16291` → after: `L16291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16291) · [Before (L16291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16291)

```diff
-                     Kx("to")
+                     dT("to")
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16294` → after: `L16294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16294) · [Before (L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16294)

```diff
-                     rx.x + xx
+                     yT.x + TT
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16296` → after: `L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16296) · [Before (L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16296)

```diff
-                     rx.z
+                     yT.z
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16299` → after: `L16299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16299) · [Before (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16299)

```diff
-                     Kx("to")
+                     dT("to")
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16302` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16302) · [Before (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16302)

```diff
-                     rx.z + xx
+                     yT.z + TT
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16304-L16306` → after: `L16304-L16306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16304-L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16304-L16306) · [Before (L16304-L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16304-L16306)

```diff
-                   `}}}Hx(8855);const kt=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Mt=/(\d+(?:\.\d+)?)\s?%/g,Jt=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
-                     ",EA=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${xA}`,"
-                     g "),HA=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
+                   `}}}NT(8837);const ak=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,pk=/(\d+(?:\.\d+)?)\s?%/g,nk=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
+                     ",NX=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${wX}`,"
+                     g "),dX=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16322` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16322) · [Before (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16322)

```diff
-                     `]$/g,"")})),...(null!==(Ex=xx.calls)&&void 0!==Ex?Ex:[]).flatMap((xx=>{let{strings:Ex}=xx;return Ex})),...(null!==(Hx=xx.messages)&&void 0!==Hx?Hx:[]).map((xx=>{let{text:Ex}=xx;return Ex})),...xx.playerText,...xx.events.flatMap((xx=>{let{eventType:Ex,values:H … [truncated]
+                     `]$/g,"")})),...(null!==(wT=TT.calls)&&void 0!==wT?wT:[]).flatMap((TT=>{let{strings:wT}=TT;return wT})),...(null!==(NT=TT.messages)&&void 0!==NT?NT:[]).map((TT=>{let{text:wT}=TT;return wT})),...TT.playerText,...TT.events.flatMap((TT=>{let{eventType:wT,values:N … [truncated]
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16327` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16327) · [Before (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16327)

```diff
-                     }( ? ![\\w$])`).test(xx)||(0,Wv.f)(xx,new RegExp(`
+                     }( ? ![\\w$])`).test(TT)||(0,tr.d)(TT,new RegExp(`
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16331` → after: `L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16331) · [Before (L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16331)

```diff
-                     s *= ( ? ![ => ])`),Wv.p).length>0||YZ(xx,Ex)||new RegExp(`( ? : ^ | [{
+                     s *= ( ? ![ => ])`),tr.m).length>0||SB(TT,wT)||new RegExp(`( ? : ^ | [{
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16337` → after: `L16337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16337) · [Before (L16337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16337)

```diff
-                         `,"m").test(xx)}const PA=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,ZA=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                         `,"m").test(TT)}const BX=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,FX=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16354` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16354) · [Before (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16354)

```diff
-                               const Kx = [...Ex.playerText, ...(null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : []).map((xx => {
+                               const dT = [...wT.playerText, ...(null !== (NT = wT.messages) && void 0 !== NT ? NT : []).map((TT => {
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16363-L16364` → after: `L16363-L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16363-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16363-L16364) · [Before (L16363-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16363-L16364)

```diff
-                                 const xx = null !== (vx = null !== (Bx = null !== (ox = fx[1]) && void 0 !== ox ? ox : fx[2]) && void 0 !== Bx ? Bx : fx[3]) && void 0 !== vx ? vx : fx[4];
-                                 for (const [Ex] of(0, Wv.f)(xx, PA, (0, Wv.n)("\\w/:."))) {
+                                 const TT = null !== (rT = null !== (xT = null !== (YT = GT[1]) && void 0 !== YT ? YT : GT[2]) && void 0 !== xT ? xT : GT[3]) && void 0 !== rT ? rT : GT[4];
+                                 for (const [wT] of(0, tr.d)(TT, BX, (0, tr.i)("\\w/:."))) {
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16373` → after: `L16373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16373) · [Before (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16373)

```diff
-                               return `(?:${xx.split("|").map((xx=>`[${xx[0].toUpperCase()}${xx[0]}]${xx.slice(1)}`)).join("|")})`
+                               return `(?:${TT.split("|").map((TT=>`[${TT[0].toUpperCase()}${TT[0]}]${TT.slice(1)}`)).join("|")})`
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16378` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16378) · [Before (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16378)

```diff
-                               aA = `${uA}(?:\\s+(?:${uA}|\\d{1,3}))*`,
+                               fX = `${uX}(?:\\s+(?:${uX}|\\d{1,3}))*`,
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16383-L16385` → after: `L16383-L16385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16383-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16383-L16385) · [Before (L16383-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16383-L16385)

```diff
-                               QA = new RegExp(`\\b${dA}\\s+${GA}the\\s+((?:(?:${bA})\\s+){1,3}(?:[a-z]+\\s+)?(?:${RA}))\\b`, "gi"),
-                               nA = new RegExp(`\\b${dA}\\s+${GA}(?:(the|a|an)\\s+)?(${aA}(?:\\s+(?:${RA}))?)(?![\\w'\u2019-])`, "g"),
-                               wA = new RegExp(`\\b${SA("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${aA}(?:\\s+(?:${RA}))?|(?:( … [truncated]
+                               bX = new RegExp(`\\b${DX}\\s+${MX}the\\s+((?:(?:${lX})\\s+){1,3}(?:[a-z]+\\s+)?(?:${kX}))\\b`, "gi"),
+                               gX = new RegExp(`\\b${DX}\\s+${MX}(?:(the|a|an)\\s+)?(${fX}(?:\\s+(?:${kX}))?)(?![\\w'\u2019-])`, "g"),
+                               eX = new RegExp(`\\b${AX("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${fX}(?:\\s+(?:${kX}))?|(?:( … [truncated]
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16397` → after: `L16397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16397) · [Before (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16397)

```diff
-                               return (null !== (Ex = null === (Hx = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(xx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : "").trim()
+                               return (null !== (wT = null === (NT = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(TT)) || void 0 === NT ? void 0 : NT[1]) && void 0 !== wT ? wT : "").trim()
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16401` → after: `L16401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16401) · [Before (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16401)

```diff
-                               return xx.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((xx => "" !== xx)).map((xx => xx.length > 4 && xx.endsWith("ies") ? `${xx.slice(0,-3)}y` : xx.length > 3 && /[^s]s$/.test(xx) ? xx.slice(0, -1) : xx))
+                               return TT.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((TT => "" !== TT)).map((TT => TT.length > 4 && TT.endsWith("ies") ? `${TT.slice(0,-3)}y` : TT.length > 3 && /[^s]s$/.test(TT) ? TT.slice(0, -1) : TT))
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16405-L16406` → after: `L16405-L16406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16405-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16405-L16406) · [Before (L16405-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16405-L16406)

```diff
-                               const Hx = Ex.map((xx => xx.length > 2 && /[^aeiou]y$/.test(xx) ? `${Nv(xx.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(xx) ? `${Nv(xx.slice(0,-1))}(?:e?s|e)?` : `${Nv(xx)}(?:e?s)?`)).join("[\\s_-]*");
-                               return (0, Wv.f)(xx, new RegExp(`${Hx}(?![a-z\\d])`), (0, Wv.n)("a-z\\d")).length > 0
+                               const NT = wT.map((TT => TT.length > 2 && /[^aeiou]y$/.test(TT) ? `${Tx(TT.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(TT) ? `${Tx(TT.slice(0,-1))}(?:e?s|e)?` : `${Tx(TT)}(?:e?s)?`)).join("[\\s_-]*");
+                               return (0, tr.d)(TT, new RegExp(`${NT}(?![a-z\\d])`), (0, tr.i)("a-z\\d")).length > 0
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16415` → after: `L16415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16415) · [Before (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16415)

```diff
-                                 vx = new RegExp(`^(?:${RA})$`).test(rx) && Hx.length > 1 ? Hx.slice(0, -1) : Hx,
+                                 rT = new RegExp(`^(?:${kX})$`).test(yT) && NT.length > 1 ? NT.slice(0, -1) : NT,
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16439` → after: `L16439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16439) · [Before (L16439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16439)

```diff
-                               if ((null !== (Hx = xx.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Hx ? Hx : []).length >= 3 && ! function(xx) {
+                               if ((null !== (NT = TT.match(/[A-Za-z][\w'-]*/g)) && void 0 !== NT ? NT : []).length >= 3 && ! function(TT) {
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16441` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16441) · [Before (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16441)

```diff
-                                   const Hx = null !== (Ex = xx.replace(gA, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Ex ? Ex : [],
+                                   const NT = null !== (wT = TT.replace(KX, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== wT ? wT : [],
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16448` → after: `L16448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16448) · [Before (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16448)

```diff
-                                   if ((!/^[A-Z]/.test(Bx[0]) || VA.test(xx.slice(0, Bx.index))) && JA(Ex)) rx(Ex, Bx.index + Bx[0].length - Ex.length, null !== (vx = Bx[1]) && void 0 !== vx ? vx : null)
+                                   if ((!/^[A-Z]/.test(xT[0]) || jX.test(TT.slice(0, xT.index))) && nX(wT)) yT(wT, xT.index + xT[0].length - wT.length, null !== (rT = xT[1]) && void 0 !== rT ? rT : null)
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16455` → after: `L16455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16455) · [Before (L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16455)

```diff
-                               const Hx = null !== (Ex = UA(xx).pop()) && void 0 !== Ex ? Ex : "";
+                               const NT = null !== (wT = sX(TT).pop()) && void 0 !== wT ? wT : "";
```

#### 1611. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16464` → after: `L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16464) · [Before (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16464)

```diff
-                                   Hx.push(null !== (Kx = null !== (rx = Ex[1]) && void 0 !== rx ? rx : Ex[2]) && void 0 !== Kx ? Kx : Ex[3])
+                                   NT.push(null !== (dT = null !== (yT = wT[1]) && void 0 !== yT ? yT : wT[2]) && void 0 !== dT ? dT : wT[3])
```

#### 1612. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16470` → after: `L16470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16470) · [Before (L16470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16470)

```diff
-                                 Hx.push(null !== (vx = Bx[1]) && void 0 !== vx ? vx : Bx[2])
+                                 NT.push(null !== (rT = xT[1]) && void 0 !== rT ? rT : xT[2])
```

#### 1613. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16502` → after: `L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16502) · [Before (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16502)

```diff
-                               const Hx = null !== (Ex = UA(xx).pop()) && void 0 !== Ex ? Ex : "";
+                               const NT = null !== (wT = sX(TT).pop()) && void 0 !== wT ? wT : "";
```

#### 1614. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16518-L16519` → after: `L16518-L16519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16518-L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16518-L16519) · [Before (L16518-L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16518-L16519)

```diff
-                                 hx = null === (Kx = null === Tx ? null !== (rx = null === px || void 0 === px ? void 0 : px[2]) && void 0 !== rx ? rx : null === px || void 0 === px ? void 0 : px[3] : null !== (vx = null !== (Bx = Tx[1]) && void 0 !== Bx ? Bx : Tx[2]) && void 0 != … [truncated]
-                                 Px = (null !== (ox = null !== (fx = null === Tx || void 0 === Tx ? void 0 : Tx[4]) && void 0 !== fx ? fx : null === px || void 0 === px ? void 0 : px[1]) && void 0 !== ox ? ox : "").toLowerCase();
+                                 mT = null === (dT = null === VT ? null !== (yT = null === hT || void 0 === hT ? void 0 : hT[2]) && void 0 !== yT ? yT : null === hT || void 0 === hT ? void 0 : hT[3] : null !== (rT = null !== (xT = VT[1]) && void 0 !== xT ? xT : VT[2]) && void 0 != … [truncated]
+                                 WT = (null !== (YT = null !== (GT = null === VT || void 0 === VT ? void 0 : VT[4]) && void 0 !== GT ? GT : null === hT || void 0 === hT ? void 0 : hT[1]) && void 0 !== YT ? YT : "").toLowerCase();
```

#### 1615. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16525` → after: `L16525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16525) · [Before (L16525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16525)

```diff
-                                 return [...Ex.names.filter((xx => (0, Wv.f)(Ex.gameText, new RegExp(`${Nv(xx.toLowerCase())}(?![\\w$])`), (0, Wv.n)("\\w$")).length > 0)), ...(null !== (jx = null === Hx || void 0 === Hx ? void 0 : Hx.events) && void 0 !== jx ? jx : []).flatMap((xx … [truncated]
+                                 return [...wT.names.filter((TT => (0, tr.d)(wT.gameText, new RegExp(`${Tx(TT.toLowerCase())}(?![\\w$])`), (0, tr.i)("\\w$")).length > 0)), ...(null !== (FT = null === NT || void 0 === NT ? void 0 : NT.events) && void 0 !== FT ? FT : []).flatMap((TT … [truncated]
```

#### 1616. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16530` → after: `L16530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16530) · [Before (L16530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16530)

```diff
-                                 })), ...(null !== (Yx = null === Hx || void 0 === Hx ? void 0 : Hx.calls) && void 0 !== Yx ? Yx : []).flatMap((xx => {
+                                 })), ...(null !== (RT = null === NT || void 0 === NT ? void 0 : NT.calls) && void 0 !== RT ? RT : []).flatMap((TT => {
```

#### 1617. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16544` → after: `L16544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16544) · [Before (L16544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16544)

```diff
-                               return [...Ex.texts, ...(null !== (cx = null === Hx || void 0 === Hx ? void 0 : Hx.messages) && void 0 !== cx ? cx : []).map((xx => {
+                               return [...wT.texts, ...(null !== (oT = null === NT || void 0 === NT ? void 0 : NT.messages) && void 0 !== oT ? oT : []).map((TT => {
```

#### 1618. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16549` → after: `L16549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16549) · [Before (L16549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16549)

```diff
-                               }))].some((xx => ` ${CA(xx)} `.includes(` ${Zx} `))) ? {
+                               }))].some((TT => ` ${HX(TT)} `.includes(` ${BT} `))) ? {
```

#### 1619. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16562` → after: `L16562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16562) · [Before (L16562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16562)

```diff
-                               for (const [, Kx] of(0, Wv.f)(KZ(xx), Kb, Wv.p)) Ex.has(Kx) || xZ.includes(Kx) || Hx.includes(Kx) || Hx.push(Kx);
+                               for (const [, dT] of(0, tr.d)(yB(TT), yU, tr.m)) wT.has(dT) || wB.includes(dT) || NT.includes(dT) || NT.push(dT);
```

#### 1620. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16578` → after: `L16578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16578) · [Before (L16578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16578)

```diff
-                               if (void 0 === Kx || 0 === Kx.length || !vb.test(`${null!==xx&&void 0!==xx?xx:""}\n${null!==Hx&&void 0!==Hx?Hx:""}`)) return null;
+                               if (void 0 === dT || 0 === dT.length || !xU.test(`${null!==TT&&void 0!==TT?TT:""}\n${null!==NT&&void 0!==NT?NT:""}`)) return null;
```

#### 1621. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16585) · [Before (L16585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16585)

```diff
-                                   return null !== (Ex = ob[xx.toLowerCase()]) && void 0 !== Ex ? Ex : Number(xx)
+                                   return null !== (wT = GU[TT.toLowerCase()]) && void 0 !== wT ? wT : Number(TT)
```

#### 1622. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16594` → after: `L16594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16594) · [Before (L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16594)

```diff
-                               const vx = Kx.reduce(((xx, Ex) => Ex.timeMs < xx.timeMs ? Ex : xx));
+                               const rT = dT.reduce(((TT, wT) => wT.timeMs < TT.timeMs ? wT : TT));
```

#### 1623. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16663` → after: `L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16663) · [Before (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16663)

```diff
-                               return (0, Wv.f)(xx, new RegExp(`${Cv(Ex)}(?![\\w$])`, "g"), Wv.p).flatMap((Hx => /(?:^|[{,\n])\s*$/.test(xx.slice(0, Hx.index)) && /^\s*:/.test(xx.slice(Hx.index + Ex.length)) ? [] : [Hx.index]))
+                               return (0, tr.d)(TT, new RegExp(`${wx(wT)}(?![\\w$])`, "g"), tr.m).flatMap((NT => /(?:^|[{,\n])\s*$/.test(TT.slice(0, NT.index)) && /^\s*:/.test(TT.slice(NT.index + wT.length)) ? [] : [NT.index]))
```

#### 1624. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16721` → after: `L16721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16721) · [Before (L16721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16721)

```diff
-                               const rx = null === (Kx = new RegExp(`\\b${xx}\\s*\\(([^()]*)\\)`).exec(Ex)) || void 0 === Kx ? void 0 : Kx[1],
+                               const yT = null === (dT = new RegExp(`\\b${TT}\\s*\\(([^()]*)\\)`).exec(wT)) || void 0 === dT ? void 0 : dT[1],
```

#### 1625. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16735` → after: `L16735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16735) · [Before (L16735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16735)

```diff
-                                 Bx = new Map((null !== (Hx = Ex.functions) && void 0 !== Hx ? Hx : []).map((xx => [xx.name, xx]))),
+                                 xT = new Map((null !== (NT = wT.functions) && void 0 !== NT ? NT : []).map((TT => [TT.name, TT]))),
```

#### 1626. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16748` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16748) · [Before (L16748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16748)

```diff
-                                     return [...Ex.events, ...null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : [], ...null !== (Kx = Ex.calls) && void 0 !== Kx ? Kx : []].some((Ex => {
+                                     return [...wT.events, ...null !== (NT = wT.messages) && void 0 !== NT ? NT : [], ...null !== (dT = wT.calls) && void 0 !== dT ? dT : []].some((wT => {
```

#### 1627. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16770` → after: `L16770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16770) · [Before (L16770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16770)

```diff
-                               const px = null !== (Kx = null === (rx = Ex.callbacks.find((xx => xx.name === cx))) || void 0 === rx ? void 0 : rx.idNames) && void 0 !== Kx ? Kx : [];
+                               const hT = null !== (dT = null === (yT = wT.callbacks.find((TT => TT.name === oT))) || void 0 === yT ? void 0 : yT.idNames) && void 0 !== dT ? dT : [];
```

#### 1628. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16807` → after: `L16807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16807) · [Before (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16807)

```diff
-                                 }) : Kx || "tick" !== Tx || !Rb(ox, fx) || 0 !== (null !== (Bx = null === px || void 0 === px ? void 0 : px.idNames) && void 0 !== Bx ? Bx : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(ox) ? !K … [truncated]
+                                 }) : dT || "tick" !== VT || !kU(YT, GT) || 0 !== (null !== (xT = null === hT || void 0 === hT ? void 0 : hT.idNames) && void 0 !== xT ? xT : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(YT) ? !d … [truncated]
```

#### 1629. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16809` → after: `L16809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16809) · [Before (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16809)

```diff
-                                   const Bx = (null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []).find((Ex => {
+                                   const xT = (null !== (dT = NT.functions) && void 0 !== dT ? dT : []).find((wT => {
```

#### 1630. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16815-L16816` → after: `L16815-L16816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16815-L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16815-L16816) · [Before (L16815-L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16815-L16816)

```diff
-                                     ox = void 0 === Bx && /\bplayer\b/.test(null !== (rx = UT.get(xx)) && void 0 !== rx ? rx : ""),
-                                     fx = null !== (vx = null === Bx || void 0 === Bx ? void 0 : Bx.params) && void 0 !== vx ? vx : nb(xx, Ex, Hx);
+                                     YT = void 0 === xT && /\bplayer\b/.test(null !== (yT = sV.get(TT)) && void 0 !== yT ? yT : ""),
+                                     GT = null !== (rT = null === xT || void 0 === xT ? void 0 : xT.params) && void 0 !== rT ? rT : gU(TT, wT, NT);
```

#### 1631. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16820` → after: `L16820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16820) · [Before (L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16820)

```diff
-                                     Kx = [...xx.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${Cv(Ex)}\\s*,`, "g"))];
+                                     dT = [...TT.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${wx(wT)}\\s*,`, "g"))];
```

#### 1632. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16825` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16825) · [Before (L16825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16825)

```diff
-                                   for (const vx of Ex.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${Cv(Hx)}\\s*,\\s*`, "g"))) Kx += `${xx.slice(rx,vx.index)}api.broadcastMessage(`, rx = vx.index + vx[0].length;
+                                   for (const rT of wT.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${wx(NT)}\\s*,\\s*`, "g"))) dT += `${TT.slice(yT,rT.index)}api.broadcastMessage(`, yT = rT.index + rT[0].length;
```

#### 1633. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16834-L16835` → after: `L16834-L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16834-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16834-L16835) · [Before (L16834-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16834-L16835)

```diff
-                                   Bx = null !== (Kx = xx.loopName) && void 0 !== Kx ? Kx : 1 === rx.playerParams.length ? rx.playerParams[0] : null,
-                                   ox = null !== Bx && new RegExp(`\\bapi\\s*\\.\\s*(?:${pb})\\s*\\(\\s*${Cv(Bx)}\\s*[,)]`).test(vx);
+                                   xT = null !== (dT = TT.loopName) && void 0 !== dT ? dT : 1 === yT.playerParams.length ? yT.playerParams[0] : null,
+                                   YT = null !== xT && new RegExp(`\\bapi\\s*\\.\\s*(?:${mU})\\s*\\(\\s*${wx(xT)}\\s*[,)]`).test(rT);
```

#### 1634. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16843` → after: `L16843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16843) · [Before (L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16843)

```diff
-                                     for (const vx of ub(xx).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${Cv(Hx)}\\s*\\]`, "g"))) {
+                                     for (const rT of uU(TT).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${wx(NT)}\\s*\\]`, "g"))) {
```

#### 1635. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16845` → after: `L16845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16845) · [Before (L16845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16845)

```diff
-                                         Hx = new RegExp(`(?:^|[^\\w$.])${Cv(xx)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(Ex);
+                                         NT = new RegExp(`(?:^|[^\\w$.])${wx(TT)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(wT);
```

#### 1636. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16850` → after: `L16850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16850) · [Before (L16850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16850)

```diff
-                                   return void(null !== Ex && null !== fx && null !== fx.cond && (xx.code = [`if (${fx.cond}) {`, `${Tb}${Ex}[${Bx}] = true${cx}`, ...fx.body.map(Fb), "}"].join("\n"), xx.flagNames = [Ex]))
+                                   return void(null !== wT && null !== GT && null !== GT.cond && (TT.code = [`if (${GT.cond}) {`, `${hU}${wT}[${xT}] = true${oT}`, ...GT.body.map(EU), "}"].join("\n"), TT.flagNames = [wT]))
```

#### 1637. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16855-L16856` → after: `L16855-L16856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16855-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16855-L16856) · [Before (L16855-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16855-L16856)

```diff
-                                       const rx = new Set(null !== (Hx = Ex.declaredNames) && void 0 !== Hx ? Hx : []);
-                                       return null !== (Kx = Sb.find((Ex => !rx.has(Ex) && 0 === ab(xx, Ex).length))) && void 0 !== Kx ? Kx : Sb[Sb.length - 1]
+                                       const yT = new Set(null !== (NT = wT.declaredNames) && void 0 !== NT ? NT : []);
+                                       return null !== (dT = AU.find((wT => !yT.has(wT) && 0 === fU(TT, wT).length))) && void 0 !== dT ? dT : AU[AU.length - 1]
```

#### 1638. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16858-L16860` → after: `L16858-L16860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16858-L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16858-L16860) · [Before (L16858-L16860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16858-L16860)

```diff
-                                     Kx = `!${Ex}.has(${Bx})`,
-                                     ox = null === fx.cond ? Kx : `${function(xx){return/\|\||\?(?!\.)/.test(ub(xx))?`(${xx})`:xx}(fx.cond)} && ${Kx}`;
-                                   return xx.code = [`if (${ox}) {`, `${Tb}${Ex}.add(${Bx})${cx}`, ...fx.body.map(Fb), "}"].join("\n"), void(xx.once = {
+                                     dT = `!${wT}.has(${xT})`,
+                                     YT = null === GT.cond ? dT : `${function(TT){return/\|\||\?(?!\.)/.test(uU(TT))?`(${TT})`:TT}(GT.cond)} && ${dT}`;
+                                   return TT.code = [`if (${YT}) {`, `${hU}${wT}.add(${xT})${oT}`, ...GT.body.map(EU), "}"].join("\n"), void(TT.once = {
```

#### 1639. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16862` → after: `L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16862) · [Before (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16862)

```diff
-                                     line: `const ${Ex} = new Set()`,
+                                     line: `const ${wT} = new Set()`,
```

#### 1640. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16868` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16868) · [Before (L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16868)

```diff
-                               }(rx, Ex, Hx), null !== rx.loopName && (rx.code = [`for (const ${rx.loopName} of api.getPlayerIds()) {`, ...bb(rx.code).map(Fb), "}"].join("\n"))), rx
+                               }(yT, wT, NT), null !== yT.loopName && (yT.code = [`for (const ${yT.loopName} of api.getPlayerIds()) {`, ...lU(yT.code).map(EU), "}"].join("\n"))), yT
```

#### 1641. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16879-L16880` → after: `L16879-L16880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16879-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16879-L16880) · [Before (L16879-L16880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16879-L16880)

```diff
-                               lb = (xx, Ex) => `(?<${xx}>${Vb})\\s*\\[\\s*(?<${Ex}>${Vb})\\s*\\]`,
-                               yb = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${Vb})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?) … [truncated]
+                               qU = (TT, wT) => `(?<${TT}>${jU})\\s*\\[\\s*(?<${wT}>${jU})\\s*\\]`,
+                               zU = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${jU})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?) … [truncated]
```

#### 1642. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16884-L16885` → after: `L16884-L16885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16884-L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16884-L16885) · [Before (L16884-L16885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16884-L16885)

```diff
-                               Jb = new RegExp(`^\\s*(?:var|let|const)\\s+(${Vb})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${Vb})\\s*;?\\s*$`),
-                               eb = new RegExp(`^\\s*(?:var|let|const)\\s+(${Vb})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
+                               nU = new RegExp(`^\\s*(?:var|let|const)\\s+(${jU})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${jU})\\s*;?\\s*$`),
+                               vU = new RegExp(`^\\s*(?:var|let|const)\\s+(${jU})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
```

#### 1643. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16898-L16900` → after: `L16898-L16900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16898-L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16898-L16900) · [Before (L16898-L16900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16898-L16900)

```diff
-                               ib = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${lb("checked","checkedId")}\\s*\\)\\s*)?${lb("table","id")}\\s*=\\s*${Ib}\\s*(?:;|\\n)\\s*`),
-                               zb = new RegExp(`^(?<now>${Ib})\\s*-\\s*(?:${lb("table","id")}|\\(\\s*${lb("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
-                               Nb = new RegExp(`^!\\s*${lb("table","id")}$`),
+                               IU = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${qU("checked","checkedId")}\\s*\\)\\s*)?${qU("table","id")}\\s*=\\s*${PU}\\s*(?:;|\\n)\\s*`),
+                               tU = new RegExp(`^(?<now>${PU})\\s*-\\s*(?:${qU("table","id")}|\\(\\s*${qU("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
+                               QU = new RegExp(`^!\\s*${qU("table","id")}$`),
```

#### 1644. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16915` → after: `L16915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16915) · [Before (L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16915)

```diff
-                               return null !== (Kx = xx.find((xx => !rx.has(xx) && 0 === (0, Wv.f)(Ex, new RegExp(`${xx}(?![\\w$])`), Wv.p).length))) && void 0 !== Kx ? Kx : null
+                               return null !== (dT = TT.find((TT => !yT.has(TT) && 0 === (0, tr.d)(wT, new RegExp(`${TT}(?![\\w$])`), tr.m).length))) && void 0 !== dT ? dT : null
```

#### 1645. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16925` → after: `L16925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16925) · [Before (L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16925)

```diff
-                                 for (const Bx of [...xx.callbacks, ...null !== (Kx = xx.functions) && void 0 !== Kx ? Kx : []]) {
+                                 for (const xT of [...TT.callbacks, ...null !== (dT = TT.functions) && void 0 !== dT ? dT : []]) {
```

#### 1646. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16927` → after: `L16927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16927) · [Before (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16927)

```diff
-                                   for (const xx of null !== (rx = null === (vx = Bx.body) || void 0 === vx ? void 0 : vx.next) && void 0 !== rx ? rx : []) {
+                                   for (const TT of null !== (yT = null === (rT = xT.body) || void 0 === rT ? void 0 : rT.next) && void 0 !== yT ? yT : []) {
```

#### 1647. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16943-L16944` → after: `L16943-L16944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16943-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16943-L16944) · [Before (L16943-L16944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16943-L16944)

```diff
-                               for (const [vx, Bx] of Hx)(0, Wv.f)(xx, new RegExp(`${vx}(?![\\w$])`), Wv.p).length > 0 && rx.push(Bx);
-                               for (const vx of (0, Wv.f)(xx, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${Vb})(?![\\w$.[(])`, "g"), Wv.p)) rx.push({
+                               for (const [rT, xT] of NT)(0, tr.d)(TT, new RegExp(`${rT}(?![\\w$])`), tr.m).length > 0 && yT.push(xT);
+                               for (const rT of (0, tr.d)(TT, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${jU})(?![\\w$.[(])`, "g"), tr.m)) yT.push({
```

#### 1648. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16949` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16949) · [Before (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16949)

```diff
-                                 for (const Ex of (0, Wv.f)(xx, new RegExp(`${vx}\\s*-\\s*(${Vb})(?![\\w$.[(])`, "g"), Wv.p)) rx.push({
+                                 for (const wT of (0, tr.d)(TT, new RegExp(`${rT}\\s*-\\s*(${jU})(?![\\w$.[(])`, "g"), tr.m)) yT.push({
```

#### 1649. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16958` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16958) · [Before (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16958)

```diff
-                                 return `${Hx} ${Ex}`
+                                 return `${NT} ${wT}`
```

#### 1650. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16997` → after: `L16997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16997) · [Before (L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16997)

```diff
-                               } = dx[0], bx = Tx.slice(0, jx.index), Qx = ["" === bx ? null : `${cx}${bx}${cx}`, Gx, `${cx}${Tx.slice(jx.index+jx[1].length)}${cx}`].filter((xx => null !== xx)).join(" + ");
+                               } = AT[0], UT = VT.slice(0, FT.index), lT = ["" === UT ? null : `${oT}${UT}${oT}`, DT, `${oT}${VT.slice(FT.index+FT[1].length)}${oT}`].filter((TT => null !== TT)).join(" + ");
```

#### 1651. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16999` → after: `L16999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L16999) · [Before (L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L16999)

```diff
-                                 code: [`for (const ${ox} of api.getPlayerIds()) {`, `${qb}const ${Gx} = Math.ceil((${Rx} - (${Ax}.now() - ${tx})) / ${Yx})${Px}`, `${qb}if (${Gx} > 0 && ${ux}[${ox}] !== ${Gx}) {`, `${qb}${qb}${ux}[${ox}] = ${Gx}${Px}`, `${qb}${qb}api.${Bx}(${ox},  … [truncated]
+                                 code: [`for (const ${YT} of api.getPlayerIds()) {`, `${cU}const ${DT} = Math.ceil((${fT} - (${XT}.now() - ${kT})) / ${RT})${WT}`, `${cU}if (${DT} > 0 && ${MT}[${YT}] !== ${DT}) {`, `${cU}${cU}${MT}[${YT}] = ${DT}${WT}`, `${cU}${cU}api.${xT}(${YT},  … [truncated]
```

#### 1652. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17014` → after: `L17014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17014) · [Before (L17014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17014)

```diff
-                               const fx = null === Bx ? xx : xx.slice(Bx[0].length),
+                               const GT = null === xT ? TT : TT.slice(xT[0].length),
```

#### 1653. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17023-L17024` → after: `L17023-L17024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17023-L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17023-L17024) · [Before (L17023-L17024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17023-L17024)

```diff
-                                     table: null !== (Hx = rx.table) && void 0 !== Hx ? Hx : rx.orTable,
-                                     id: null !== (Kx = rx.id) && void 0 !== Kx ? Kx : rx.orId,
+                                     table: null !== (NT = yT.table) && void 0 !== NT ? NT : yT.orTable,
+                                     id: null !== (dT = yT.id) && void 0 !== dT ? dT : yT.orId,
```

#### 1654. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17055` → after: `L17055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17055) · [Before (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17055)

```diff
-                                 return "tick" === Ex && (null !== Hx && void 0 !== Hx ? Hx : []).includes(jx)
+                                 return "tick" === wT && (null !== NT && void 0 !== NT ? NT : []).includes(FT)
```

#### 1655. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17058` → after: `L17058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17058) · [Before (L17058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17058)

```diff
-                               const Rx = null !== (Kx = null === dx || void 0 === dx ? void 0 : dx.table) && void 0 !== Kx ? Kx : HQ(Wb, xx, Hx);
+                               const fT = null !== (dT = null === AT || void 0 === AT ? void 0 : AT.table) && void 0 !== dT ? dT : dl(ZU, TT, NT);
```

#### 1656. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17060` → after: `L17060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17060) · [Before (L17060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17060)

```diff
-                               const tx = new RegExp(`^${Rx.replace(/\$/g,"\\$")}\\s*\\[\\s*${jx.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
+                               const kT = new RegExp(`^${fT.replace(/\$/g,"\\$")}\\s*\\[\\s*${FT.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
```

#### 1657. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17072` → after: `L17072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17072) · [Before (L17072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17072)

```diff
-                                 bx = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${jx.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
+                                 UT = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${FT.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
```

#### 1658. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17081-L17082` → after: `L17081-L17082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17081-L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17081-L17082) · [Before (L17081-L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17081-L17082)

```diff
-                                       return (null !== Ex && void 0 !== Ex ? Ex : []).flatMap((xx => null === xx ? [] : [xx]))
-                                     })), ...[...Hx.callbacks, ...null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []].flatMap((xx => {
+                                       return (null !== wT && void 0 !== wT ? wT : []).flatMap((TT => null === TT ? [] : [TT]))
+                                     })), ...[...NT.callbacks, ...null !== (dT = NT.functions) && void 0 !== dT ? dT : []].flatMap((TT => {
```

#### 1659. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17087` → after: `L17087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17087) · [Before (L17087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17087)

```diff
-                                       return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.locals) && void 0 !== Ex ? Ex : []
+                                       return null !== (wT = null === NT || void 0 === NT ? void 0 : NT.locals) && void 0 !== wT ? wT : []
```

#### 1660. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17095` → after: `L17095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17095) · [Before (L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17095)

```diff
-                                   return (0, Wv.f)(ub(xx), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, Wv.p).every((xx => {
+                                   return (0, tr.d)(uU(TT), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, tr.m).every((TT => {
```

#### 1661. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17102` → after: `L17102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17102) · [Before (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17102)

```diff
-                                 code: [`for (const ${jx} of api.getPlayerIds()) {`, `${qb}if (${Zx}[${jx}] === undefined) ${Zx}[${jx}] = ${Px}${wx}`, `${qb}if (!${Rx}[${jx}] && ${Px} - ${Zx}[${jx}] ${Yx} ${Sx}) {`, `${qb}${qb}${Rx}[${jx}] = true${wx}`, ...Qx.map((xx => `${qb}${qb … [truncated]
+                                 code: [`for (const ${FT} of api.getPlayerIds()) {`, `${cU}if (${BT}[${FT}] === undefined) ${BT}[${FT}] = ${WT}${gT}`, `${cU}if (!${fT}[${FT}] && ${WT} - ${BT}[${FT}] ${RT} ${ST}) {`, `${cU}${cU}${fT}[${FT}] = true${gT}`, ...lT.map((TT => `${cU}${cU … [truncated]
```

#### 1662. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17110` → after: `L17110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17110) · [Before (L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17110)

```diff
-                               return null === xx || null === Ex || null === Hx || void 0 === Hx || void 0 === Hx.declaredNames || xx.length > iv || /\/\/|\/\*/.test(xx.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !bd(xx).isBalanced ? null : null !== (Kx = rQ(xx, Ex, Hx)) & … [truncated]
+                               return null === TT || null === wT || null === NT || void 0 === NT || void 0 === NT.declaredNames || TT.length > Qr || /\/\/|\/\*/.test(TT.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !UA(TT).isBalanced ? null : null !== (dT = rl(TT, wT, NT)) & … [truncated]
```

#### 1663. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17174` → after: `L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17174) · [Before (L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17174)

```diff
-                                   const Kx = null === (Hx = new RegExp(`\\b${Ex}\\s*\\(([^()]*)\\)`).exec(xx.replace(/[`*]/g, ""))) || void 0 === Hx ? void 0 : Hx[1];
+                                   const dT = null === (NT = new RegExp(`\\b${wT}\\s*\\(([^()]*)\\)`).exec(TT.replace(/[`*]/g, ""))) || void 0 === NT ? void 0 : NT[1];
```

#### 1664. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17181` → after: `L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17181) · [Before (L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17181)

```diff
-                                 ox = [...new Set([...oZ, ...vx.filter((xx => YQ.attacker.test(xx) || YQ.victim.test(xx))), ...Object.keys(jQ), ...(null !== (Kx = Hx.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Kx ? Kx : []).filter((xx => YQ.attacker.test(xx) || YQ.victim.test(xx)))] … [truncated]
+                                 YT = [...new Set([...GB, ...rT.filter((TT => Sl.attacker.test(TT) || Sl.victim.test(TT))), ...Object.keys(Rl), ...(null !== (dT = NT.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== dT ? dT : []).filter((TT => Sl.attacker.test(TT) || Sl.victim.test(TT)))] … [truncated]
```

#### 1665. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17190` → after: `L17190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17190) · [Before (L17190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17190)

```diff
-                                   return (0, Wv.f)(xx, new RegExp(`${Ex.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), Wv.p).every((Hx => !/^\s*(?:\?\.|[.[])/.test(xx.slice(Hx.index + Ex.length))))
+                                   return (0, tr.d)(TT, new RegExp(`${wT.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), tr.m).every((NT => !/^\s*(?:\?\.|[.[])/.test(TT.slice(NT.index + wT.length))))
```

#### 1666. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17231` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17231) · [Before (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17231)

```diff
-                                 })) || (null !== (Kx = Hx.functions) && void 0 !== Kx ? Kx : []).some((xx => {
+                                 })) || (null !== (dT = NT.functions) && void 0 !== dT ? dT : []).some((TT => {
```

#### 1667. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17253` → after: `L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17253) · [Before (L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17253)

```diff
-                                   return (null !== Ex && void 0 !== Ex ? Ex : []).flatMap((xx => null === xx ? [] : [xx]))
+                                   return (null !== wT && void 0 !== wT ? wT : []).flatMap((TT => null === TT ? [] : [TT]))
```

#### 1668. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17257` → after: `L17257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17257) · [Before (L17257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17257)

```diff
-                                 hx = null === ox.loopName ? px : [`${uQ}for (const ${ox.loopName} of api.getPlayerIds()) {`, ...px, `${uQ}}`];
+                                 mT = null === YT.loopName ? hT : [`${ul}for (const ${YT.loopName} of api.getPlayerIds()) {`, ...hT, `${ul}}`];
```

#### 1669. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17260` → after: `L17260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17260) · [Before (L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17260)

```diff
-                                 code: [`${rx} = (${ox.params.join(", ")}) => {`, ...hx, "}"].join("\n"),
+                                 code: [`${yT} = (${YT.params.join(", ")}) => {`, ...mT, "}"].join("\n"),
```

#### 1670. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17270` → after: `L17270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17270) · [Before (L17270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17270)

```diff
-                                   return `step:${xx.from}>${xx.to}`;
+                                   return `step:${TT.from}>${TT.to}`;
```

#### 1671. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17272` → after: `L17272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17272) · [Before (L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17272)

```diff
-                                   return `deaths:${xx.category}:${null!==(Ex=xx.death)&&void 0!==Ex?Ex:""}:${xx.square.x},${xx.square.z}`;
+                                   return `deaths:${TT.category}:${null!==(wT=TT.death)&&void 0!==wT?wT:""}:${TT.square.x},${TT.square.z}`;
```

#### 1672. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17274` → after: `L17274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17274) · [Before (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17274)

```diff
-                                   return `place:${xx.category}:${xx.square.x},${xx.square.z}`;
+                                   return `place:${TT.category}:${TT.square.x},${TT.square.z}`;
```

#### 1673. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17278` → after: `L17278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17278) · [Before (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17278)

```diff
-                                   return `ladder:${xx.eventType}`;
+                                   return `ladder:${TT.eventType}`;
```

#### 1674. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17289-L17290` → after: `L17289-L17290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17289-L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17289-L17290) · [Before (L17289-L17290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17289-L17290)

```diff
-                                   } = xx, Kx = ` ${Ex.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-                                   return [`minute ${Hx}`, `${Hx} minute`, `${Hx} minutes`, `${Hx} min`, ...1 === Hx ? ["first minute"] : []].some((xx => Kx.includes(` ${xx} `)))
+                                   } = TT, dT = ` ${wT.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
+                                   return [`minute ${NT}`, `${NT} minute`, `${NT} minutes`, `${NT} min`, ...1 === NT ? ["first minute"] : []].some((TT => dT.includes(` ${TT} `)))
```

#### 1675. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17307` → after: `L17307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17307) · [Before (L17307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17307)

```diff
-                             const QQ = hB((() => Promise.all([Hx.e(113).then((() => Hx.t(7116, 17))), Hx.e(112).then((() => Hx.t(7111, 17)))]).then((xx => {
+                             const bl = Fx((() => Promise.all([NT.e(113).then((() => NT.t(7202, 17))), NT.e(112).then((() => NT.t(7193, 17)))]).then((TT => {
```

#### 1676. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17320` → after: `L17320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17320) · [Before (L17320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17320)

```diff
-                               nQ = hB((() => Hx.e(116).then((() => Hx(7126))).then((xx => function(xx) {
+                               gl = Fx((() => NT.e(116).then((() => NT(7214))).then((TT => function(TT) {
```

#### 1677. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17354` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17354) · [Before (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17354)

```diff
-                               return /^-?\d+$/.test(Hx) ? `${xx.slice(0,Ex)} ${Hx}` : /\d/.test(Hx) ? Hx : xx
+                               return /^-?\d+$/.test(NT) ? `${TT.slice(0,wT)} ${NT}` : /\d/.test(NT) ? NT : TT
```

#### 1678. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17370` → after: `L17370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R17370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L17370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/115.js#L17370) · [Before (L17370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/115.js#L17370)

```diff
-                               for (const vx of (0, Wv.f)(xx, DQ, (0, Wv.n)("\\w.,"))) {
+                               for (const rT of (0, tr.d)(TT, Ll, (0, tr.i)("\\w.,"))) {
```
