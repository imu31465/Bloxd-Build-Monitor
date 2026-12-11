# Changed — Bundle Modifications Report (Part 019 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `19 / 118` (**388** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (2828 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1223. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14833-L14834` → after: `L14854-L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14854-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14854-L14855) · [Before (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14833-L14834)

```diff
-                 function SL(rr) {
-                   return "playersStillPlaying" === rr ? "sessionDropoff" : rr
+                 function pa(xx) {
+                   return "playersStillPlaying" === xx ? "sessionDropoff" : xx
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14837-L14839` → after: `L14858-L14860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14858-L14860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14858-L14860) · [Before (L14837-L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14837-L14839)

```diff
-                 function EL(rr, Wr, or, mr) {
-                   let xr = null;
-                   if (null !== Wr) xr = SL(Wr.statKey) === SL(or) ? nL(Wr.change) : null;
+                 function ha(xx, Ex, Hx, Kx) {
+                   let rx = null;
+                   if (null !== Ex) rx = pa(Ex.statKey) === pa(Hx) ? Ta(Ex.change) : null;
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14841-L14861` → after: `L14862-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14862-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14862-L14882) · [Before (L14841-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14841-L14861)

```diff
-                     var Vr;
-                     const Wr = TK(rr).find((rr => /\b(check|target|aim)\b/i.test(rr) && null !== nL(rr)));
-                     xr = null !== (Vr = nL(rr.target)) && void 0 !== Vr ? Vr : nL(null !== Wr && void 0 !== Wr ? Wr : null)
-                   }
-                   return null === xr || ! function(rr, Wr) {
-                     return Math.abs(rr - Wr) <= (Wr >= 10 ? Math.max(.5, .01 * Wr) : .05) + 1e-9
-                   }(xr.now, mr) || xr.target <= mr ? null : xr.target
-                 }
- 
-                 function BL(rr, Wr, or, mr) {
-                   var xr, Vr, Zr;
-                   const dr = function(rr, Wr) {
-                     const or = null === rr.target ? void 0 : uK(rr.target)[0];
-                     if (void 0 !== or) return or;
-                     if (null !== Wr) return Wr.statKey;
-                     const mr = TK(rr).find((rr => /\b(check|target|aim)\b/i.test(rr) && uK(rr).length > 0));
- ... (5 more removed lines; see GitHub link above)
+                     var vx;
+                     const Ex = Lu(xx).find((xx => /\b(check|target|aim)\b/i.test(xx) && null !== Ta(xx)));
+                     rx = null !== (vx = Ta(xx.target)) && void 0 !== vx ? vx : Ta(null !== Ex && void 0 !== Ex ? Ex : null)
+                   }
+                   return null === rx || ! function(xx, Ex) {
+                     return Math.abs(xx - Ex) <= (Ex >= 10 ? Math.max(.5, .01 * Ex) : .05) + 1e-9
+                   }(rx.now, Kx) || rx.target <= Kx ? null : rx.target
+                 }
+ 
+                 function Pa(xx, Ex, Hx, Kx) {
+                   var rx, vx, Bx;
+                   const ox = function(xx, Ex) {
+                     const Hx = null === xx.target ? void 0 : mu(xx.target)[0];
+                     if (void 0 !== Hx) return Hx;
+                     if (null !== Ex) return Ex.statKey;
+                     const Kx = Lu(xx).find((xx => /\b(check|target|aim)\b/i.test(xx) && mu(xx).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14864-L14883` → after: `L14885-L14904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14885-L14904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14885-L14904) · [Before (L14864-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14864-L14883)

```diff
-                         var xr, Vr, Zr;
-                         const rr = mr.sessions;
-                         if (null === rr) return null;
-                         const or = function(rr) {
-                             var Wr;
-                             if (null === rr) return null;
-                             if (/\bfirst minute\b/i.test(rr)) return 1;
-                             const or = rr.replace(/\[\[[^\]]*\]\]/g, ""),
-                               mr = null !== (Wr = (0, yV.g)(or, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, yV.j)("\\w."))[0]) && void 0 !== Wr ? Wr : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(or);
-                             return null === mr ? null : Number(mr[1])
-                           }(Wr.target),
-                           dr = null === or ? function(rr, Wr) {
-                             var or;
-                             if (null === rr) return null;
-                             const mr = rr => rr >= 1 && void 0 !== Wr[rr],
-                               xr = xL.exec(rr);
- ... (4 more removed lines; see GitHub link above)
+                         var rx, vx, Bx;
+                         const xx = Kx.sessions;
+                         if (null === xx) return null;
+                         const Hx = function(xx) {
+                             var Ex;
+                             if (null === xx) return null;
+                             if (/\bfirst minute\b/i.test(xx)) return 1;
+                             const Hx = xx.replace(/\[\[[^\]]*\]\]/g, ""),
+                               Kx = null !== (Ex = (0, Wv.f)(Hx, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Wv.n)("\\w."))[0]) && void 0 !== Ex ? Ex : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Hx);
+                             return null === Kx ? null : Number(Kx[1])
+                           }(Ex.target),
+                           ox = null === Hx ? function(xx, Ex) {
+                             var Hx;
+                             if (null === xx) return null;
+                             const Kx = xx => xx >= 1 && void 0 !== Ex[xx],
+                               rx = Ka.exec(xx);
+ ... (4 more added lines; see GitHub link above)
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14887-L14894` → after: `L14908-L14915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14908-L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14908-L14915) · [Before (L14887-L14894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14887-L14894)

```diff
-                             for (const dr of oL) {
-                               const Wr = dr.exec(rr);
-                               if (null !== Wr) {
-                                 const rr = ZL(Wr[1]),
-                                   or = VL.find((Wr => Wr > rr && mr(Wr)));
-                                 return void 0 === or ? null : {
-                                   minutes: or,
-                                   after: rr
+                             for (const ox of Ea) {
+                               const Ex = ox.exec(xx);
+                               if (null !== Ex) {
+                                 const xx = va(Ex[1]),
+                                   Hx = ra.find((Ex => Ex > xx && Kx(Ex)));
+                                 return void 0 === Hx ? null : {
+                                   minutes: Hx,
+                                   after: xx
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14898-L14901` → after: `L14919-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14919-L14922) · [Before (L14898-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14898-L14901)

```diff
-                             const Vr = mL.exec(rr),
-                               Zr = null === Vr ? null : ZL(null !== (or = Vr[1]) && void 0 !== or ? or : Vr[2]);
-                             return null !== Zr && mr(Zr) ? {
-                               minutes: Zr,
+                             const vx = Ha.exec(xx),
+                               Bx = null === vx ? null : va(null !== (Hx = vx[1]) && void 0 !== Hx ? Hx : vx[2]);
+                             return null !== Bx && Kx(Bx) ? {
+                               minutes: Bx,
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14904-L14909` → after: `L14925-L14930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14925-L14930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14925-L14930) · [Before (L14904-L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14904-L14909)

```diff
-                           }(Wr.title, rr.percents) : null,
-                           Rr = null !== (xr = null !== or && void 0 !== or ? or : null === dr || void 0 === dr ? void 0 : dr.minutes) && void 0 !== xr ? xr : "dropoff" === (null === (Vr = mr.problem) || void 0 === Vr ? void 0 : Vr.kind) ? mr.problem.minute : xW.l,
-                           gr = rr.percents[Rr],
-                           Xr = dL(rr.days, mr.dailyPlays);
-                         return void 0 === gr || Rr < 1 || null === Xr ? null : {
-                           measure: null === dr || null === dr.after ? {
+                           }(Ex.title, xx.percents) : null,
+                           fx = null !== (rx = null !== Hx && void 0 !== Hx ? Hx : null === ox || void 0 === ox ? void 0 : ox.minutes) && void 0 !== rx ? rx : "dropoff" === (null === (vx = Kx.problem) || void 0 === vx ? void 0 : vx.kind) ? Kx.problem.minute : rE.k,
+                           cx = xx.percents[fx],
+                           Tx = Ba(xx.days, Kx.dailyPlays);
+                         return void 0 === cx || fx < 1 || null === Tx ? null : {
+                           measure: null === ox || null === ox.after ? {
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14911` → after: `L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14932) · [Before (L14911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14911)

```diff
-                             minutes: Rr
+                             minutes: fx
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14914-L14915` → after: `L14935-L14936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14935-L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14935-L14936) · [Before (L14914-L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14914-L14915)

```diff
-                             minutes: Rr,
-                             after: dr.after
+                             minutes: fx,
+                             after: ox.after
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14917-L14919` → after: `L14938-L14940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14938-L14940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14938-L14940) · [Before (L14917-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14917-L14919)

```diff
-                           now: Math.round(gr),
-                           helped: PK(gr, null !== (Zr = rr.typicalPercents[Rr]) && void 0 !== Zr ? Zr : null),
-                           wait: Xr
+                           now: Math.round(cx),
+                           helped: Nu(cx, null !== (Bx = xx.typicalPercents[fx]) && void 0 !== Bx ? Bx : null),
+                           wait: Tx
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14923-L14928` → after: `L14944-L14949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14944-L14949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14944-L14949) · [Before (L14923-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14923-L14928)

```diff
-                         const rr = sK(mr.flowSteps, or, mr.problem);
-                         if (null === rr || rr.fromPlayers < cK) return null;
-                         const Wr = function(rr, Wr, or) {
-                             const mr = Math.max(Wr.fromPlayers, ...rr.filter((rr => rr.group === Wr.group)).map((rr => rr.fromPlayers)));
-                             return null === or || or <= 0 || mr <= or ? {
-                               players: Wr.fromPlayers,
+                         const xx = Wu(Kx.flowSteps, Hx, Kx.problem);
+                         if (null === xx || xx.fromPlayers < qu) return null;
+                         const Ex = function(xx, Ex, Hx) {
+                             const Kx = Math.max(Ex.fromPlayers, ...xx.filter((xx => xx.group === Ex.group)).map((xx => xx.fromPlayers)));
+                             return null === Hx || Hx <= 0 || Kx <= Hx ? {
+                               players: Ex.fromPlayers,
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14931` → after: `L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14952) · [Before (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14931)

```diff
-                               players: Wr.fromPlayers * or / mr,
+                               players: Ex.fromPlayers * Hx / Kx,
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14934-L14936` → after: `L14955-L14957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14955-L14957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14955-L14957) · [Before (L14934-L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14934-L14936)

```diff
-                           }(mr.flowSteps, rr, mr.weeklyPlayers),
-                           xr = Wr.isScaled && Wr.players < 100 ? Math.round(Wr.players) : yK(Wr.players),
-                           Vr = {
+                           }(Kx.flowSteps, xx, Kx.weeklyPlayers),
+                           rx = Ex.isScaled && Ex.players < 100 ? Math.round(Ex.players) : iu(Ex.players),
+                           vx = {
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14938-L14939` → after: `L14959-L14960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14959-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14959-L14960) · [Before (L14938-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14938-L14939)

```diff
-                             days: vK,
-                             count: xr,
+                             days: Uu,
+                             count: rx,
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14945-L14947` → after: `L14966-L14968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14966-L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14966-L14968) · [Before (L14945-L14947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14945-L14947)

```diff
-                             from: rr.from,
-                             to: rr.to,
-                             isOrLater: rr.isOrLater
+                             from: xx.from,
+                             to: xx.to,
+                             isOrLater: xx.isOrLater
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14949-L14951` → after: `L14970-L14972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14970-L14972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14970-L14972) · [Before (L14949-L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14949-L14951)

```diff
-                           now: Math.round(rr.share),
-                           helped: PK(rr.share, UL(mr.flowSteps, rr)),
-                           wait: Vr
+                           now: Math.round(xx.share),
+                           helped: Nu(xx.share, ja(Kx.flowSteps, xx)),
+                           wait: vx
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14955-L14959` → after: `L14976-L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14976-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14976-L14980) · [Before (L14955-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14955-L14959)

```diff
-                         const rr = sK(mr.progressSteps, or, mr.problem);
-                         if (null === rr || rr.fromPlayers < cK) return null;
-                         const Wr = PK(rr.share, UL(mr.progressSteps, rr)),
-                           xr = null !== mr.weeklyPlayers ? 2 * mr.weeklyPlayers / vK : null === mr.dailyPlays ? 1 / 0 : 2 * mr.dailyPlays,
-                           Vr = yK(Math.max(hK, Math.min(.1 * rr.fromPlayers, xr)));
+                         const xx = Wu(Kx.progressSteps, Hx, Kx.problem);
+                         if (null === xx || xx.fromPlayers < qu) return null;
+                         const Ex = Nu(xx.share, ja(Kx.progressSteps, xx)),
+                           rx = null !== Kx.weeklyPlayers ? 2 * Kx.weeklyPlayers / Uu : null === Kx.dailyPlays ? 1 / 0 : 2 * Kx.dailyPlays,
+                           vx = iu(Math.max(Xu, Math.min(.1 * xx.fromPlayers, rx)));
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14963-L14966` → after: `L14984-L14987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14984-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14984-L14987) · [Before (L14963-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14963-L14966)

```diff
-                             from: rr.from,
-                             to: rr.to,
-                             fromPlayers: rr.fromPlayers,
-                             toPlayers: rr.toPlayers
+                             from: xx.from,
+                             to: xx.to,
+                             fromPlayers: xx.fromPlayers,
+                             toPlayers: xx.toPlayers
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14968-L14970` → after: `L14989-L14991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14989-L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14989-L14991) · [Before (L14968-L14970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14968-L14970)

```diff
-                           selection: rr.selection,
-                           now: Math.round(rr.share),
-                           helped: Wr,
+                           selection: xx.selection,
+                           now: Math.round(xx.share),
+                           helped: Ex,
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14973-L14977` → after: `L14994-L14998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R14994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L14994-L14998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L14994-L14998) · [Before (L14973-L14977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14973-L14977)

```diff
-                             at: rr.from,
-                             players: rr.fromPlayers + Vr,
-                             more: Vr,
-                             helpedAt: rr.to,
-                             helpedPlayers: NL(rr.toPlayers, Wr, Vr)
+                             at: xx.from,
+                             players: xx.fromPlayers + vx,
+                             more: vx,
+                             helpedAt: xx.to,
+                             helpedPlayers: Za(xx.toPlayers, Ex, vx)
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14982-L14987` → after: `L15003-L15008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15003-L15008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15003-L15008) · [Before (L14982-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14982-L14987)

```diff
-                         var dr;
-                         const rr = mr.playsPerDay,
-                           Wr = RL(mr.dailySeries.plays),
-                           or = gL(mr.dailyPlays, Wr);
-                         if (null === rr || null === or) return null;
-                         const xr = Math.max(jK(rr.now, rr.typical, 1), rr.now + (null !== (dr = null === Wr || void 0 === Wr ? void 0 : Wr.averageMargin) && void 0 !== dr ? dr : 0));
+                         var ox;
+                         const xx = Kx.playsPerDay,
+                           Ex = oa(Kx.dailySeries.plays),
+                           Hx = fa(Kx.dailyPlays, Ex);
+                         if (null === xx || null === Hx) return null;
+                         const rx = Math.max(Cu(xx.now, xx.typical, 1), xx.now + (null !== (ox = null === Ex || void 0 === Ex ? void 0 : Ex.averageMargin) && void 0 !== ox ? ox : 0));
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14992-L14995` → after: `L15013-L15016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15013-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15013-L15016) · [Before (L14992-L14995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14992-L14995)

```diff
-                           now: Math.round(rr.now),
-                           helped: xr < 1e3 ? Math.round(xr) : Number(xr.toPrecision(3)),
-                           wait: "days" === or.kind && null !== or.swing ? {
-                             ...or,
+                           now: Math.round(xx.now),
+                           helped: rx < 1e3 ? Math.round(rx) : Number(rx.toPrecision(3)),
+                           wait: "days" === Hx.kind && null !== Hx.swing ? {
+                             ...Hx,
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14997-L14998` → after: `L15018-L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15018-L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15018-L15019) · [Before (L14997-L14998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L14997-L14998)

```diff
-                               low: iK(or.swing.low),
-                               high: iK(or.swing.high)
+                               low: zu(Hx.swing.low),
+                               high: zu(Hx.swing.high)
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15000` → after: `L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15021) · [Before (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15000)

```diff
-                           } : or
+                           } : Hx
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15004-L15009` → after: `L15025-L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15025-L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15025-L15030) · [Before (L15004-L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15004-L15009)

```diff
-                         var Rr;
-                         const rr = mr.averageSessionMinutes,
-                           Wr = RL(mr.dailySeries.sessionMinutes),
-                           or = gL(mr.dailyPlays, Wr);
-                         if (null === rr || null === or) return null;
-                         const xr = rr => Math.round(10 * rr) / 10;
+                         var fx;
+                         const xx = Kx.averageSessionMinutes,
+                           Ex = oa(Kx.dailySeries.sessionMinutes),
+                           Hx = fa(Kx.dailyPlays, Ex);
+                         if (null === xx || null === Hx) return null;
+                         const rx = xx => Math.round(10 * xx) / 10;
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15014-L15017` → after: `L15035-L15038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15035-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15035-L15038) · [Before (L15014-L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15014-L15017)

```diff
-                           now: xr(rr.now),
-                           helped: xr(Math.max(jK(rr.now, rr.typical, .1), rr.now + (null !== (Rr = null === Wr || void 0 === Wr ? void 0 : Wr.averageMargin) && void 0 !== Rr ? Rr : 0))),
-                           wait: "days" === or.kind && null !== or.swing ? {
-                             ...or,
+                           now: rx(xx.now),
+                           helped: rx(Math.max(Cu(xx.now, xx.typical, .1), xx.now + (null !== (fx = null === Ex || void 0 === Ex ? void 0 : Ex.averageMargin) && void 0 !== fx ? fx : 0))),
+                           wait: "days" === Hx.kind && null !== Hx.swing ? {
+                             ...Hx,
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15019-L15020` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15040-L15041) · [Before (L15019-L15020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15019-L15020)

```diff
-                               low: xr(or.swing.low),
-                               high: xr(or.swing.high)
+                               low: rx(Hx.swing.low),
+                               high: rx(Hx.swing.high)
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15022` → after: `L15043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15043) · [Before (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15022)

```diff
-                           } : or
+                           } : Hx
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15026-L15029` → after: `L15047-L15050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15047-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15047-L15050) · [Before (L15026-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15026-L15029)

```diff
-                         const rr = mr.sessionsPerPlayer,
-                           Wr = null === rr ? null : dL(rr.days, mr.dailyPlays);
-                         if (null === rr || null === Wr) return null;
-                         const or = rr => Math.round(100 * rr) / 100;
+                         const xx = Kx.sessionsPerPlayer,
+                           Ex = null === xx ? null : Ba(xx.days, Kx.dailyPlays);
+                         if (null === xx || null === Ex) return null;
+                         const Hx = xx => Math.round(100 * xx) / 100;
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15033` → after: `L15054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15054) · [Before (L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15033)

```diff
-                             days: rr.days
+                             days: xx.days
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15035-L15037` → after: `L15056-L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15056-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15056-L15058) · [Before (L15035-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15035-L15037)

```diff
-                           now: or(rr.now),
-                           helped: or(rr.now + Math.max(.05, null === rr.typical ? 0 : (rr.typical - rr.now) * GK)),
-                           wait: Wr
+                           now: Hx(xx.now),
+                           helped: Hx(xx.now + Math.max(.05, null === xx.typical ? 0 : (xx.typical - xx.now) * Vu)),
+                           wait: Ex
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15043-L15047` → after: `L15064-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15064-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15064-L15068) · [Before (L15043-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15043-L15047)

```diff
-                   }(dr, rr, [null !== (xr = rr.title) && void 0 !== xr ? xr : "", ...TK(rr), null !== (Vr = rr.target) && void 0 !== Vr ? Vr : ""].join("\n"), Wr);
-                   if (null === Rr) return null;
-                   const gr = EL(rr, or, dr, Rr.now);
-                   let Xr = null === gr ? Rr.helped : Math.min(Rr.helped, gr);
-                   if (null !== gr && gr - Xr < (Xr - Rr.now) / 2 && (Xr = gr), Xr <= Rr.now) return null;
+                   }(ox, xx, [null !== (rx = xx.title) && void 0 !== rx ? rx : "", ...Lu(xx), null !== (vx = xx.target) && void 0 !== vx ? vx : ""].join("\n"), Ex);
+                   if (null === fx) return null;
+                   const cx = ha(xx, Hx, ox, fx.now);
+                   let Tx = null === cx ? fx.helped : Math.min(fx.helped, cx);
+                   if (null !== cx && cx - Tx < (Tx - fx.now) / 2 && (Tx = cx), Tx <= fx.now) return null;
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15049-L15053` → after: `L15070-L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15070-L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15070-L15074) · [Before (L15049-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15049-L15053)

```diff
-                     measure: nr
-                   } = Rr, Sr = "players" === Rr.wait.kind && "progressStep" === nr.kind ? {
-                     ...Rr.wait,
-                     helpedPlayers: NL(nr.toPlayers, Xr, Rr.wait.more)
-                   } : Rr.wait;
+                     measure: px
+                   } = fx, hx = "players" === fx.wait.kind && "progressStep" === px.kind ? {
+                     ...fx.wait,
+                     helpedPlayers: Za(px.toPlayers, Tx, fx.wait.more)
+                   } : fx.wait;
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15055-L15061` → after: `L15076-L15082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15076-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15076-L15082) · [Before (L15055-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15055-L15061)

```diff
-                     statKey: dr,
-                     ...Rr,
-                     selection: null !== (Zr = Rr.selection) && void 0 !== Zr ? Zr : null,
-                     helped: Xr,
-                     goal: gr,
-                     wait: Sr,
-                     undo: XL(rr.code, mr)
+                     statKey: ox,
+                     ...fx,
+                     selection: null !== (Bx = fx.selection) && void 0 !== Bx ? Bx : null,
+                     helped: Tx,
+                     goal: cx,
+                     wait: hx,
+                     undo: ca(xx.code, Kx)
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15065-L15066` → after: `L15086-L15087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15086-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15086-L15087) · [Before (L15065-L15066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15065-L15066)

```diff
-                 function NL(rr, Wr, or) {
-                   return Math.round(rr + Wr / 100 * or)
+                 function Za(xx, Ex, Hx) {
+                   return Math.round(xx + Ex / 100 * Hx)
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15069-L15075` → after: `L15090-L15096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15090-L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15090-L15096) · [Before (L15069-L15075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15069-L15075)

```diff
-                 function UL(rr, Wr) {
-                   return function(rr) {
-                     if (0 === rr.length) return null;
-                     const Wr = [...rr].sort(((rr, Wr) => rr - Wr)),
-                       or = Math.floor(Wr.length / 2);
-                     return Wr.length % 2 === 1 ? Wr[or] : (Wr[or - 1] + Wr[or]) / 2
-                   }(rr.filter((rr => rr !== Wr && rr.group === Wr.group && !rr.isBranch && rr.fromPlayers >= cK)).map((rr => rr.share)))
+                 function ja(xx, Ex) {
+                   return function(xx) {
+                     if (0 === xx.length) return null;
+                     const Ex = [...xx].sort(((xx, Ex) => xx - Ex)),
+                       Hx = Math.floor(Ex.length / 2);
+                     return Ex.length % 2 === 1 ? Ex[Hx] : (Ex[Hx - 1] + Ex[Hx]) / 2
+                   }(xx.filter((xx => xx !== Ex && xx.group === Ex.group && !xx.isBranch && xx.fromPlayers >= qu)).map((xx => xx.share)))
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15078-L15079` → after: `L15099-L15100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15099-L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15099-L15100) · [Before (L15078-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15078-L15079)

```diff
-                 function zL(rr) {
-                   return rr.toLocaleString("en-US", {
+                 function Ya(xx) {
+                   return xx.toLocaleString("en-US", {
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15084-L15085` → after: `L15105-L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15105-L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15105-L15106) · [Before (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15084-L15085)

```diff
-                 function DL(rr, Wr) {
-                   return 1 === rr ? Wr("last 1 minute or more") : `${Wr("last")} ${rr} ${Wr("minutes or more")}`
+                 function Sa(xx, Ex) {
+                   return 1 === xx ? Ex("last 1 minute or more") : `${Ex("last")} ${xx} ${Ex("minutes or more")}`
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15088` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15109) · [Before (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15088)

```diff
-                 function pL(rr) {
+                 function da(xx) {
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15090-L15091` → after: `L15111-L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15111-L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15111-L15112) · [Before (L15090-L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15090-L15091)

```diff
-                     stat: rr.statKey,
-                     selection: rr.selection
+                     stat: xx.statKey,
+                     selection: xx.selection
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15095` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15116) · [Before (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15095)

```diff
-                 function KL(rr, Wr) {
+                 function Ga(xx, Ex) {
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15097-L15102` → after: `L15118-L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15118-L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15118-L15123) · [Before (L15097-L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15097-L15102)

```diff
-                     measure: or,
-                     now: mr,
-                     wait: xr
-                   } = rr, Vr = "players" === xr.kind || 7 === xr.days ? Wr("in a week") : `${Wr("in")} ${xr.days} ${Wr("days")}`;
-                   let Zr;
-                   switch (or.kind) {
+                     measure: Hx,
+                     now: Kx,
+                     wait: rx
+                   } = xx, vx = "players" === rx.kind || 7 === rx.days ? Ex("in a week") : `${Ex("in")} ${rx.days} ${Ex("days")}`;
+                   let Bx;
+                   switch (Hx.kind) {
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15104` → after: `L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15125) · [Before (L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15104)

```diff
-                       Zr = [`${Wr("if more than")} ${mr} ${Wr("in 100")} ${Wr("sessions")} ${DL(or.minutes,Wr)}`];
+                       Bx = [`${Ex("if more than")} ${Kx} ${Ex("in 100")} ${Ex("sessions")} ${Sa(Hx.minutes,Ex)}`];
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15107-L15111` → after: `L15128-L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15128-L15132) · [Before (L15107-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15107-L15111)

```diff
-                       Zr = [`${Wr("if more players at")} `, {
-                         code: or.from
-                       }, ` ${Wr("reach")} `, {
-                         code: or.to
-                       }, or.isOrLater ? ` ${Wr("or a later one")}` : "", ` ${Wr("than now")} (${mr} ${Wr("in 100")})`];
+                       Bx = [`${Ex("if more players at")} `, {
+                         code: Hx.from
+                       }, ` ${Ex("reach")} `, {
+                         code: Hx.to
+                       }, Hx.isOrLater ? ` ${Ex("or a later one")}` : "", ` ${Ex("than now")} (${Kx} ${Ex("in 100")})`];
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15114` → after: `L15135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15135) · [Before (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15114)

```diff
-                       Zr = [`${Wr("if more players at")} ${or.from} ${Wr("reach")} ${or.to} ${Wr("than now")} (${mr} ${Wr("in 100")})`];
+                       Bx = [`${Ex("if more players at")} ${Hx.from} ${Ex("reach")} ${Hx.to} ${Ex("than now")} (${Kx} ${Ex("in 100")})`];
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15117` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15138) · [Before (L15117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15117)

```diff
-                       Zr = [Wr("if most days have more plays than now")];
+                       Bx = [Ex("if most days have more plays than now")];
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15120` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15141) · [Before (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15120)

```diff
-                       Zr = [`${Wr("if sessions last longer than now")} (${zL(mr)} ${Wr("minutes")})`];
+                       Bx = [`${Ex("if sessions last longer than now")} (${Ya(Kx)} ${Ex("minutes")})`];
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15123` → after: `L15144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15144) · [Before (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15123)

```diff
-                       Zr = [Wr("if players come back more often than now")]
+                       Bx = [Ex("if players come back more often than now")]
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15125` → after: `L15146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15146) · [Before (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15125)

```diff
-                   return [`${Wr("Check")} `, pL(rr), ` ${Vr}: `, ...Zr, `, ${Wr("it helped")}.`]
+                   return [`${Ex("Check")} `, da(xx), ` ${vx}: `, ...Bx, `, ${Ex("it helped")}.`]
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15127` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15148) · [Before (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15127)

```diff
-                 const LL = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, lL = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, QL = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
+                 const ua = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, aa = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, Ra = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15129-L15130` → after: `L15150-L15151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15150-L15151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15150-L15151) · [Before (L15129-L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15129-L15130)

```diff
-                 function FL(rr) {
-                   return LL.test(rr) || lL.test(rr) && !QL.test(rr)
+                 function ta(xx) {
+                   return ua.test(xx) || aa.test(xx) && !Ra.test(xx)
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15133-L15144` → after: `L15154-L15165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15154-L15165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15154-L15165) · [Before (L15133-L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15133-L15144)

```diff
-                 function aL(rr) {
-                   let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-                   const or = rr.steps.filter((rr => FL(rr.text))),
-                     mr = new Set(Wr ? or.slice(1) : or);
-                   if (0 === mr.size) return rr;
-                   const xr = rr => !mr.has(rr),
-                     Vr = rr.blocks.flatMap((rr => {
-                       if ("list" !== rr.kind) return [rr];
-                       const Wr = rr.items.filter(xr);
-                       return 0 === Wr.length ? [] : [{
-                         ...rr,
-                         items: Wr
+                 function Aa(xx) {
+                   let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+                   const Hx = xx.steps.filter((xx => ta(xx.text))),
+                     Kx = new Set(Ex ? Hx.slice(1) : Hx);
+                   if (0 === Kx.size) return xx;
+                   const rx = xx => !Kx.has(xx),
+                     vx = xx.blocks.flatMap((xx => {
+                       if ("list" !== xx.kind) return [xx];
+                       const Ex = xx.items.filter(rx);
+                       return 0 === Ex.length ? [] : [{
+                         ...xx,
+                         items: Ex
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15148-L15150` → after: `L15169-L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15169-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15169-L15171) · [Before (L15148-L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15148-L15150)

```diff
-                     ...rr,
-                     blocks: Vr,
-                     steps: rr.steps.filter(xr)
+                     ...xx,
+                     blocks: vx,
+                     steps: xx.steps.filter(rx)
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15153` → after: `L15174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15174) · [Before (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15153)

```diff
-                 const CL = Jn, AL = 10, fL = 3, wL = 8, OL = /tutorial|onboarding/i, kL = /event|flow|heatmap|order players/i, hL = .15, cL = .1, bL = 3, GL = .25, tL = .1, eL = 2, IL = 3, vL = .7, ML = 5;
+                 const ba = Mp, Qa = 10, na = 3, wa = 8, Da = /tutorial|onboarding/i, Fa = /event|flow|heatmap|order players/i, Xa = .15, qa = .1, ga = 3, Va = .25, Ia = .1, la = 2, ya = 3, Ua = .7, ka = 5;
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15155-L15156` → after: `L15176-L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15176-L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15176-L15177) · [Before (L15155-L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15155-L15156)

```diff
-                 function JL(rr, Wr) {
-                   return "" === Wr ? rr : /^-?\d+$/.test(Wr) ? `${rr} ${Wr}` : /\d/.test(Wr) ? Wr : `${rr}: ${Wr}`
+                 function Ma(xx, Ex) {
+                   return "" === Ex ? xx : /^-?\d+$/.test(Ex) ? `${xx} ${Ex}` : /\d/.test(Ex) ? Ex : `${xx}: ${Ex}`
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15159-L15162` → after: `L15180-L15183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15180-L15183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15180-L15183) · [Before (L15159-L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15159-L15162)

```diff
-                 function qL(rr) {
-                   const Wr = Rn(rr),
-                     or = Wr.lastIndexOf(": ");
-                   return -1 === or ? Wr : JL(Wr.slice(0, or), Wr.slice(or + 2))
+                 function Ja(xx) {
+                   const Ex = op(xx),
+                     Hx = Ex.lastIndexOf(": ");
+                   return -1 === Hx ? Ex : Ma(Ex.slice(0, Hx), Ex.slice(Hx + 2))
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15165-L15174` → after: `L15186-L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15186-L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15186-L15195) · [Before (L15165-L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15165-L15174)

```diff
-                 function HL(rr, Wr, or) {
-                   var mr, xr;
-                   const Vr = LN(Wr.flow, Wr.progressions, null, null, or),
-                     Zr = null !== (mr = null === (xr = rr.stats) || void 0 === xr ? void 0 : xr.rankingWindow.uniquePlayers) && void 0 !== mr ? mr : 0;
-                   if ("flowStep" === (null === Vr || void 0 === Vr ? void 0 : Vr.kind)) {
-                     const rr = Wr.flow,
-                       or = Math.max(0, ...rr.steps.map((rr => rr.fromPlayers))),
-                       mr = rr.steps.filter((rr => {
-                         var Wr, mr;
-                         return rr.isChain && rr.fromPlayers >= (null !== (Wr = null === (mr = rr.start) || void 0 === mr ? void 0 : mr.players) && void 0 !== Wr ? Wr : or) * cL
+                 function ea(xx, Ex, Hx) {
+                   var Kx, rx;
+                   const vx = Gj(Ex.flow, Ex.progressions, null, null, Hx),
+                     Bx = null !== (Kx = null === (rx = xx.stats) || void 0 === rx ? void 0 : rx.rankingWindow.uniquePlayers) && void 0 !== Kx ? Kx : 0;
+                   if ("flowStep" === (null === vx || void 0 === vx ? void 0 : vx.kind)) {
+                     const xx = Ex.flow,
+                       Hx = Math.max(0, ...xx.steps.map((xx => xx.fromPlayers))),
+                       Kx = xx.steps.filter((xx => {
+                         var Ex, Kx;
+                         return xx.isChain && xx.fromPlayers >= (null !== (Ex = null === (Kx = xx.start) || void 0 === Kx ? void 0 : Kx.players) && void 0 !== Ex ? Ex : Hx) * qa
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15176` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15197) · [Before (L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15176)

```diff
-                       xr = (rr, Wr) => {
+                       rx = (xx, Ex) => {
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15178-L15182` → after: `L15199-L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15199-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15199-L15203) · [Before (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15178-L15182)

```diff
-                           from: qL(rr.from),
-                           to: qL(rr.to),
-                           isOrLater: rr.isOrLater,
-                           fromPlayers: rr.fromPlayers,
-                           lost: rr.lost,
+                           from: Ja(xx.from),
+                           to: Ja(xx.to),
+                           isOrLater: xx.isOrLater,
+                           fromPlayers: xx.fromPlayers,
+                           lost: xx.lost,
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15186-L15188` → after: `L15207-L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15207-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15207-L15209) · [Before (L15186-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15186-L15188)

```diff
-                           share: rr.share,
-                           players: (or = rr.fromPlayers, Zr > 0 ? Math.min(or, Zr) : or),
-                           later: Wr
+                           share: xx.share,
+                           players: (Hx = xx.fromPlayers, Bx > 0 ? Math.min(Hx, Bx) : Hx),
+                           later: Ex
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15190` → after: `L15211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15211) · [Before (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15190)

```diff
-                         var or
+                         var Hx
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15192-L15199` → after: `L15213-L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15213-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15213-L15220) · [Before (L15192-L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15192-L15199)

```diff
-                       dr = [Vr.step, Vr.mostLost, rr.lowestShare].filter((rr => null !== rr && mr.includes(rr)));
-                     return [...new Set(dr)].map((Wr => {
-                       const or = function(rr, Wr) {
-                           const or = new Set([Wr]),
-                             mr = [Wr];
-                           for (; mr.length > 0;) {
-                             const Wr = mr.shift();
-                             for (const xr of rr) xr.from !== Wr || or.has(xr.to) || (or.add(xr.to), mr.push(xr.to))
+                       ox = [vx.step, vx.mostLost, xx.lowestShare].filter((xx => null !== xx && Kx.includes(xx)));
+                     return [...new Set(ox)].map((Ex => {
+                       const Hx = function(xx, Ex) {
+                           const Hx = new Set([Ex]),
+                             Kx = [Ex];
+                           for (; Kx.length > 0;) {
+                             const Ex = Kx.shift();
+                             for (const rx of xx) rx.from !== Ex || Hx.has(rx.to) || (Hx.add(rx.to), Kx.push(rx.to))
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15201-L15204` → after: `L15222-L15225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15222-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15222-L15225) · [Before (L15201-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15201-L15204)

```diff
-                           return or
-                         }(rr.steps, Wr.to),
-                         Vr = mr.filter((rr => rr !== Wr && or.has(rr.from)));
-                       return xr(Wr, Vr.map((rr => xr(rr, []))))
+                           return Hx
+                         }(xx.steps, Ex.to),
+                         vx = Kx.filter((xx => xx !== Ex && Hx.has(xx.from)));
+                       return rx(Ex, vx.map((xx => rx(xx, []))))
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15207` → after: `L15228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15228) · [Before (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15207)

```diff
-                   if ("progressStep" === (null === Vr || void 0 === Vr ? void 0 : Vr.kind)) {
+                   if ("progressStep" === (null === vx || void 0 === vx ? void 0 : vx.kind)) {
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15209-L15215` → after: `L15230-L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15230-L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15230-L15236) · [Before (L15209-L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15209-L15215)

```diff
-                       progression: rr
-                     } = Vr, Wr = rr.values[0].players, or = rr.steps.filter((rr => rr.from.players >= Wr * cL)), mr = (or, mr) => ({
-                       from: JL(rr.eventType, or.from.value),
-                       to: JL(rr.eventType, or.to.value),
-                       isOrLater: or.reached > or.to.players,
-                       fromPlayers: or.from.players,
-                       lost: or.lost,
+                       progression: xx
+                     } = vx, Ex = xx.values[0].players, Hx = xx.steps.filter((xx => xx.from.players >= Ex * qa)), Kx = (Hx, Kx) => ({
+                       from: Ma(xx.eventType, Hx.from.value),
+                       to: Ma(xx.eventType, Hx.to.value),
+                       isOrLater: Hx.reached > Hx.to.players,
+                       fromPlayers: Hx.from.players,
+                       lost: Hx.lost,
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15219-L15220` → after: `L15240-L15241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15240-L15241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15240-L15241) · [Before (L15219-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15219-L15220)

```diff
-                         gameCategory: rr.gameCategory,
-                         eventType: rr.eventType,
+                         gameCategory: xx.gameCategory,
+                         eventType: xx.eventType,
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15223-L15227` → after: `L15244-L15248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15244-L15248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15244-L15248) · [Before (L15223-L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15223-L15227)

```diff
-                       share: or.share,
-                       players: or.from.players * Math.min(1, Wr > 0 && Zr > 0 ? Zr / Wr : 1),
-                       later: mr
-                     }), xr = [Vr.step, Vr.mostLost, rr.lowestShare].filter((rr => null !== rr && or.includes(rr)));
-                     return [...new Set(xr)].map((rr => mr(rr, or.slice(or.indexOf(rr) + 1).map((rr => mr(rr, []))))))
+                       share: Hx.share,
+                       players: Hx.from.players * Math.min(1, Ex > 0 && Bx > 0 ? Bx / Ex : 1),
+                       later: Kx
+                     }), rx = [vx.step, vx.mostLost, xx.lowestShare].filter((xx => null !== xx && Hx.includes(xx)));
+                     return [...new Set(rx)].map((xx => Kx(xx, Hx.slice(Hx.indexOf(xx) + 1).map((xx => Kx(xx, []))))))
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15232-L15249` → after: `L15253-L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15253-L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15253-L15270) · [Before (L15232-L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15232-L15249)

```diff
-                 function uL(rr, Wr) {
-                   const or = Rn(rr);
-                   return or.startsWith(`${Wr}: `) ? or.slice(Wr.length + 2) : null
-                 }
- 
-                 function TL(rr, Wr) {
-                   var or, mr;
-                   const xr = function(rr) {
-                     var Wr, or, mr, xr;
-                     const Vr = null !== (Wr = null === (or = rr.playerTotals) || void 0 === or ? void 0 : or.playerTotals) && void 0 !== Wr ? Wr : {},
-                       Zr = null !== (mr = null === (xr = rr.flow) || void 0 === xr ? void 0 : xr.edges) && void 0 !== mr ? mr : [];
-                     let dr = null;
-                     return Xn(Vr, ((Wr, or, mr) => {
-                       var xr;
-                       const Vr = null === (xr = rr.worldCode) || void 0 === xr ? void 0 : xr.events.find((rr => rr.isLiteralType && rr.eventType === or));
-                       if (!OL.test(or) || void 0 === Vr || null !== Vr.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+                 function ma(xx, Ex) {
+                   const Hx = op(xx);
+                   return Hx.startsWith(`${Ex}: `) ? Hx.slice(Ex.length + 2) : null
+                 }
+ 
+                 function La(xx, Ex) {
+                   var Hx, Kx;
+                   const rx = function(xx) {
+                     var Ex, Hx, Kx, rx;
+                     const vx = null !== (Ex = null === (Hx = xx.playerTotals) || void 0 === Hx ? void 0 : Hx.playerTotals) && void 0 !== Ex ? Ex : {},
+                       Bx = null !== (Kx = null === (rx = xx.flow) || void 0 === rx ? void 0 : rx.edges) && void 0 !== Kx ? Kx : [];
+                     let ox = null;
+                     return cp(vx, ((Ex, Hx, Kx) => {
+                       var rx;
+                       const vx = null === (rx = xx.worldCode) || void 0 === rx ? void 0 : rx.events.find((xx => xx.isLiteralType && xx.eventType === Hx));
+                       if (!Da.test(Hx) || void 0 === vx || null !== vx.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15251-L15252` → after: `L15272-L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15272-L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15272-L15273) · [Before (L15251-L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15251-L15252)

```diff
-                             value: Wr,
-                             players: or
+                             value: Ex,
+                             players: Hx
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15254-L15255` → after: `L15275-L15276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15275-L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15275-L15276) · [Before (L15254-L15255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15254-L15255)

```diff
-                         })).sort(((rr, Wr) => Wr.players - rr.players)),
-                         gr = new Map(Rr.map(((rr, Wr) => {
+                         })).sort(((xx, Ex) => Ex.players - xx.players)),
+                         cx = new Map(fx.map(((xx, Ex) => {
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15257-L15259` → after: `L15278-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15278-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15278-L15280) · [Before (L15257-L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15257-L15259)

```diff
-                             value: or
-                           } = rr;
-                           return [or, Wr]
+                             value: Hx
+                           } = xx;
+                           return [Hx, Ex]
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15261` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15282) · [Before (L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15261)

```diff
-                         Xr = Rr.every((rr => {
+                         Tx = fx.every((xx => {
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15263-L15265` → after: `L15284-L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15284-L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15284-L15286) · [Before (L15263-L15265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15263-L15265)

```diff
-                             value: Wr
-                           } = rr;
-                           return Vr.values.includes(Wr)
+                             value: Ex
+                           } = xx;
+                           return vx.values.includes(Ex)
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15267` → after: `L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15288) · [Before (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15267)

```diff
-                         nr = Rr.slice(1).every(((rr, Wr) => {
+                         px = fx.slice(1).every(((xx, Ex) => {
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15269-L15271` → after: `L15290-L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15290-L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15290-L15292) · [Before (L15269-L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15269-L15271)

```diff
-                             players: or
-                           } = rr;
-                           return or < Rr[Wr].players
+                             players: Hx
+                           } = xx;
+                           return Hx < fx[Ex].players
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15273-L15277` → after: `L15294-L15298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15294-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15294-L15298) · [Before (L15273-L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15273-L15277)

```diff
-                         Sr = Zr.some((rr => {
-                           var Wr, mr;
-                           const xr = gr.get(null !== (Wr = uL(rr.from, or)) && void 0 !== Wr ? Wr : ""),
-                             Vr = gr.get(null !== (mr = uL(rr.to, or)) && void 0 !== mr ? mr : "");
-                           return void 0 !== xr && void 0 !== Vr && xr > Vr
+                         hx = Bx.some((xx => {
+                           var Ex, Kx;
+                           const rx = cx.get(null !== (Ex = ma(xx.from, Hx)) && void 0 !== Ex ? Ex : ""),
+                             vx = cx.get(null !== (Kx = ma(xx.to, Hx)) && void 0 !== Kx ? Kx : "");
+                           return void 0 !== rx && void 0 !== vx && rx > vx
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15279-L15283` → after: `L15300-L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15300-L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15300-L15304) · [Before (L15279-L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15279-L15283)

```diff
-                         Er = null === dr || Rr[0].players > dr.values[0].players;
-                       Rr.length >= fL && Xr && nr && !Sr && Er && (dr = {
-                         gameCategory: Wr,
-                         eventType: or,
-                         values: Rr
+                         Px = null === ox || fx[0].players > ox.values[0].players;
+                       fx.length >= na && Tx && px && !hx && Px && (ox = {
+                         gameCategory: Ex,
+                         eventType: Hx,
+                         values: fx
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15285-L15288` → after: `L15306-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15306-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15306-L15309) · [Before (L15285-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15285-L15288)

```diff
-                     })), dr
-                   }(rr);
-                   if (null === xr) return [];
-                   const Vr = null !== (or = null === (mr = rr.stats) || void 0 === mr ? void 0 : mr.rankingWindow.uniquePlayers) && void 0 !== or ? or : 0,
+                     })), ox
+                   }(xx);
+                   if (null === rx) return [];
+                   const vx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0,
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15290-L15296` → after: `L15311-L15317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15311-L15317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15311-L15317) · [Before (L15290-L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15290-L15296)

```diff
-                       values: Zr,
-                       eventType: dr
-                     } = xr,
-                     Rr = Zr[0].players,
-                     gr = {
-                       gameCategory: xr.gameCategory,
-                       eventType: dr,
+                       values: Bx,
+                       eventType: ox
+                     } = rx,
+                     fx = Bx[0].players,
+                     cx = {
+                       gameCategory: rx.gameCategory,
+                       eventType: ox,
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15299-L15304` → after: `L15320-L15325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15320-L15325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15320-L15325) · [Before (L15299-L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15299-L15304)

```diff
-                     Xr = Zr.slice(1).flatMap(((rr, or) => {
-                       const mr = Zr[or];
-                       return mr.players >= Wr && mr.players >= Rr * cL ? [{
-                         from: mr,
-                         to: rr,
-                         lost: mr.players - rr.players
+                     Tx = Bx.slice(1).flatMap(((xx, Hx) => {
+                       const Kx = Bx[Hx];
+                       return Kx.players >= Ex && Kx.players >= fx * qa ? [{
+                         from: Kx,
+                         to: xx,
+                         lost: Kx.players - xx.players
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15307-L15309` → after: `L15328-L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15328-L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15328-L15330) · [Before (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15307-L15309)

```diff
-                     nr = (rr, Wr) => ({
-                       from: rr.from.value,
-                       to: rr.to.value,
+                     px = (xx, Ex) => ({
+                       from: xx.from.value,
+                       to: xx.to.value,
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15311-L15312` → after: `L15332-L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15332-L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15332-L15333) · [Before (L15311-L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15311-L15312)

```diff
-                       fromPlayers: rr.from.players,
-                       lost: rr.lost,
+                       fromPlayers: xx.from.players,
+                       lost: xx.lost,
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15315-L15319` → after: `L15336-L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15336-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15336-L15340) · [Before (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15315-L15319)

```diff
-                       selection: gr,
-                       group: dr,
-                       share: rr.to.players / rr.from.players,
-                       players: rr.from.players * Math.min(1, Rr > 0 && Vr > 0 ? Vr / Rr : 1),
-                       later: Wr
+                       selection: cx,
+                       group: ox,
+                       share: xx.to.players / xx.from.players,
+                       players: xx.from.players * Math.min(1, fx > 0 && vx > 0 ? vx / fx : 1),
+                       later: Ex
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15321-L15326` → after: `L15342-L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15342-L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15342-L15347) · [Before (L15321-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15321-L15326)

```diff
-                     Sr = [...Xr].sort(((rr, Wr) => Wr.lost - rr.lost))[0],
-                     Er = [...Xr].sort(((rr, Wr) => rr.to.players / rr.from.players - Wr.to.players / Wr.from.players))[0];
-                   return [...new Set([Sr, Er])].flatMap((rr => {
-                     if (void 0 === rr) return [];
-                     const Wr = Xr.slice(Xr.indexOf(rr) + 1).map((rr => nr(rr, [])));
-                     return [nr(rr, Wr)]
+                     hx = [...Tx].sort(((xx, Ex) => Ex.lost - xx.lost))[0],
+                     Px = [...Tx].sort(((xx, Ex) => xx.to.players / xx.from.players - Ex.to.players / Ex.from.players))[0];
+                   return [...new Set([hx, Px])].flatMap((xx => {
+                     if (void 0 === xx) return [];
+                     const Ex = Tx.slice(Tx.indexOf(xx) + 1).map((xx => px(xx, [])));
+                     return [px(xx, Ex)]
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15330` → after: `L15351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15351) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15330)

```diff
-                 function YL(rr, Wr) {
+                 function Oa(xx, Ex) {
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15332-L15338` → after: `L15353-L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15353-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15353-L15359) · [Before (L15332-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15332-L15338)

```diff
-                     share: or,
-                     players: mr,
-                     later: xr,
-                     ...Vr
-                   } = rr, Zr = 1 - or - hL;
-                   return Zr > 0 && mr >= Wr && Vr.fromPlayers >= Wr ? {
-                     ...Vr,
+                     share: Hx,
+                     players: Kx,
+                     later: rx,
+                     ...vx
+                   } = xx, Bx = 1 - Hx - Xa;
+                   return Bx > 0 && Kx >= Ex && vx.fromPlayers >= Ex ? {
+                     ...vx,
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15340` → after: `L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15361) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15340)

```diff
-                     score: Zr * mr
+                     score: Bx * Kx
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15344-L15349` → after: `L15365-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15365-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15365-L15370) · [Before (L15344-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15344-L15349)

```diff
-                 function sL(rr, Wr, or, mr, xr, Vr) {
-                   if (or.length < fL || or[0].players < mr) return null;
-                   const Zr = or.slice(1).flatMap(((rr, Wr) => {
-                     const Vr = or[Wr],
-                       Zr = xr > 0 ? Math.min(Vr.players, xr) : Vr.players;
-                     return Vr.players >= mr ? [(1 - Math.min(1, rr.players / Vr.players) - hL) * Zr] : []
+                 function Wa(xx, Ex, Hx, Kx, rx, vx) {
+                   if (Hx.length < na || Hx[0].players < Kx) return null;
+                   const Bx = Hx.slice(1).flatMap(((xx, Ex) => {
+                     const vx = Hx[Ex],
+                       Bx = rx > 0 ? Math.min(vx.players, rx) : vx.players;
+                     return vx.players >= Kx ? [(1 - Math.min(1, xx.players / vx.players) - Xa) * Bx] : []
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15353-L15370` → after: `L15374-L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15374-L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15374-L15391) · [Before (L15353-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15353-L15370)

```diff
-                     eventType: rr,
-                     order: Wr,
-                     values: or.slice(0, wL),
-                     hasMore: or.length > wL,
-                     selection: Vr,
-                     score: Math.max(0, ...Zr)
-                   }
-                 }
- 
-                 function yL(rr, Wr, or) {
-                   var mr, xr, Vr, Zr;
-                   const dr = null !== (mr = null === (xr = rr.stats) || void 0 === xr ? void 0 : xr.rankingWindow.uniquePlayers) && void 0 !== mr ? mr : 0,
-                     Rr = null !== (Vr = null === (Zr = Wr.dropoff) || void 0 === Zr ? void 0 : Zr.mostAboveMedian) && void 0 !== Vr ? Vr : null;
-                   if (null === Rr || dr < or) return null;
-                   const gr = gN(Rr);
-                   if (null === gr.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: xx,
+                     order: Ex,
+                     values: Hx.slice(0, wa),
+                     hasMore: Hx.length > wa,
+                     selection: vx,
+                     score: Math.max(0, ...Bx)
+                   }
+                 }
+ 
+                 function ia(xx, Ex, Hx) {
+                   var Kx, rx, vx, Bx;
+                   const ox = null !== (Kx = null === (rx = xx.stats) || void 0 === rx ? void 0 : rx.rankingWindow.uniquePlayers) && void 0 !== Kx ? Kx : 0,
+                     fx = null !== (vx = null === (Bx = Ex.dropoff) || void 0 === Bx ? void 0 : Bx.mostAboveMedian) && void 0 !== vx ? vx : null;
+                   if (null === fx || ox < Hx) return null;
+                   const cx = oj(fx);
+                   if (null === cx.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15372-L15375` → after: `L15393-L15396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15393-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15393-L15396) · [Before (L15372-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15372-L15375)

```diff
-                     minute: gr.minute,
-                     ended: gr.endedPercent,
-                     typicalEnded: gr.medianEndedPercent,
-                     score: Xr / 100 * dr
+                     minute: cx.minute,
+                     ended: cx.endedPercent,
+                     typicalEnded: cx.medianEndedPercent,
+                     score: Tx / 100 * ox
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15379-L15380` → after: `L15400-L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15400-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15400-L15401) · [Before (L15379-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15379-L15380)

```diff
-                 function iL(rr, Wr) {
-                   const or = 1 === rr.events.filter((rr => rr.eventType === Wr.eventType)).length;
+                 function za(xx, Ex) {
+                   const Hx = 1 === xx.events.filter((xx => xx.eventType === Ex.eventType)).length;
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15382-L15384` → after: `L15403-L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15403-L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15403-L15405) · [Before (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15382-L15384)

```diff
-                     gameCategory: rr.gameCategoryId,
-                     eventType: Wr.eventType,
-                     eventValue: or ? null : Wr.eventValue
+                     gameCategory: xx.gameCategoryId,
+                     eventType: Ex.eventType,
+                     eventValue: Hx ? null : Ex.eventValue
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15388-L15392` → after: `L15409-L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15409-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15409-L15413) · [Before (L15388-L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15388-L15392)

```diff
-                 function PL(rr, Wr) {
-                   var or, mr;
-                   const xr = null !== (or = null === (mr = rr.stats) || void 0 === mr ? void 0 : mr.rankingWindow.uniquePlayers) && void 0 !== or ? or : 0,
-                     Vr = [...rr.heatmaps].sort(((rr, Wr) => Wr.players.totalCount - rr.players.totalCount))[0];
-                   if (void 0 === Vr || xr < Wr) return null;
+                 function Na(xx, Ex) {
+                   var Hx, Kx;
+                   const rx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0,
+                     vx = [...xx.heatmaps].sort(((xx, Ex) => Ex.players.totalCount - xx.players.totalCount))[0];
+                   if (void 0 === vx || rx < Ex) return null;
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15394-L15401` → after: `L15415-L15422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15415-L15422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15415-L15422) · [Before (L15394-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15394-L15401)

```diff
-                     areas: Zr,
-                     total: dr
-                   } = fU(Vr.players), Rr = Zr[0];
-                   if (void 0 === Rr || dr <= 0 || Rr.count / dr < GL) return null;
-                   const gr = rr => ({
-                       x: rr.x,
-                       z: rr.z,
-                       y: rr.busiestY
+                     areas: Bx,
+                     total: ox
+                   } = QY(vx.players), fx = Bx[0];
+                   if (void 0 === fx || ox <= 0 || fx.count / ox < Va) return null;
+                   const cx = xx => ({
+                       x: xx.x,
+                       z: xx.z,
+                       y: xx.busiestY
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15403` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15424) · [Before (L15403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15403)

```diff
-                     Xr = Rr.count / dr;
+                     Tx = fx.count / ox;
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15406-L15411` → after: `L15427-L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15427-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15427-L15432) · [Before (L15406-L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15406-L15411)

```diff
-                     category: Vr.gameCategoryId,
-                     square: gr(Rr),
-                     share: Xr,
-                     next: Zr.slice(1, 1 + eL).filter((rr => rr.count / dr >= tL)).map((rr => ({
-                       square: gr(rr),
-                       share: rr.count / dr
+                     category: vx.gameCategoryId,
+                     square: cx(fx),
+                     share: Tx,
+                     next: Bx.slice(1, 1 + la).filter((xx => xx.count / ox >= Ia)).map((xx => ({
+                       square: cx(xx),
+                       share: xx.count / ox
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15414` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15435) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15414)

```diff
-                       gameCategory: Vr.gameCategoryId,
+                       gameCategory: vx.gameCategoryId,
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15418-L15433` → after: `L15439-L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15439-L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15439-L15454) · [Before (L15418-L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15418-L15433)

```diff
-                     score: (Xr - GL) * xr
-                   }
-                 }
-                 const jL = /^(?:checkpoint|wave|island|zone|level)s?$/, rl = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function Wl(rr, Wr) {
-                   var or, mr, xr, Vr;
-                   if (! function(rr) {
-                       var Wr, or, mr, xr;
-                       const Vr = rr.worldCode;
-                       return [...(null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.functions) && void 0 !== Wr ? Wr : []).map((rr => rr.name)), ...(null !== (or = null === Vr || void 0 === Vr ? void 0 : Vr.constants) && void 0 !== or ? or : []).map((rr => rr.name)), ...( … [truncated]
-                     }(rr)) return null;
-                   const Zr = rr.heatmaps.some((rr => rr.players.totalCount > 0 || rr.events.some((rr => rr.heatmap.totalCount > 0)))),
-                     dr = rr.missing.some((rr => kL.test(rr)));
-                   if ((null !== (or = null === (mr = rr.flow) || void 0 === mr ? void 0 : mr.edges.length) && void 0 !== or ? or : 0) > 0 || Wr.progressions.length > 0 || Zr || dr) return null;
-                   const Rr = Object.values(null !== (xr = null === (Vr = rr.playerTotals) || void 0 === Vr ? void 0 : Vr.playerTotals) && void 0 !== xr ? xr : {}).flatMap((rr => Object.keys(rr)));
+                     score: (Tx - Va) * rx
+                   }
+                 }
+                 const Ca = /^(?:checkpoint|wave|island|zone|level)s?$/, sa = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function xR(xx, Ex) {
+                   var Hx, Kx, rx, vx;
+                   if (! function(xx) {
+                       var Ex, Hx, Kx, rx;
+                       const vx = xx.worldCode;
+                       return [...(null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.functions) && void 0 !== Ex ? Ex : []).map((xx => xx.name)), ...(null !== (Hx = null === vx || void 0 === vx ? void 0 : vx.constants) && void 0 !== Hx ? Hx : []).map((xx => xx.name)), ...( … [truncated]
+                     }(xx)) return null;
+                   const Bx = xx.heatmaps.some((xx => xx.players.totalCount > 0 || xx.events.some((xx => xx.heatmap.totalCount > 0)))),
+                     ox = xx.missing.some((xx => Fa.test(xx)));
+                   if ((null !== (Hx = null === (Kx = xx.flow) || void 0 === Kx ? void 0 : Kx.edges.length) && void 0 !== Hx ? Hx : 0) > 0 || Ex.progressions.length > 0 || Bx || ox) return null;
+                   const fx = Object.values(null !== (rx = null === (vx = xx.playerTotals) || void 0 === vx ? void 0 : vx.playerTotals) && void 0 !== rx ? rx : {}).flatMap((xx => Object.keys(xx)));
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15436` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15457) · [Before (L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15436)

```diff
-                     line: qB(rr.worldCode, Rr),
+                     line: MZ(xx.worldCode, fx),
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15441-L15454` → after: `L15462-L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15462-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15462-L15475) · [Before (L15441-L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15441-L15454)

```diff
-                 function ol(rr) {
-                   var Wr, or, mr, xr;
-                   const Vr = zU(rr),
-                     Zr = null !== (Wr = null === (or = rr.stats) || void 0 === or ? void 0 : or.rankingWindow.uniquePlayers) && void 0 !== Wr ? Wr : 0,
-                     dr = Zr >= AL && Zr < CL,
-                     Rr = dr ? AL : CL,
-                     gr = function(rr, Wr) {
-                       return rr.flatMap((rr => {
-                         const or = YL(rr, Wr);
-                         if (null === or) return [];
-                         const mr = rr.later.map((rr => YL(rr, Wr))).filter((rr => null !== rr && rr.lost >= or.lost * vL)).sort(((rr, Wr) => Wr.lost - rr.lost))[0];
-                         return [void 0 === mr ? or : {
-                           ...or,
-                           next: mr
+                 function ER(xx) {
+                   var Ex, Hx, Kx, rx;
+                   const vx = jY(xx),
+                     Bx = null !== (Ex = null === (Hx = xx.stats) || void 0 === Hx ? void 0 : Hx.rankingWindow.uniquePlayers) && void 0 !== Ex ? Ex : 0,
+                     ox = Bx >= Qa && Bx < ba,
+                     fx = ox ? Qa : ba,
+                     cx = function(xx, Ex) {
+                       return xx.flatMap((xx => {
+                         const Hx = Oa(xx, Ex);
+                         if (null === Hx) return [];
+                         const Kx = xx.later.map((xx => Oa(xx, Ex))).filter((xx => null !== xx && xx.lost >= Hx.lost * Ua)).sort(((xx, Ex) => Ex.lost - xx.lost))[0];
+                         return [void 0 === Kx ? Hx : {
+                           ...Hx,
+                           next: Kx
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15456-L15461` → after: `L15477-L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15477-L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15477-L15482) · [Before (L15456-L15461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15456-L15461)

```diff
-                       })).sort(((rr, Wr) => Wr.score - rr.score)).slice(0, IL)
-                     }([...HL(rr, Vr, Rr), ...TL(rr, Rr)], Rr),
-                     Xr = null !== (mr = dr ? function(rr, Wr, or) {
-                       var mr, xr;
-                       const Vr = RN(null !== (mr = null === (xr = rr.playerTotals) || void 0 === xr ? void 0 : xr.playerTotals) && void 0 !== mr ? mr : {}, Wr)[0];
-                       if (void 0 === Vr) return null;
+                       })).sort(((xx, Ex) => Ex.score - xx.score)).slice(0, ya)
+                     }([...ea(xx, vx, fx), ...La(xx, fx)], fx),
+                     Tx = null !== (Kx = ox ? function(xx, Ex, Hx) {
+                       var Kx, rx;
+                       const vx = Bj(null !== (Kx = null === (rx = xx.playerTotals) || void 0 === rx ? void 0 : rx.playerTotals) && void 0 !== Kx ? Kx : {}, Ex)[0];
+                       if (void 0 === vx) return null;
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15463-L15464` → after: `L15484-L15485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15484-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15484-L15485) · [Before (L15463-L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15463-L15464)

```diff
-                         eventType: Zr
-                       } = Vr, dr = Vr.values.map((rr => {
+                         eventType: Bx
+                       } = vx, ox = vx.values.map((xx => {
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15466-L15468` → after: `L15487-L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15487-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15487-L15489) · [Before (L15466-L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15466-L15468)

```diff
-                           value: Wr,
-                           players: or
-                         } = rr;
+                           value: Ex,
+                           players: Hx
+                         } = xx;
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15470-L15471` → after: `L15491-L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15491-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15491-L15492) · [Before (L15470-L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15470-L15471)

```diff
-                           name: JL(Zr, Wr),
-                           players: or
+                           name: Ma(Bx, Ex),
+                           players: Hx
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15473-L15475` → after: `L15494-L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15494-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15494-L15496) · [Before (L15473-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15473-L15475)

```diff
-                       })), Rr = {
-                         gameCategory: Vr.gameCategory,
-                         eventType: Zr,
+                       })), fx = {
+                         gameCategory: vx.gameCategory,
+                         eventType: Bx,
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15477-L15479` → after: `L15498-L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15498-L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15498-L15500) · [Before (L15477-L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15477-L15479)

```diff
-                       }, gr = sL(Zr, "number", dr, Wr, or, Rr), Xr = Vr.steps.filter((rr => rr.from.players >= ML && 1 - rr.share > hL)).sort(((rr, Wr) => rr.share - Wr.share || Wr.lost - rr.lost))[0];
-                       return "ladder" !== (null === gr || void 0 === gr ? void 0 : gr.kind) || void 0 === Xr ? gr : {
-                         ...gr,
+                       }, cx = Wa(Bx, "number", ox, Ex, Hx, fx), Tx = vx.steps.filter((xx => xx.from.players >= ka && 1 - xx.share > Xa)).sort(((xx, Ex) => xx.share - Ex.share || Ex.lost - xx.lost))[0];
+                       return "ladder" !== (null === cx || void 0 === cx ? void 0 : cx.kind) || void 0 === Tx ? cx : {
+                         ...cx,
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15481-L15485` → after: `L15502-L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15502-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15502-L15506) · [Before (L15481-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15481-L15485)

```diff
-                           from: JL(Zr, Xr.from.value),
-                           to: JL(Zr, Xr.to.value),
-                           fromPlayers: Xr.from.players,
-                           reached: Xr.reached,
-                           isOrLater: Xr.reached > Xr.to.players
+                           from: Ma(Bx, Tx.from.value),
+                           to: Ma(Bx, Tx.to.value),
+                           fromPlayers: Tx.from.players,
+                           reached: Tx.reached,
+                           isOrLater: Tx.reached > Tx.to.players
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15488-L15494` → after: `L15509-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15509-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15509-L15515) · [Before (L15488-L15494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15488-L15494)

```diff
-                     }(rr, Rr, Zr) : null) && void 0 !== mr ? mr : 0 === gr.length ? function(rr, Wr, or) {
-                       var mr, xr;
-                       let Vr = null;
-                       return Xn(null !== (mr = null === (xr = rr.playerTotals) || void 0 === xr ? void 0 : xr.playerTotals) && void 0 !== mr ? mr : {}, ((rr, mr, xr) => {
-                         if (!OL.test(mr)) return;
-                         const Zr = sL(mr, "players", Object.entries(xr).map((rr => {
-                           let [Wr, or] = rr;
+                     }(xx, fx, Bx) : null) && void 0 !== Kx ? Kx : 0 === cx.length ? function(xx, Ex, Hx) {
+                       var Kx, rx;
+                       let vx = null;
+                       return cp(null !== (Kx = null === (rx = xx.playerTotals) || void 0 === rx ? void 0 : rx.playerTotals) && void 0 !== Kx ? Kx : {}, ((xx, Kx, rx) => {
+                         if (!Da.test(Kx)) return;
+                         const Bx = Wa(Kx, "players", Object.entries(rx).map((xx => {
+                           let [Ex, Hx] = xx;
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15496-L15497` → after: `L15517-L15518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15517-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15517-L15518) · [Before (L15496-L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15496-L15497)

```diff
-                             name: Wr,
-                             players: or
+                             name: Ex,
+                             players: Hx
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15499-L15501` → after: `L15520-L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15520-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15520-L15522) · [Before (L15499-L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15499-L15501)

```diff
-                         })).sort(((rr, Wr) => Wr.players - rr.players)), Wr, or, {
-                           gameCategory: rr,
-                           eventType: mr,
+                         })).sort(((xx, Ex) => Ex.players - xx.players)), Ex, Hx, {
+                           gameCategory: xx,
+                           eventType: Kx,
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15504-L15516` → after: `L15525-L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15525-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15525-L15537) · [Before (L15504-L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15504-L15516)

```diff
-                         "ladder" === (null === Zr || void 0 === Zr ? void 0 : Zr.kind) && (null === Vr || Zr.values[0].players > Vr.values[0].players) && (Vr = Zr)
-                       })), Vr
-                     }(rr, Rr, Zr) : null,
-                     nr = null === Xr ? gr : [Xr],
-                     Sr = yL(rr, Vr, Rr),
-                     Er = null !== (xr = function(rr, Wr) {
-                       var or, mr;
-                       const xr = null !== (or = null === (mr = rr.stats) || void 0 === mr ? void 0 : mr.rankingWindow.uniquePlayers) && void 0 !== or ? or : 0;
-                       if (xr < Wr) return null;
-                       let Vr = null;
-                       for (const Zr of rr.heatmaps)
-                         for (const or of Zr.events) {
-                           if (!aE(or.eventType) || null !== iX(or.eventType, or.eventValue, rr.worldCode)) continue;
+                         "ladder" === (null === Bx || void 0 === Bx ? void 0 : Bx.kind) && (null === vx || Bx.values[0].players > vx.values[0].players) && (vx = Bx)
+                       })), vx
+                     }(xx, fx, Bx) : null,
+                     px = null === Tx ? cx : [Tx],
+                     hx = ia(xx, vx, fx),
+                     Px = null !== (rx = function(xx, Ex) {
+                       var Hx, Kx;
+                       const rx = null !== (Hx = null === (Kx = xx.stats) || void 0 === Kx ? void 0 : Kx.rankingWindow.uniquePlayers) && void 0 !== Hx ? Hx : 0;
+                       if (rx < Ex) return null;
+                       let vx = null;
+                       for (const Bx of xx.heatmaps)
+                         for (const Hx of Bx.events) {
+                           if (!tP(Hx.eventType) || null !== NT(Hx.eventType, Hx.eventValue, xx.worldCode)) continue;
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15518-L15521` → after: `L15539-L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15539-L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15539-L15542) · [Before (L15518-L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15518-L15521)

```diff
-                             areas: mr,
-                             total: xr
-                           } = fU(or.heatmap), dr = mr[0];
-                           void 0 === dr || xr < Wr || dr.count / xr < GL || null !== Vr && dr.count <= Vr.count || (Vr = {
+                             areas: Kx,
+                             total: rx
+                           } = QY(Hx.heatmap), ox = Kx[0];
+                           void 0 === ox || rx < Ex || ox.count / rx < Va || null !== vx && ox.count <= vx.count || (vx = {
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15523` → after: `L15544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15544) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15523)

```diff
-                             category: Zr.gameCategoryId,
+                             category: Bx.gameCategoryId,
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15525-L15527` → after: `L15546-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15546-L15548) · [Before (L15525-L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15525-L15527)

```diff
-                               x: dr.x,
-                               z: dr.z,
-                               y: dr.busiestY
+                               x: ox.x,
+                               z: ox.z,
+                               y: ox.busiestY
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15529-L15532` → after: `L15550-L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15550-L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15550-L15553) · [Before (L15529-L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15529-L15532)

```diff
-                             count: dr.count,
-                             total: xr,
-                             death: "" === or.eventValue ? null : `${or.eventType}: ${or.eventValue}`,
-                             selection: iL(Zr, or)
+                             count: ox.count,
+                             total: rx,
+                             death: "" === Hx.eventValue ? null : `${Hx.eventType}: ${Hx.eventValue}`,
+                             selection: za(Bx, Hx)
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15535-L15537` → after: `L15556-L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15556-L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15556-L15558) · [Before (L15535-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15535-L15537)

```diff
-                       return null === Vr ? null : {
-                         ...Vr,
-                         score: (Vr.count / Vr.total - GL) * xr
+                       return null === vx ? null : {
+                         ...vx,
+                         score: (vx.count / vx.total - Va) * rx
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15539-L15550` → after: `L15560-L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15560-L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15560-L15571) · [Before (L15539-L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15539-L15550)

```diff
-                     }(rr, Rr)) && void 0 !== xr ? xr : PL(rr, Rr),
-                     Br = null !== Sr && (0 === nr.length || Sr.score > nr[0].score) ? [Sr, ...nr] : nr,
-                     Nr = (null === Er ? Br : [...Br, Er]).map((rr => dr ? {
-                       ...rr,
-                       fewPlayers: Zr
-                     } : rr)),
-                     Ur = Wl(rr, Vr);
-                   return null === Ur ? Nr : [...Nr, Ur]
-                 }
- 
-                 function ml(rr) {
-                   return ` ${rr.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const xl=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Vl(rr,Wr){const or=ml(Wr);switch(rr.kind){case"step":{const Wr=function(rr){var Wr,or;return nu … [truncated]
+                     }(xx, fx)) && void 0 !== rx ? rx : Na(xx, fx),
+                     Zx = null !== hx && (0 === px.length || hx.score > px[0].score) ? [hx, ...px] : px,
+                     jx = (null === Px ? Zx : [...Zx, Px]).map((xx => ox ? {
+                       ...xx,
+                       fewPlayers: Bx
+                     } : xx)),
+                     Yx = xR(xx, vx);
+                   return null === Yx ? jx : [...jx, Yx]
+                 }
+ 
+                 function HR(xx) {
+                   return ` ${xx.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const KR=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function rR(xx,Ex){const Hx=HR(Ex);switch(xx.kind){case"step":{const Ex=function(xx){var Ex,Hx;return nu … [truncated]
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15552` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15573) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15552)

```diff
-                     Wr[1]
+                     Ex[1]
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15555` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15576) · [Before (L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15555)

```diff
-                     Wr[2]
+                     Ex[2]
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15557` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15578) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15557)

```diff
-                   `]}(rr).some((rr=>function(rr,Wr){const or=ml(Wr).trim();return""!==or&&rr.includes(`
+                   `]}(xx).some((xx=>function(xx,Ex){const Hx=HR(Ex).trim();return""!==Hx&&xx.includes(`
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15559` → after: `L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15580) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15559)

```diff
-                     or
+                     Hx
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15561` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15582) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15561)

```diff
-                   `)}(or,rr)));return mr(rr.to)||mr(rr.from)&&null!==Wr&&or.includes(`
+                   `)}(Hx,xx)));return Kx(xx.to)||Kx(xx.from)&&null!==Ex&&Hx.includes(`
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15563` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15584) · [Before (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15563)

```diff
-                     Wr
+                     Ex
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15565` → after: `L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15586) · [Before (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15565)

```diff
-                   `)}case"deaths":case"place":{const{square:or}=rr;return function(rr){return[...rr.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((rr=>({x:Number(rr[1]),z:Number(rr[2])})))}(Wr).some((rr=>function(rr,Wr){return rr.x>=Wr.x&&rr.x<Wr.x+FU& … [truncated]
+                   `)}case"deaths":case"place":{const{square:Hx}=xx;return function(xx){return[...xx.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((xx=>({x:Number(xx[1]),z:Number(xx[2])})))}(Ex).some((xx=>function(xx,Ex){return xx.x>=Ex.x&&xx.x<Ex.x+RY& … [truncated]
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15567` → after: `L15588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15588) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15567)

```diff
-                     mr
+                     Kx
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15571` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15592) · [Before (L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15571)

```diff
-                     mr
+                     Kx
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15575` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15596) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15575)

```diff
-                     mr
+                     Kx
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15579` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15600) · [Before (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15579)

```diff
-                     mr
+                     Kx
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15583` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15604) · [Before (L15583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15583)

```diff
-                     rr
+                     xx
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15585` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15606) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15585)

```diff
-                   `)))}}}function Zl(rr,Wr,or){if("young"===or){var mr;const or=[rr.reduce(((rr,Wr)=>"unseen"!==Wr.kind&&(null===rr||Wr.score>rr.score)?Wr:rr),null),null!==(mr=rr.find((rr=>"unseen"===rr.kind)))&&void 0!==mr?mr:null].find((rr=>null!==rr&&!Vl(rr,Wr)));return void 0 … [truncated]
+                   `)))}}}function vR(xx,Ex,Hx){if("young"===Hx){var Kx;const Hx=[xx.reduce(((xx,Ex)=>"unseen"!==Ex.kind&&(null===xx||Ex.score>xx.score)?Ex:xx),null),null!==(Kx=xx.find((xx=>"unseen"===xx.kind)))&&void 0!==Kx?Kx:null].find((xx=>null!==xx&&!rR(xx,Ex)));return void 0 … [truncated]
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15587` → after: `L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15608) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15587)

```diff
-                     rr
+                     xx
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15590` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15611) · [Before (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15590)

```diff
-                     mr[2]
+                     Kx[2]
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15594` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15615) · [Before (L15594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15594)

```diff
-                     rr
+                     xx
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15597` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15618) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15597)

```diff
-                     Wr
+                     Ex
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15601` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15622) · [Before (L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15601)

```diff
-                     rr.x
+                     xx.x
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15604` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15625) · [Before (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15604)

```diff
-                     rr.x + or
+                     xx.x + Hx
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15606` → after: `L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15627) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15606)

```diff
-                     rr.z
+                     xx.z
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15609` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15630) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15609)

```diff
-                     rr.z + or
+                     xx.z + Hx
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15612` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15633) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15612)

```diff
-                     Wr ? ` (height y ${rr.y})` : ""
+                     Ex ? ` (height y ${xx.y})` : ""
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15616` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15637) · [Before (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15616)

```diff
-                     rr.x + Wr
+                     xx.x + Ex
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15618` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15639) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15618)

```diff
-                     rr.z + Wr
+                     xx.z + Ex
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15622` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15643) · [Before (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15622)

```diff
-                     Wr("deaths")
+                     Ex("deaths")
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15624` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15645) · [Before (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15624)

```diff
-                   `];const or=rr.indexOf(": "),mr=-1===or?null:function(rr){const Wr=rr.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((rr=>""!==rr));return Wr.length>0&&Wr.length<=3&&Wr.every((rr=>/^[A-Za-z]+$/.test(rr)&&!/^[a-z]{3,}ed$/i.test(rr)&&!nl.test(rr.toLowe … [truncated]
+                   `];const Hx=xx.indexOf(": "),Kx=-1===Hx?null:function(xx){const Ex=xx.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((xx=>""!==xx));return Ex.length>0&&Ex.length<=3&&Ex.every((xx=>/^[A-Za-z]+$/.test(xx)&&!/^[a-z]{3,}ed$/i.test(xx)&&!TR.test(xx.toLowe … [truncated]
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15626` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15647) · [Before (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15626)

```diff
-                     Wr("deaths logged as")
+                     Ex("deaths logged as")
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15630` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15651) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15630)

```diff
-                     mr
+                     Kx
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15633` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15654) · [Before (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15633)

```diff
-                     Wr("deaths")
+                     Ex("deaths")
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15637` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15658) · [Before (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15637)

```diff
-                     rr.to
+                     xx.to
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15640` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15661) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15640)

```diff
-                     or("or later")
+                     Hx("or later")
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15644` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15665) · [Before (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15644)

```diff
-                     dZ(rr.group)
+                     vB(xx.group)
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15646` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15667) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15646)

```diff
-                     rr.from
+                     xx.from
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15649` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15670) · [Before (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15649)

```diff
-                     rr.to
+                     xx.to
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15653` → after: `L15674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15674) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15653)

```diff
-                     RZ(rr.lost)
+                     BB(xx.lost)
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15656` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15677) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15656)

```diff
-                     or("of the")
+                     Hx("of the")
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15659` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15680) · [Before (L15659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15659)

```diff
-                     RZ(rr.fromPlayers)
+                     BB(xx.fromPlayers)
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15662` → after: `L15683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15683) · [Before (L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15662)

```diff
-                     or("players who reached")
+                     Hx("players who reached")
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15665` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15686) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15665)

```diff
-                     rr.from
+                     xx.from
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15668` → after: `L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15689) · [Before (L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15668)

```diff
-                     or("didn't reach")
+                     Hx("didn't reach")
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15671` → after: `L15692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15692) · [Before (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15671)

```diff
-                     xr
+                     rx
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15673` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15694) · [Before (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15673)

```diff
-                     Rr
+                     fx
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15676` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15697) · [Before (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15676)

```diff
-                     Vr
+                     vx
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15679` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15700) · [Before (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15679)

```diff
-                     or("in 100 players who get to")
+                     Hx("in 100 players who get to")
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15682` → after: `L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15703) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15682)

```diff
-                     rr.from
+                     xx.from
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15685` → after: `L15706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15706) · [Before (L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15685)

```diff
-                     or("don't get to")
+                     Hx("don't get to")
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15688` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15709) · [Before (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15688)

```diff
-                     xr
+                     rx
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15692` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15713) · [Before (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15692)

```diff
-                     Vr
+                     vx
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15695` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15716) · [Before (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15695)

```diff
-                     or("of every 100 players who reach")
+                     Hx("of every 100 players who reach")
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15698` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15719) · [Before (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15698)

```diff
-                     rr.from
+                     xx.from
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15700` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15721) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15700)

```diff
-                     RZ(rr.fromPlayers)
+                     BB(xx.fromPlayers)
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15702` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15723) · [Before (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15702)

```diff
-                     or("don't reach")
+                     Hx("don't reach")
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15705` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15726) · [Before (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15705)

```diff
-                     xr
+                     rx
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15707` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15728) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15707)

```diff
-                     RZ(rr.fromPlayers - rr.lost)
+                     BB(xx.fromPlayers - xx.lost)
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15709` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15730) · [Before (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15709)

```diff
-                     Rr
+                     fx
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15713` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15734) · [Before (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15713)

```diff
-                     Vr
+                     vx
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15716` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15737) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15716)

```diff
-                     or("of every 100 players who reach")
+                     Hx("of every 100 players who reach")
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15719` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15740) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15719)

```diff
-                     rr.from
+                     xx.from
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15722` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15743) · [Before (L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15722)

```diff
-                     or("don't reach")
+                     Hx("don't reach")
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15725` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15746) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15725)

```diff
-                     xr
+                     rx
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15727` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15748) · [Before (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15727)

```diff
-                       RZ(rr.lost)
+                       BB(xx.lost)
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15730` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15751) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15730)

```diff
-                       or("of")
+                       Hx("of")
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15733` → after: `L15754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15754) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15733)

```diff
-                       RZ(rr.fromPlayers)
+                       BB(xx.fromPlayers)
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15735` → after: `L15756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15756) · [Before (L15735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15735)

```diff
-                       Rr
+                       fx
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15738` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15759) · [Before (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15738)

```diff
-                     or("in")
+                     Hx("in")
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15741` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15762) · [Before (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15741)

```diff
-                     rr.category
+                     xx.category
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15745` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15766) · [Before (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15745)

```diff
-                     RZ(rr.count)
+                     BB(xx.count)
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15748` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15769) · [Before (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15748)

```diff
-                     or("of")
+                     Hx("of")
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15751` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15772) · [Before (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15751)

```diff
-                     RZ(rr.total)
+                     BB(xx.total)
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15753` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15774) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15753)

```diff
-                   `:null,Zr=dl(rr.count,rr.total),dr=Sl(rr.death,or);return Wr?{label:2*rr.count>rr.total?or("Most deaths"):or("Many deaths"),parts:[null!==Vr&&void 0!==Vr?Vr:`
+                   `:null,Bx=BR(xx.count,xx.total),ox=pR(xx.death,Hx);return Ex?{label:2*xx.count>xx.total?Hx("Most deaths"):Hx("Many deaths"),parts:[null!==vx&&void 0!==vx?vx:`
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15755` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15776) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15755)

```diff
-                     Zr
+                     Bx
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15758` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15779) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15758)

```diff
-                     or("in 100")
+                     Hx("in 100")
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15762` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15783) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15762)

```diff
-                     or("happen near")
+                     Hx("happen near")
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15765` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15786) · [Before (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15765)

```diff
-                     Xl(rr.square)
+                     cR(xx.square)
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15768` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15789) · [Before (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15768)

```diff
-                     xr
+                     rx
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15772` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15793) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15772)

```diff
-                     or("Death hotspot")
+                     Hx("Death hotspot")
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15775` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15796) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15775)

```diff
-                     xr
+                     rx
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15777` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15798) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15777)

```diff
-                   `,parts:[null!==Vr&&void 0!==Vr?Vr:`
+                   `,parts:[null!==vx&&void 0!==vx?vx:`
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15779` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15800) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15779)

```diff
-                     Zr
+                     Bx
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15782` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15803) · [Before (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15782)

```diff
-                     or("of every 100")
+                     Hx("of every 100")
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15786` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15807) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15786)

```diff
-                     xr
+                     rx
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15789` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15810) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15789)

```diff
-                     or("in the past week happened at")
+                     Hx("in the past week happened at")
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15792` → after: `L15813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15813) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15792)

```diff
-                     gl(rr.square)
+                     fR(xx.square)
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15796` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15817) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15796)

```diff
-                     or("in")
+                     Hx("in")
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15799` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15820) · [Before (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15799)

```diff
-                     rr.category
+                     xx.category
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15803` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15824) · [Before (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15803)

```diff
-                     or("near")
+                     Hx("near")
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15806` → after: `L15827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15827) · [Before (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15806)

```diff
-                     Xl(rr.square)
+                     cR(xx.square)
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15809` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15830) · [Before (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15809)

```diff
-                     mr
+                     Kx
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15811` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15832) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15811)

```diff
-                     xr
+                     rx
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15814` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15835) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15814)

```diff
-                     or("in 100 minutes of play")
+                     Hx("in 100 minutes of play")
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15818` → after: `L15839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15839) · [Before (L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15818)

```diff
-                     gl(Wr, !1)
+                     fR(Ex, !1)
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15820` → after: `L15841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15841) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15820)

```diff
-                       dl(mr, 1)
+                       BR(Kx, 1)
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15823` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15844) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15823)

```diff
-                       or("of 100")
+                       Hx("of 100")
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15826` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15847) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15826)

```diff
-                     or("Busiest place")
+                     Hx("Busiest place")
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15829` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15850) · [Before (L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15829)

```diff
-                     mr
+                     Kx
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15833` → after: `L15854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15854) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15833)

```diff
-                     gl(rr.square)
+                     fR(xx.square)
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15835` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15856) · [Before (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15835)

```diff
-                     or("with")
+                     Hx("with")
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15838` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15859) · [Before (L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15838)

```diff
-                     xr
+                     rx
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15841` → after: `L15862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15862) · [Before (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15841)

```diff
-                     or("of every 100 minutes played")
+                     Hx("of every 100 minutes played")
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15844` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15865) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15844)

```diff
-                     0 === Vr.length ? "" : `; ${or("next busiest")}: ${Vr.join(", ")}`
+                     0 === vx.length ? "" : `; ${Hx("next busiest")}: ${vx.join(", ")}`
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15848` → after: `L15869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15869) · [Before (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15848)

```diff
-                     mr
+                     Kx
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15850` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15871) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15850)

```diff
-                     RZ(xr)
+                     BB(rx)
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15853` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15874) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15853)

```diff
-                     0 === Wr ? ` ${or("players")}` : ""
+                     0 === Ex ? ` ${Hx("players")}` : ""
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15857` → after: `L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15878) · [Before (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15857)

```diff
-                     or("Players per")
+                     Hx("Players per")
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15860` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15881) · [Before (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15860)

```diff
-                     rr.eventType
+                     xx.eventType
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15863` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15884) · [Before (L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15863)

```diff
-                     or("event")
+                     Hx("event")
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15867` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15888) · [Before (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15867)

```diff
-                     or("Players at each")
+                     Hx("Players at each")
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15870` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15891) · [Before (L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15870)

```diff
-                     rr.eventType
+                     xx.eventType
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15873` → after: `L15894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15894) · [Before (L15873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15873)

```diff
-                     Rl(Vr.from, Vr.to)
+                     oR(vx.from, vx.to)
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15876` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15897) · [Before (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15876)

```diff
-                     Vr.isOrLater ? ` ${or("or later")}` : ""
+                     vx.isOrLater ? ` ${Hx("or later")}` : ""
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15879` → after: `L15900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15900) · [Before (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15879)

```diff
-                     or("loses the most")
+                     Hx("loses the most")
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15881` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15902) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15881)

```diff
-                     RZ(Vr.fromPlayers)
+                     BB(vx.fromPlayers)
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15884` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15905) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15884)

```diff
-                     RZ(Vr.reached)
+                     BB(vx.reached)
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15887` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15908) · [Before (L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15887)

```diff
-                     or("players")
+                     Hx("players")
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15891` → after: `L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15912) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15891)

```diff
-                     xr
+                     rx
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15893` → after: `L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15914) · [Before (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15893)

```diff
-                     Wr.join(", ")
+                     Ex.join(", ")
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15896` → after: `L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15917) · [Before (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15896)

```diff
-                     rr.hasMore ? ", \u2026" : ""
+                     xx.hasMore ? ", \u2026" : ""
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15899` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15920) · [Before (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15899)

```diff
-                     Zr
+                     Bx
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15903` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15924) · [Before (L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15903)

```diff
-                     xr
+                     rx
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15906` → after: `L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15927) · [Before (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15906)

```diff
-                     or("This line, first inside")
+                     Hx("This line, first inside")
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15909` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15930) · [Before (L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15909)

```diff
-                     or("would log it")
+                     Hx("would log it")
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15912` → after: `L15933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15933) · [Before (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15912)

```diff
-                     or("between minute")
+                     Hx("between minute")
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15915` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15936) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15915)

```diff
-                     rr.minute - 1
+                     xx.minute - 1
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15918` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15939) · [Before (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15918)

```diff
-                     or("and")
+                     Hx("and")
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15921` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15942) · [Before (L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15921)

```diff
-                     rr.minute
+                     xx.minute
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15925` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15946) · [Before (L15925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15925)

```diff
-                     or("Minute")
+                     Hx("Minute")
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15928` → after: `L15949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15949) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15928)

```diff
-                     rr.minute
+                     xx.minute
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15932` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15953) · [Before (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15932)

```diff
-                     rr.ended
+                     xx.ended
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15935` → after: `L15956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15956) · [Before (L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15935)

```diff
-                     or("in 100 plays end")
+                     Hx("in 100 plays end")
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15938` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15959) · [Before (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15938)

```diff
-                     mr
+                     Kx
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15940` → after: `L15961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15961) · [Before (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15940)

```diff
-                     or("most games")
+                     Hx("most games")
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15942` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15963) · [Before (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15942)

```diff
-                     rr.typicalEnded
+                     xx.typicalEnded
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15945` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15966) · [Before (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15945)

```diff
-                     rr.ended
+                     xx.ended
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15948` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15969) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15948)

```diff
-                     or("of every 100 sessions end")
+                     Hx("of every 100 sessions end")
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15951` → after: `L15972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15972) · [Before (L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15951)

```diff
-                     mr
+                     Kx
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15954` → after: `L15975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15975) · [Before (L15954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15954)

```diff
-                     or("in a typical Bloxd game")
+                     Hx("in a typical Bloxd game")
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15956` → after: `L15977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15977) · [Before (L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15956)

```diff
-                     rr.typicalEnded
+                     xx.typicalEnded
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15959` → after: `L15980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15980) · [Before (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15959)

```diff
-                     or("do")
+                     Hx("do")
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15963` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15984) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15963)

```diff
-                     or("Only")
+                     Hx("Only")
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15966` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15987) · [Before (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15966)

```diff
-                     RZ(rr.fewPlayers)
+                     BB(xx.fewPlayers)
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15969` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15990) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15969)

```diff
-                     or("players this week, so this is a hint.")
+                     Hx("players this week, so this is a hint.")
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15973` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15994) · [Before (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15973)

```diff
-                     or("Only")
+                     Hx("Only")
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15976` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L15997) · [Before (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15976)

```diff
-                     RZ(rr.fewPlayers)
+                     BB(xx.fewPlayers)
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15979` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16000) · [Before (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15979)

```diff
-                     or("players this week, so this is a hint:")
+                     Hx("players this week, so this is a hint:")
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15983` → after: `L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16004) · [Before (L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15983)

```diff
-                     Zr
+                     Bx
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15986` → after: `L16007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16007) · [Before (L15986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15986)

```diff
-                     xr
+                     rx
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15988` → after: `L16009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16009) · [Before (L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15988)

```diff
-                   `,...Vr]:[Zr,...mr.parts]}}function Nl(rr,Wr){var or,mr;const xr=null!==(or=null===(mr=rr.stats)||void 0===mr?void 0:mr.rankingWindow.uniquePlayers)&&void 0!==or?or:0;return rr.heatmaps.flatMap((or=>or.events.flatMap((mr=>{if(!aE(mr.eventType)||null!==iX(mr.even … [truncated]
+                   `,...vx]:[Bx,...Kx.parts]}}function ZR(xx,Ex){var Hx,Kx;const rx=null!==(Hx=null===(Kx=xx.stats)||void 0===Kx?void 0:Kx.rankingWindow.uniquePlayers)&&void 0!==Hx?Hx:0;return xx.heatmaps.flatMap((Hx=>Hx.events.flatMap((Kx=>{if(!tP(Kx.eventType)||null!==NT(Kx.even … [truncated]
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15990` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16011) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15990)

```diff
-                     mr.eventType
+                     Kx.eventType
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15992` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16013) · [Before (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15992)

```diff
-                     mr.eventValue
+                     Kx.eventValue
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15994` → after: `L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16015) · [Before (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15994)

```diff
-                   `,selection:iL(or,mr),score:(dr.count/Zr-GL)*xr}]}))))}function Ul(rr){var Wr,or;if((null!==(Wr=null===(or=rr.stats)||void 0===or?void 0:or.rankingWindow.uniquePlayers)&&void 0!==Wr?Wr:0)<CL)return[];const mr=yL(rr,zU(rr),CL),xr=PL(rr,CL);return[...null===mr?[]: … [truncated]
+                   `,selection:za(Hx,Kx),score:(ox.count/Bx-Va)*rx}]}))))}function jR(xx){var Ex,Hx;if((null!==(Ex=null===(Hx=xx.stats)||void 0===Hx?void 0:Hx.rankingWindow.uniquePlayers)&&void 0!==Ex?Ex:0)<ba)return[];const Kx=ia(xx,jY(xx),ba),rx=Na(xx,ba);return[...null===Kx?[]: … [truncated]
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15996` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16017) · [Before (L15996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15996)

```diff
-                     Wr[or - 1]
+                     Ex[Hx - 1]
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15999` → after: `L16020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16020) · [Before (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L15999)

```diff
-                     rr
+                     xx
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16001` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16022) · [Before (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16001)

```diff
-                   `])).some((rr=>pl.test(rr)))&&!Wr.some((rr=>Kl.test(rr)))}(Rn(rr.to))&&rr.players>=Dl&&rr.players>=rr.fromPlayers*zl));if(1!==xr.length)return null;const[Vr]=xr;return{step:Wr.from,fromPlayers:Vr.fromPlayers,event:Rn(Vr.to),players:Vr.players}}function Ql(rr){re … [truncated]
+                   `])).some((xx=>dR.test(xx)))&&!Ex.some((xx=>GR.test(xx)))}(op(xx.to))&&xx.players>=SR&&xx.players>=xx.fromPlayers*YR));if(1!==rx.length)return null;const[vx]=rx;return{step:Ex.from,fromPlayers:vx.fromPlayers,event:op(vx.to),players:vx.players}}function RR(xx){re … [truncated]
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16003-L16004` → after: `L16024-L16025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16024-L16025) · [Before (L16003-L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16003-L16004)

```diff
-                     Zr.params[xr]
-                   })`;return IB(Vr,Zr.callback,Zr.params[Wr],or,dr,mr)}}function tl(rr){return Wr=>{const or=qB(Wr,[]);return null!==or&&rr.test(or.code)?or:null}}const el=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Il=new … [truncated]
+                     Bx.params[rx]
+                   })`;return lZ(vx,Bx.callback,Bx.params[Ex],Hx,ox,Kx)}}function IR(xx){return Ex=>{const Hx=MZ(Ex,[]);return null!==Hx&&xx.test(Hx.code)?Hx:null}}const lR=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),yR=new … [truncated]
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16006` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16027) · [Before (L16006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16006)

```diff
-                     Wr("and")
+                     Ex("and")
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16010` → after: `L16031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16031) · [Before (L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16010)

```diff
-                     rr
+                     xx
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16013` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16034) · [Before (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16013)

```diff
-                     Wr
+                     Ex
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16015` → after: `L16036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16036) · [Before (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16015)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function gQ(rr,Wr){return rr.filter((rr=>rr.fromPlayers>=Math.max(WQ,Wr*oQ)&&1-rr.reached/rr.fromPlayers>rQ)).sort(((rr,Wr)=>rr.reached/rr.fromPlayers-Wr.reached/Wr.fromPlayers||Wr.fromPlayers-Wr.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ft(xx,Ex){return xx.filter((xx=>xx.fromPlayers>=Math.max(xt,Ex*Et)&&1-xx.reached/xx.fromPlayers>sR)).sort(((xx,Ex)=>xx.reached/xx.fromPlayers-Ex.reached/Ex.fromPlayers||Ex.fromPlayers-Ex.reached … [truncated]
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16017` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16038) · [Before (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16017)

```diff
-                     Rr.from.split(" / ").slice(0, -1).join(" / ")
+                     fx.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16019` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16040) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16019)

```diff
-                     rr.type
+                     xx.type
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16021` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16042) · [Before (L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16021)

```diff
-                   `,mr=null!==(Zr=Vr.get(or))&&void 0!==Zr?Zr:{steps:[],firstPlayers:0,lastFrom:Rr.from,lastNumber:-1/0};mr.steps.push({from:dQ(Rr.from),to:dQ(Rr.to),fromPlayers:Rr.fromPlayers,reached:Rr.players,isEnd:!1}),mr.firstPlayers=Math.max(mr.firstPlayers,Rr.fromPlayers), … [truncated]
+                   `,Kx=null!==(Bx=vx.get(Hx))&&void 0!==Bx?Bx:{steps:[],firstPlayers:0,lastFrom:fx.from,lastNumber:-1/0};Kx.steps.push({from:Bt(fx.from),to:Bt(fx.to),fromPlayers:fx.fromPlayers,reached:fx.players,isEnd:!1}),Kx.firstPlayers=Math.max(Kx.firstPlayers,fx.fromPlayers), … [truncated]
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16023` → after: `L16044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16044) · [Before (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16023)

```diff
-                     Wr.type
+                     Ex.type
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16026` → after: `L16047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16047) · [Before (L16026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16026)

```diff
-                     Wr.value
+                     Ex.value
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16028-L16029` → after: `L16049-L16050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16049-L16050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16049-L16050) · [Before (L16028-L16029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16028-L16029)

```diff
-                   `)})),or=void 0===rr?Rr.steps:[...Rr.steps,{from:dQ(rr.from),to:dQ(rr.to),fromPlayers:rr.fromPlayers,reached:rr.players,isEnd:!0}];or.length>=jl&&Rr.firstPlayers>=Wr&&(null===dr||Rr.firstPlayers>dr.firstPlayers)&&(dr={steps:or,firstPlayers:Rr.firstPlayers})}retu … [truncated]
-                     Wr.toLocaleString("en-US")
+                   `)})),Hx=void 0===xx?fx.steps:[...fx.steps,{from:Bt(xx.from),to:Bt(xx.to),fromPlayers:xx.fromPlayers,reached:xx.players,isEnd:!0}];Hx.length>=CR&&fx.firstPlayers>=Ex&&(null===ox||fx.firstPlayers>ox.firstPlayers)&&(ox={steps:Hx,firstPlayers:fx.firstPlayers})}retu … [truncated]
+                     Ex.toLocaleString("en-US")
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16031` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16052) · [Before (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16031)

```diff
-                     Wr
+                     Ex
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16034` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16055) · [Before (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16034)

```diff
-                     or(rr.fromPlayers)
+                     Hx(xx.fromPlayers)
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16037-L16038` → after: `L16058-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16058-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16058-L16059) · [Before (L16037-L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16037-L16038)

```diff
-                     or(rr.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,yV.g)(Wr,mr,(0,yV.j)("\\d,.")).length>0}(rr,or))).slice(0,"young"===mr?0:sU(mr)?VQ:xQ)}function zQ(rr,Wr,or,mr){const xr=sU(or),Vr=Wr[0]===rr.steps[0],Zr=mr(Vr?"Hardest steps":"Next hardest steps"),dr="week"===rr.since?mr("pas … [truncated]
+                     Hx(xx.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,Wv.f)(Ex,Kx,(0,Wv.n)("\\d,.")).length>0}(xx,Hx))).slice(0,"young"===Kx?0:OY(Kx)?rt:Kt)}function Yt(xx,Ex,Hx,Kx){const rx=OY(Hx),vx=Ex[0]===xx.steps[0],Bx=Kx(vx?"Hardest steps":"Next hardest steps"),ox="week"===xx.since?Kx("pas … [truncated]
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16040` → after: `L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16061) · [Before (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16040)

```diff
-                     Zr
+                     Bx
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16042` → after: `L16063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16063) · [Before (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16042)

```diff
-                     dr
+                     ox
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16045` → after: `L16066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16066) · [Before (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16045)

```diff
-                     mr("get to")
+                     Kx("get to")
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16048` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16069) · [Before (L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16048)

```diff
-                     Wr.to
+                     Ex.to
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16052` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16073) · [Before (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16052)

```diff
-                     rr.isFew ? `${RZ(Vr)} ${mr("of the")} ${RZ(Wr.fromPlayers)}` : `${Zr=Vr,dr=Wr.fromPlayers,String(Zr>0?Math.max(1,Math.round(Zr/dr*100)):0)} ${mr("in 100")}`
+                     xx.isFew ? `${BB(vx)} ${Kx("of the")} ${BB(Ex.fromPlayers)}` : `${Bx=vx,ox=Ex.fromPlayers,String(Bx>0?Math.max(1,Math.round(Bx/ox*100)):0)} ${Kx("in 100")}`
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16055` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16076) · [Before (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16055)

```diff
-                     mr("players who get to")
+                     Kx("players who get to")
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16058` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16079) · [Before (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16058)

```diff
-                     Wr.from
+                     Ex.from
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16061` → after: `L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16082) · [Before (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16061)

```diff
-                     mr("don't")
+                     Kx("don't")
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16064` → after: `L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16085) · [Before (L16064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16064)

```diff
-                     xr
+                     rx
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16068` → after: `L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16089) · [Before (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16068)

```diff
-                     Math.round(Vr / Wr.fromPlayers * 100)
+                     Math.round(vx / Ex.fromPlayers * 100)
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16071` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16092) · [Before (L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16071)

```diff
-                     RZ(Wr.fromPlayers)
+                     BB(Ex.fromPlayers)
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16074` → after: `L16095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16095) · [Before (L16074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16074)

```diff
-                     RZ(Wr.reached)
+                     BB(Ex.reached)
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16077` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16098) · [Before (L16077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16077)

```diff
-                     mr("players")
+                     Kx("players")
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16079` → after: `L16100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16100) · [Before (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16079)

```diff
-                       gr
+                       cx
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16082-L16083` → after: `L16103-L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16103-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16103-L16104) · [Before (L16082-L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16082-L16083)

```diff
-                       mr("get no further")
-                     }) `,Rr]}}))}}const DQ=10,pQ=.25,KQ=.9,LQ=20,lQ=.15,QQ=5,FQ=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,aQ=3,CQ=3,AQ=2,fQ=5,wQ=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       Kx("get no further")
+                     }) `,fx]}}))}}const St=10,dt=.25,Gt=.9,ut=20,Rt=.15,tt=5,At=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,bt=3,Qt=3,nt=2,wt=5,Dt=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16085` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16106) · [Before (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16085)

```diff
-                     rr.eventType
+                     xx.eventType
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16088` → after: `L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16109) · [Before (L16088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16088)

```diff
-                     or
+                     Hx
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16090` → after: `L16111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16111) · [Before (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16090)

```diff
-                   `))})))return null;const Wr=Object.fromEntries(rr.values.map((rr=>{let{value:Wr,players:or}=rr;return[Wr,or]}))),or=RN({[rr.gameCategory]:{[rr.eventType]:Wr}},QQ)[0];if(void 0===or)return null;const mr=or.steps.filter((rr=>rr.from.players>=QQ&&1-rr.share>lQ)).so … [truncated]
+                   `))})))return null;const Ex=Object.fromEntries(xx.values.map((xx=>{let{value:Ex,players:Hx}=xx;return[Ex,Hx]}))),Hx=Bj({[xx.gameCategory]:{[xx.eventType]:Ex}},tt)[0];if(void 0===Hx)return null;const Kx=Hx.steps.filter((xx=>xx.from.players>=tt&&1-xx.share>Rt)).so … [truncated]
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16092` → after: `L16113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16113) · [Before (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16092)

```diff
-                     Br
+                     Zx
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16094` → after: `L16115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16115) · [Before (L16094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16094)

```diff
-                     Nr
+                     jx
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16098` → after: `L16119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16119) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16098)

```diff
-                     EZ(Wr)
+                     pB(Ex)
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16102` → after: `L16123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16123) · [Before (L16102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16102)

```diff
-                     Wr
+                     Ex
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16106` → after: `L16127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16127) · [Before (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16106)

```diff
-                     Wr
+                     Ex
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16110` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16131) · [Before (L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16110)

```diff
-                     Wr
+                     Ex
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16112` → after: `L16133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16133) · [Before (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16112)

```diff
-                   es `))}))}function tQ(rr,Wr){const or=rr.valueKeys.length<=Wr.valueKeys.length?rr:Wr,mr=new Set(or===rr?Wr.valueKeys:rr.valueKeys),xr=or.valueKeys.filter((rr=>mr.has(rr))).length;return xr>0&&2*xr>=or.valueKeys.length}function eQ(rr,Wr,or){const mr="young"===Wr, … [truncated]
+                   es `))}))}function lt(xx,Ex){const Hx=xx.valueKeys.length<=Ex.valueKeys.length?xx:Ex,Kx=new Set(Hx===xx?Ex.valueKeys:xx.valueKeys),rx=Hx.valueKeys.filter((xx=>Kx.has(xx))).length;return rx>0&&2*rx>=Hx.valueKeys.length}function yt(xx,Ex,Hx){const Kx="young"===Ex, … [truncated]
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16114` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16135) · [Before (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16114)

```diff
-                     IQ(rr, mr, Vr, or)
+                     Ut(xx, Kx, vx, Hx)
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16118` → after: `L16139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16139) · [Before (L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16118)

```diff
-                     RZ(xr.players)
+                     BB(rx.players)
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16121` → after: `L16142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16142) · [Before (L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16121)

```diff
-                     mr("players so far")
+                     Kx("players so far")
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16125` → after: `L16146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16146) · [Before (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16125)

```diff
-                     RZ(xr.players)
+                     BB(rx.players)
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16128` → after: `L16149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16149) · [Before (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16128)

```diff
-                     mr("players sent it")
+                     Kx("players sent it")
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16131` → after: `L16152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16152) · [Before (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16131)

```diff
-                     or
+                     Hx
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16135` → after: `L16156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16156) · [Before (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16135)

```diff
-                     xr
+                     rx
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16137` → after: `L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16158) · [Before (L16137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16137)

```diff
-                     RZ(Vr)
+                     BB(vx)
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16140` → after: `L16161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16161) · [Before (L16140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16140)

```diff
-                     0 === or || Wr ? ` ${mr("players")}` : ""
+                     0 === Hx || Ex ? ` ${Kx("players")}` : ""
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16144` → after: `L16165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16165) · [Before (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16144)

```diff
-                     rr.join(", ")
+                     xx.join(", ")
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16147` → after: `L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16168) · [Before (L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16147)

```diff
-                     xr.hasMore ? ", \u2026" : ""
+                     rx.hasMore ? ", \u2026" : ""
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16151` → after: `L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16172) · [Before (L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16151)

```diff
-                     Vr
+                     vx
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16153` → after: `L16174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16174) · [Before (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16153)

```diff
-                     or
+                     Hx
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16156` → after: `L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16177) · [Before (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16156)

```diff
-                     Vr
+                     vx
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16158` → after: `L16179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16179) · [Before (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16158)

```diff
-                       or
+                       Hx
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16161` → after: `L16182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16182) · [Before (L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16161)

```diff
-                       xr.isFirstAndLast ? "" : `, ${mr("most first")}`
+                       rx.isFirstAndLast ? "" : `, ${Kx("most first")}`
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16164` → after: `L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16185) · [Before (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16164)

```diff
-                     xr.to
+                     rx.to
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16167` → after: `L16188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16188) · [Before (L16167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16167)

```diff
-                     mr("or later")
+                     Kx("or later")
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16171` → after: `L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16192) · [Before (L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16171)

```diff
-                     RZ(xr.fromPlayers)
+                     BB(rx.fromPlayers)
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16174` → after: `L16195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16195) · [Before (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16174)

```diff
-                     mr("players got to")
+                     Kx("players got to")
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16177` → after: `L16198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16198) · [Before (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16177)

```diff
-                     xr.from
+                     rx.from
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16179` → after: `L16200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16200) · [Before (L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16179)

```diff
-                     mr("only")
+                     Kx("only")
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16182` → after: `L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16203) · [Before (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16182)

```diff
-                     RZ(xr.reached)
+                     BB(rx.reached)
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16185` → after: `L16206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16206) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16185)

```diff
-                     mr("got to")
+                     Kx("got to")
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16188` → after: `L16209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16209) · [Before (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16188)

```diff
-                     rr
+                     xx
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16190` → after: `L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16211) · [Before (L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16190)

```diff
-                     or
+                     Hx
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16193` → after: `L16214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16214) · [Before (L16193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16193)

```diff
-                     xr.from
+                     rx.from
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16196` → after: `L16217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16217) · [Before (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16196)

```diff
-                     rr
+                     xx
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16199` → after: `L16220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16220) · [Before (L16199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16199)

```diff
-                     mr("loses the most")
+                     Kx("loses the most")
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16201` → after: `L16222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16222) · [Before (L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16201)

```diff
-                     RZ(xr.fromPlayers)
+                     BB(rx.fromPlayers)
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16204` → after: `L16225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16225) · [Before (L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16204)

```diff
-                     RZ(xr.reached)
+                     BB(rx.reached)
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16207` → after: `L16228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16228) · [Before (L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16207)

```diff
-                     mr("players")
+                     Kx("players")
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16209` → after: `L16230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16230) · [Before (L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16209)

```diff
-                     or
+                     Hx
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16211` → after: `L16232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16232) · [Before (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16211)

```diff
-                     mr("few players")
+                     Kx("few players")
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16215` → after: `L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16236) · [Before (L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16215)

```diff
-                     mr("the usual number is about")
+                     Kx("the usual number is about")
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16218` → after: `L16239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16239) · [Before (L16218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16218)

```diff
-                     RV(xr.median)
+                     Bv(rx.median)
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16220` → after: `L16241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16241) · [Before (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16220)

```diff
-                     mr("this week")
+                     Kx("this week")
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16223` → after: `L16244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16244) · [Before (L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16223)

```diff
-                     mr("the middle number this week is")
+                     Kx("the middle number this week is")
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16226` → after: `L16247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16247) · [Before (L16226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16226)

```diff
-                     RV(xr.median)
+                     Bv(rx.median)
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16228` → after: `L16249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16249) · [Before (L16228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16228)

```diff
-                     mr("and half are between")
+                     Kx("and half are between")
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16231` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16252) · [Before (L16231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16231)

```diff
-                     RV(xr.p25)
+                     Bv(rx.p25)
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16234` → after: `L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16255) · [Before (L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16234)

```diff
-                     mr("and")
+                     Kx("and")
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16237` → after: `L16258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16258) · [Before (L16237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16237)

```diff
-                     RV(xr.p75)
+                     Bv(rx.p75)
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16239` → after: `L16260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16260) · [Before (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16239)

```diff
-                       RZ(xr.players)
+                       BB(rx.players)
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16242` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16263) · [Before (L16242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16242)

```diff
-                       mr("players")
+                       Kx("players")
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16245` → after: `L16266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16266) · [Before (L16245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16245)

```diff
-                       rr
+                       xx
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16248` → after: `L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16269) · [Before (L16248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16248)

```diff
-                     2 * xr.count > xr.total ? mr("most happen near") : mr("lots happen near")
+                     2 * rx.count > rx.total ? Kx("most happen near") : Kx("lots happen near")
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16251` → after: `L16272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16272) · [Before (L16251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16251)

```diff
-                     xr.x + rr
+                     rx.x + xx
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16253` → after: `L16274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16274) · [Before (L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16253)

```diff
-                     xr.z + rr
+                     rx.z + xx
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16255` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16276) · [Before (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16255)

```diff
-                     mr("this week")
+                     Kx("this week")
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16258-L16261` → after: `L16279-L16282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16279-L16282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16279-L16282) · [Before (L16258-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16258-L16261)

```diff
-                     function(rr, Wr) {
-                       const or = Wr > 0 ? Math.round(rr / Wr * 100) : 0;
-                       return String(rr > 0 ? Math.max(1, or) : 0)
-                     }(xr.count, xr.total)
+                     function(xx, Ex) {
+                       const Hx = Ex > 0 ? Math.round(xx / Ex * 100) : 0;
+                       return String(xx > 0 ? Math.max(1, Hx) : 0)
+                     }(rx.count, rx.total)
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16264` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16285) · [Before (L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16264)

```diff
-                     mr("of every 100 in the past week happened at")
+                     Kx("of every 100 in the past week happened at")
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16267` → after: `L16288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16288) · [Before (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16267)

```diff
-                     xr.x
+                     rx.x
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16270` → after: `L16291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16291) · [Before (L16270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16270)

```diff
-                     mr("to")
+                     Kx("to")
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16273` → after: `L16294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16294) · [Before (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16273)

```diff
-                     xr.x + rr
+                     rx.x + xx
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16275` → after: `L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16296) · [Before (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16275)

```diff
-                     xr.z
+                     rx.z
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16278` → after: `L16299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16299) · [Before (L16278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16278)

```diff
-                     mr("to")
+                     Kx("to")
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16281` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16302) · [Before (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16281)

```diff
-                     xr.z + rr
+                     rx.z + xx
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16283-L16285` → after: `L16304-L16306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16304-L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16304-L16306) · [Before (L16283-L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16283-L16285)

```diff
-                   `}}}or(8677);const vQ=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,MQ=/(\d+(?:\.\d+)?)\s?%/g,JQ=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
-                     ",WF=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${rF}`,"
-                     g "),oF=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
+                   `}}}Hx(8855);const kt=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Mt=/(\d+(?:\.\d+)?)\s?%/g,Jt=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
+                     ",EA=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${xA}`,"
+                     g "),HA=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16301` → after: `L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16322) · [Before (L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16301)

```diff
-                     `]$/g,"")})),...(null!==(Wr=rr.calls)&&void 0!==Wr?Wr:[]).flatMap((rr=>{let{strings:Wr}=rr;return Wr})),...(null!==(or=rr.messages)&&void 0!==or?or:[]).map((rr=>{let{text:Wr}=rr;return Wr})),...rr.playerText,...rr.events.flatMap((rr=>{let{eventType:Wr,values:o … [truncated]
+                     `]$/g,"")})),...(null!==(Ex=xx.calls)&&void 0!==Ex?Ex:[]).flatMap((xx=>{let{strings:Ex}=xx;return Ex})),...(null!==(Hx=xx.messages)&&void 0!==Hx?Hx:[]).map((xx=>{let{text:Ex}=xx;return Ex})),...xx.playerText,...xx.events.flatMap((xx=>{let{eventType:Ex,values:H … [truncated]
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16306` → after: `L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16327) · [Before (L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16306)

```diff
-                     }( ? ![\\w$])`).test(rr)||(0,yV.g)(rr,new RegExp(`
+                     }( ? ![\\w$])`).test(xx)||(0,Wv.f)(xx,new RegExp(`
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16310` → after: `L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16331) · [Before (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16310)

```diff
-                     s *= ( ? ![ => ])`),yV.n).length>0||DB(rr,Wr)||new RegExp(`( ? : ^ | [{
+                     s *= ( ? ![ => ])`),Wv.p).length>0||YZ(xx,Ex)||new RegExp(`( ? : ^ | [{
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16316` → after: `L16337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16337) · [Before (L16316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16316)

```diff
-                         `,"m").test(rr)}const EF=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,BF=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                         `,"m").test(xx)}const PA=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,ZA=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16333` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16354) · [Before (L16333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16333)

```diff
-                               const mr = [...Wr.playerText, ...(null !== (or = Wr.messages) && void 0 !== or ? or : []).map((rr => {
+                               const Kx = [...Ex.playerText, ...(null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : []).map((xx => {
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16342-L16343` → after: `L16363-L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16363-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16363-L16364) · [Before (L16342-L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16342-L16343)

```diff
-                                 const rr = null !== (Vr = null !== (Zr = null !== (dr = Rr[1]) && void 0 !== dr ? dr : Rr[2]) && void 0 !== Zr ? Zr : Rr[3]) && void 0 !== Vr ? Vr : Rr[4];
-                                 for (const [Wr] of(0, yV.g)(rr, EF, (0, yV.j)("\\w/:."))) {
+                                 const xx = null !== (vx = null !== (Bx = null !== (ox = fx[1]) && void 0 !== ox ? ox : fx[2]) && void 0 !== Bx ? Bx : fx[3]) && void 0 !== vx ? vx : fx[4];
+                                 for (const [Ex] of(0, Wv.f)(xx, PA, (0, Wv.n)("\\w/:."))) {
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16352` → after: `L16373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16373) · [Before (L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16352)

```diff
-                               return `(?:${rr.split("|").map((rr=>`[${rr[0].toUpperCase()}${rr[0]}]${rr.slice(1)}`)).join("|")})`
+                               return `(?:${xx.split("|").map((xx=>`[${xx[0].toUpperCase()}${xx[0]}]${xx.slice(1)}`)).join("|")})`
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16357` → after: `L16378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16378) · [Before (L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16357)

```diff
-                               LF = `${KF}(?:\\s+(?:${KF}|\\d{1,3}))*`,
+                               aA = `${uA}(?:\\s+(?:${uA}|\\d{1,3}))*`,
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16362-L16364` → after: `L16383-L16385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16383-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16383-L16385) · [Before (L16362-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16362-L16364)

```diff
-                               CF = new RegExp(`\\b${DF}\\s+${pF}the\\s+((?:(?:${aF})\\s+){1,3}(?:[a-z]+\\s+)?(?:${lF}))\\b`, "gi"),
-                               AF = new RegExp(`\\b${DF}\\s+${pF}(?:(the|a|an)\\s+)?(${LF}(?:\\s+(?:${lF}))?)(?![\\w'\u2019-])`, "g"),
-                               fF = new RegExp(`\\b${zF("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${LF}(?:\\s+(?:${lF}))?|(?:( … [truncated]
+                               QA = new RegExp(`\\b${dA}\\s+${GA}the\\s+((?:(?:${bA})\\s+){1,3}(?:[a-z]+\\s+)?(?:${RA}))\\b`, "gi"),
+                               nA = new RegExp(`\\b${dA}\\s+${GA}(?:(the|a|an)\\s+)?(${aA}(?:\\s+(?:${RA}))?)(?![\\w'\u2019-])`, "g"),
+                               wA = new RegExp(`\\b${SA("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${aA}(?:\\s+(?:${RA}))?|(?:( … [truncated]
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16376` → after: `L16397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16397) · [Before (L16376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16376)

```diff
-                               return (null !== (Wr = null === (or = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(rr)) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : "").trim()
+                               return (null !== (Ex = null === (Hx = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(xx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : "").trim()
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16380` → after: `L16401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16401) · [Before (L16380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16380)

```diff
-                               return rr.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((rr => "" !== rr)).map((rr => rr.length > 4 && rr.endsWith("ies") ? `${rr.slice(0,-3)}y` : rr.length > 3 && /[^s]s$/.test(rr) ? rr.slice(0, -1) : rr))
+                               return xx.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((xx => "" !== xx)).map((xx => xx.length > 4 && xx.endsWith("ies") ? `${xx.slice(0,-3)}y` : xx.length > 3 && /[^s]s$/.test(xx) ? xx.slice(0, -1) : xx))
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16384-L16385` → after: `L16405-L16406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16405-L16406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16405-L16406) · [Before (L16384-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16384-L16385)

```diff
-                               const or = Wr.map((rr => rr.length > 2 && /[^aeiou]y$/.test(rr) ? `${jV(rr.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(rr) ? `${jV(rr.slice(0,-1))}(?:e?s|e)?` : `${jV(rr)}(?:e?s)?`)).join("[\\s_-]*");
-                               return (0, yV.g)(rr, new RegExp(`${or}(?![a-z\\d])`), (0, yV.j)("a-z\\d")).length > 0
+                               const Hx = Ex.map((xx => xx.length > 2 && /[^aeiou]y$/.test(xx) ? `${Nv(xx.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(xx) ? `${Nv(xx.slice(0,-1))}(?:e?s|e)?` : `${Nv(xx)}(?:e?s)?`)).join("[\\s_-]*");
+                               return (0, Wv.f)(xx, new RegExp(`${Hx}(?![a-z\\d])`), (0, Wv.n)("a-z\\d")).length > 0
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16394` → after: `L16415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16415) · [Before (L16394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16394)

```diff
-                                 Vr = new RegExp(`^(?:${lF})$`).test(xr) && or.length > 1 ? or.slice(0, -1) : or,
+                                 vx = new RegExp(`^(?:${RA})$`).test(rx) && Hx.length > 1 ? Hx.slice(0, -1) : Hx,
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16418` → after: `L16439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16439) · [Before (L16418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16418)

```diff
-                               if ((null !== (or = rr.match(/[A-Za-z][\w'-]*/g)) && void 0 !== or ? or : []).length >= 3 && ! function(rr) {
+                               if ((null !== (Hx = xx.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Hx ? Hx : []).length >= 3 && ! function(xx) {
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16420` → after: `L16441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16441) · [Before (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16420)

```diff
-                                   const or = null !== (Wr = rr.replace(cF, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Wr ? Wr : [],
+                                   const Hx = null !== (Ex = xx.replace(gA, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Ex ? Ex : [],
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16427` → after: `L16448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16448) · [Before (L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16427)

```diff
-                                   if ((!/^[A-Z]/.test(Zr[0]) || bF.test(rr.slice(0, Zr.index))) && JF(Wr)) xr(Wr, Zr.index + Zr[0].length - Wr.length, null !== (Vr = Zr[1]) && void 0 !== Vr ? Vr : null)
+                                   if ((!/^[A-Z]/.test(Bx[0]) || VA.test(xx.slice(0, Bx.index))) && JA(Ex)) rx(Ex, Bx.index + Bx[0].length - Ex.length, null !== (vx = Bx[1]) && void 0 !== vx ? vx : null)
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16434` → after: `L16455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16455) · [Before (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16434)

```diff
-                               const or = null !== (Wr = IF(rr).pop()) && void 0 !== Wr ? Wr : "";
+                               const Hx = null !== (Ex = UA(xx).pop()) && void 0 !== Ex ? Ex : "";
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16443` → after: `L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16464) · [Before (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16443)

```diff
-                                   or.push(null !== (mr = null !== (xr = Wr[1]) && void 0 !== xr ? xr : Wr[2]) && void 0 !== mr ? mr : Wr[3])
+                                   Hx.push(null !== (Kx = null !== (rx = Ex[1]) && void 0 !== rx ? rx : Ex[2]) && void 0 !== Kx ? Kx : Ex[3])
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16449` → after: `L16470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16470) · [Before (L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16449)

```diff
-                                 or.push(null !== (Vr = Zr[1]) && void 0 !== Vr ? Vr : Zr[2])
+                                 Hx.push(null !== (vx = Bx[1]) && void 0 !== vx ? vx : Bx[2])
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16481` → after: `L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R16502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/115.js#L16502) · [Before (L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/115.js#L16481)

```diff
-                               const or = null !== (Wr = IF(rr).pop()) && void 0 !== Wr ? Wr : "";
+                               const Hx = null !== (Ex = UA(xx).pop()) && void 0 !== Ex ? Ex : "";
```
