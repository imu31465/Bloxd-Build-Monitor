# Changed — Bundle Modifications Report (Part 109 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `109 / 168` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 108](part-108.md) · [Part 110 →](part-110.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/91.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/91.js` (5114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619)

#### 3092. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22142` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22538) · [Before (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22142)

```diff
-                 nf(ss[-Mf[7]] += ss[Mf[6]] * Mf[31], ss[Mf[8]] |= ss[-Mf[7]] << ss[Mf[9]], ss[Mf[9]] += (ss[-Mf[7]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
+                 AO(xx[IO[6]] += xx[IO[5]] * IO[28], xx[IO[7]] |= xx[IO[6]] << xx[-IO[8]], xx[-IO[8]] += (xx[IO[6]] & IO[29]) > IO[30] ? IO[8] : IO[31]);
```

#### 3093. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22144-L22196` → after: `L22540-L22553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22540-L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22540-L22553) · [Before (L22144-L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22144-L22196)

```diff
-                   nf(ss[Mf[10]].push(ss[Mf[8]] & Mf[11]), ss[Mf[8]] >>= Mf[3], ss[Mf[9]] -= Mf[3])
-                 } while (ss[Mf[9]] > Mf[24]);
-                 ss[-Mf[7]] = -Mf[2]
-               } return ss[-Mf[7]] > -Mf[2] && ss[Mf[10]].push((ss[Mf[8]] | ss[-Mf[7]] << ss[Mf[9]]) & Mf[11]), yf(ss[Mf[10]])
-         }(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
-       }(119) in ef && function(...ss) {
-         ss[Mf[12]] = Mf[1];
-         const Qs = require("big-integer");
-         nf(ss[Mf[14]] = class {
-           static randomPrime(ss) {
-             const fs = Qs.one.shiftLeft(ss - Mf[2]),
-               Ts = Qs.one.shiftLeft(ss).prev();
-             for (; Mf[44];) {
-               let ss = Qs.randBetween(fs, Ts);
-               if (ss.isProbablePrime(256)) return ss
-             }
- ... (37 more removed lines; see GitHub link above)
+                   AO(xx[IO[9]].push(xx[IO[7]] & IO[11]), xx[IO[7]] >>= IO[10], xx[-IO[8]] -= IO[10])
+                 } while (xx[-IO[8]] > IO[6]);
+                 xx[IO[6]] = -IO[0]
+               } return xx[IO[6]] > -IO[0] && xx[IO[9]].push((xx[IO[7]] | xx[IO[6]] << xx[-IO[8]]) & IO[11]), jO(xx[IO[9]])
+         }(cO[xx]) : hO[xx]
+       }(95) in NO && function(...xx) {
+         AO(xx[IO[12]] = IO[2], xx[IO[1]] = function(...Hx) {
+           return AO(Hx[IO[12]] = IO[24], Hx[IO[24]] = [], Hx[IO[17]] = Hx[IO[2]].length, Hx[IO[2]].sort(((xx, Hx) => xx - Hx)), xx[IO[4]](Hx[IO[24]], [], IO[2], Hx[IO[17]], Hx[IO[2]], Hx[IO[0]])), Hx[IO[24]]
+         }, xx[IO[4]] = function(...Hx) {
+           if (AO(Hx[IO[12]] = IO[19], Hx[IO[27]] = IO[49]), !(Hx[IO[25]] < IO[2])) {
+             if (Hx[IO[25]] === IO[2]) return Hx[IO[2]].push(Hx[IO[0]]);
+             for (Hx[-IO[26]] = Hx[IO[24]]; Hx[-IO[26]] < Hx[IO[17]] && !(Hx[IO[16]][Hx[-IO[26]]] > Hx[IO[25]]); Hx[-IO[26]]++) Hx[-IO[26]] > Hx[IO[24]] && Hx[IO[16]][Hx[-IO[26]]] === Hx[IO[16]][Hx[-IO[26]] - IO[0]] || AO(Hx[IO[27]] = Array.from(Hx[IO[0]]), Hx[IO[27]].push(Hx[IO[1 … [truncated]
+           }
+         }, console.log(xx[IO[1]]))
```

#### 3094. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22198` → after: `L22555-L22586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22555-L22586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22555-L22586) · [Before (L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22198)

```diff
-         if (Mf[44]) {
+         if (function(xx) {
+             return typeof hO[xx] === IO[13] ? hO[xx] = function(xx) {
+               var Hx, Ox, rx, Kx, hx, cx, Jx;
+               for (AO(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = IO[2], hx = IO[2], cx = -IO[0]), Jx = IO[2]; Jx < Ox; Jx++) {
+                 var tx = 'huMo=5H*.3%P^Z1E~p$9Yvn8JdxW][6O`(;!sfC?0lje)y"_w{T>:zg|42#iF@c/<U,r+&QR}kIBmNXGKV7tDLAbaqS'.indexOf(Hx[Jx]);
+                 if (tx !== -IO[0])
+                   if (cx < IO[2]) cx = tx;
+                   else {
+                     AO(cx += tx * IO[28], Kx |= cx << hx, hx += (cx & IO[29]) > IO[30] ? IO[8] : IO[31]);
+                     do {
+                       AO(rx.push(Kx & IO[11]), Kx >>= IO[10], hx -= IO[10])
+                     } while (hx > IO[6]);
+                     cx = -IO[0]
+                   }
+               }
+               return cx > -IO[0] && rx.push((Kx | cx << hx) & IO[11]), jO(rx)
+ ... (16 more added lines; see GitHub link above)
```

#### 3095. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22200-L22202` → after: `L22588-L22590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22588-L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22588-L22590) · [Before (L22200-L22202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22200-L22202)

```diff
-             for (nf(ss[Mf[12]] = Mf[2], ss[Mf[36]] = 'HlIEhiJVsQw+ZuUeYL>;8pSqP4ktGT~]b@fzro<RK!X9CAO=.&"},?WMBa#(DnFjc%g^dx_$m:`7v0|2/51y)6{3*N[', ss[Mf[0]] = "" + (ss[Mf[1]] || ""), ss[Mf[13]] = ss[Mf[0]].length, ss[Mf[10]] = [], ss[Mf[8]] = Mf[1], ss[Mf[46]] = Mf[1], ss[Mf[30] … [truncated]
-               if (ss[Mf[47]] = ss[Mf[36]].indexOf(ss[Mf[0]][ss[Mf[28]]]), ss[Mf[47]] !== -Mf[2])
-                 if (ss[Mf[30]] < Mf[1]) ss[Mf[30]] = ss[Mf[47]];
+             for (AO(xx[IO[12]] = IO[0], xx[IO[0]] = 'uqODQekCLlJiEpcrBZMRo=$y[0"j*z%S`,~PvhtdIN#3>?Tw!FgVX.{a@s<AK1m;4&}86(52_/x):+]^9|7GUHfnYWb', xx[IO[1]] = "" + (xx[IO[2]] || ""), xx[IO[4]] = xx[IO[1]].length, xx[-IO[38]] = [], xx[IO[7]] = IO[2], xx[IO[19]] = IO[2], xx[IO[37]] … [truncated]
+               if (xx[-IO[36]] = xx[IO[0]].indexOf(xx[IO[1]][xx[IO[35]]]), xx[-IO[36]] !== -IO[0])
+                 if (xx[IO[37]] < IO[2]) xx[IO[37]] = xx[-IO[36]];
```

#### 3096. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22204` → after: `L22592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22592) · [Before (L22204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22204)

```diff
-                   nf(ss[Mf[30]] += ss[Mf[47]] * Mf[31], ss[Mf[8]] |= ss[Mf[30]] << ss[Mf[46]], ss[Mf[46]] += (ss[Mf[30]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
+                   AO(xx[IO[37]] += xx[-IO[36]] * IO[28], xx[IO[7]] |= xx[IO[37]] << xx[IO[19]], xx[IO[19]] += (xx[IO[37]] & IO[29]) > IO[30] ? IO[8] : IO[31]);
```

#### 3097. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22206-L22209` → after: `L22594-L22597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22594-L22597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22594-L22597) · [Before (L22206-L22209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22206-L22209)

```diff
-                     nf(ss[Mf[10]].push(ss[Mf[8]] & Mf[11]), ss[Mf[8]] >>= Mf[3], ss[Mf[46]] -= Mf[3])
-                   } while (ss[Mf[46]] > Mf[24]);
-                   ss[Mf[30]] = -Mf[2]
-                 } return ss[Mf[30]] > -Mf[2] && ss[Mf[10]].push((ss[Mf[8]] | ss[Mf[30]] << ss[Mf[46]]) & Mf[11]), yf(ss[Mf[10]])
+                     AO(xx[-IO[38]].push(xx[IO[7]] & IO[11]), xx[IO[7]] >>= IO[10], xx[IO[19]] -= IO[10])
+                   } while (xx[IO[19]] > IO[6]);
+                   xx[IO[37]] = -IO[0]
+                 } return xx[IO[37]] > -IO[0] && xx[-IO[38]].push((xx[IO[7]] | xx[IO[37]] << xx[IO[19]]) & IO[11]), jO(xx[-IO[38]])
```

#### 3098. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22213` → after: `L22601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22601) · [Before (L22213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22213)

```diff
-             return Qs[Mf[12]] = Mf[2], typeof lf[Qs[Mf[1]]] === Mf[16] ? lf[Qs[Mf[1]]] = ss(Ff[Qs[Mf[1]]]) : lf[Qs[Mf[1]]]
+             return Hx[IO[12]] = IO[0], typeof hO[Hx[IO[2]]] === IO[13] ? hO[Hx[IO[2]]] = xx(cO[Hx[IO[2]]]) : hO[Hx[IO[2]]]
```

#### 3099. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22215-L22240` → after: `L22603-L22611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22603-L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22603-L22611) · [Before (L22215-L22240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22215-L22240)

```diff
- 
-           function fs(...ss) {
-             nf(ss[Mf[12]] = Mf[1], ss[Mf[54]] = function(...ss) {
-               if (nf(ss[Mf[12]] = Mf[2], ss[-Mf[48]] = ss[Mf[1]].length), ss[-Mf[48]] < Mf[0]) return Mf[1];
-               if (nf(ss[Mf[0]] = Math.max(...ss[Mf[1]]), ss[Mf[49]] = Math.min(...ss[Mf[1]])), ss[Mf[0]] === ss[Mf[49]]) return Mf[1];
-               for (nf(ss[-Mf[51]] = Array(ss[-Mf[48]] - Mf[2]).fill(Number.MAX_SAFE_INTEGER), ss[Mf[52]] = Array(ss[-Mf[48]] - Mf[2]).fill(Number.MIN_SAFE_INTEGER), ss[Mf[22]] = Math.ceil((ss[Mf[0]] - ss[Mf[49]]) / (ss[-Mf[48]] - Mf[2])), ss[-Mf[50]] = Mf[1]), ss[Mf[3]] = Mf[1];  … [truncated]
-               for (nf(ss[Mf[47]] = Number.MIN_SAFE_INTEGER, ss[-Mf[3]] = ss[Mf[49]]), ss[Mf[53]] = Mf[1]; ss[Mf[53]] < ss[-Mf[48]] - Mf[2]; ss[Mf[53]]++) ss[-Mf[51]][ss[Mf[53]]] === Number.MAX_SAFE_INTEGER && ss[Mf[52]][ss[Mf[53]]] === Number.MIN_SAFE_INTEGER || nf(ss[Mf[47]] = M … [truncated]
-               return ss[Mf[47]] = Math.max(ss[Mf[47]], ss[Mf[0]] - ss[-Mf[3]]), ss[Mf[47]]
-             }, console.log(ss[Mf[54]]))
-           }
-           Qs(Mf[74]) in ef && fs();
-           let Ts = Mf[43];
-           nf(setInterval(((...ss) => {
-             if (ss[Mf[12]] = Mf[1], Qs(122) + Mf[14] in ef && function(...ss) {
-                 nf(ss[Mf[12]] = Mf[1], ss[Mf[14]] = function(...ss) {
-                   for (nf(ss[Mf[12]] = Mf[2], ss[Mf[2]] = Mf[1], ss[Mf[20]] = {}, ss[Mf[4]] = Mf[1], ss[-Mf[55]] = Mf[1], ss[Mf[8]] = Mf[1], ss[Mf[22]] = ss[Mf[1]].length), ss[Mf[30]] = Mf[1]; ss[Mf[30]] < ss[Mf[22]]; ss[Mf[30]]++) {
- ... (10 more removed lines; see GitHub link above)
+           let Ox = IO[39];
+           AO(setInterval((() => {
+             if (!Ox && (0, Px[IO[44]])()) {
+               function xx(xx) {
+                 var Hx, Ox, rx, Kx, hx, cx, Jx;
+                 for (AO(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = IO[2], hx = IO[2], cx = -IO[0]), Jx = IO[2]; Jx < Ox; Jx++) {
+                   var tx = '>r4eY$M|zCD"Wy#PJ_jF!iE^funBmH<IUQ:~TS,K`cp3Lslh]).[Avk&G}w*?{b2d@V5(q%tX1oR98+g7ax=O6N/0Z;'.indexOf(Hx[Jx]);
+                   if (tx !== -IO[0])
+                     if (cx < IO[2]) cx = tx;
```

#### 3100. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22242` → after: `L22613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22613) · [Before (L22242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22242)

```diff
-                       nf(ss[Mf[30]] += ss[Mf[47]] * Mf[31], ss[Mf[8]] |= ss[Mf[30]] << ss[Mf[55]], ss[Mf[55]] += (ss[Mf[30]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
+                       AO(cx += tx * IO[28], Kx |= cx << hx, hx += (cx & IO[29]) > IO[30] ? IO[8] : IO[31]);
```

#### 3101. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22244-L22247` → after: `L22615-L22620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22615-L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22615-L22620) · [Before (L22244-L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22244-L22247)

```diff
-                         nf(ss[Mf[10]].push(ss[Mf[8]] & Mf[11]), ss[Mf[8]] >>= Mf[3], ss[Mf[55]] -= Mf[3])
-                       } while (ss[Mf[55]] > Mf[24]);
-                       ss[Mf[30]] = -Mf[2]
-                     } return ss[Mf[30]] > -Mf[2] && ss[Mf[10]].push((ss[Mf[8]] | ss[Mf[30]] << ss[Mf[55]]) & Mf[11]), yf(ss[Mf[10]])
+                         AO(rx.push(Kx & IO[11]), Kx >>= IO[10], hx -= IO[10])
+                       } while (hx > IO[6]);
+                       cx = -IO[0]
+                     }
+                 }
+                 return cx > -IO[0] && rx.push((Kx | cx << hx) & IO[11]), jO(rx)
```

#### 3102. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22251` → after: `L22624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22624) · [Before (L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22251)

```diff
-                 return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = fs(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
+                 return Hx[IO[12]] = IO[0], typeof hO[Hx[IO[2]]] === IO[13] ? hO[Hx[IO[2]]] = xx(cO[Hx[IO[2]]]) : hO[Hx[IO[2]]]
```

#### 3103. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22255-L22259` → after: `L22628-L22632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22628-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22628-L22632) · [Before (L22255-L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22255-L22259)

```diff
-                 function Qs() {}
-                 ss[Mf[12]] = Mf[1], nf(ss[-Mf[61]] = function(...ss) {
-                   for (nf(ss[Mf[12]] = Mf[0], ss[Mf[0]] = Mf[1], ss[Mf[20]] = Mf[1], ss[Mf[10]] = new Qs(Mf[1]), ss[Mf[52]] = ss[Mf[10]], ss[Mf[57]] = ss[Mf[1]], ss[Mf[58]] = ss[Mf[2]]); ss[Mf[57]] !== Mf[59] || ss[Mf[58]] !== Mf[59];) nf(ss[Mf[20]] = (ss[Mf[57]] ? ss[Mf[57]].val … [truncated]
-                   return ss[Mf[0]] && (ss[Mf[52]].next = new Qs(ss[Mf[0]])), ss[Mf[10]].next
-                 }, console.log(ss[-Mf[61]]))
+                 AO(xx[IO[12]] = IO[2], xx[IO[1]] = function(...Hx) {
+                   return AO(Hx[IO[12]] = IO[17], Hx[IO[40]] = {}), Hx[IO[24]].length !== Hx[IO[2]].length + Hx[IO[0]].length ? IO[39] : xx[IO[41]](Hx[IO[2]], Hx[IO[0]], Hx[IO[24]], IO[2], IO[2], IO[2], Hx[IO[40]])
+                 }, xx[IO[41]] = function(...Hx) {
+                   return AO(Hx[IO[12]] = IO[6], Hx[IO[43]] = IO[39]), Hx[IO[25]] >= Hx[IO[24]].length ? IO[42] : Hx[IO[19]]["" + Hx[IO[17]] + Hx[IO[16]] + Hx[IO[25]]] !== IO[14] ? Hx[IO[19]]["" + Hx[IO[17]] + Hx[IO[16]] + Hx[IO[25]]] : (Hx[IO[24]][Hx[IO[25]]] === Hx[IO[2]][Hx[IO[ … [truncated]
+                 }, console.log(xx[IO[1]]))
```

#### 3104. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22261` → after: `L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22634) · [Before (L22261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22261)

```diff
-               Ds(Mf[19]) + "M" in ef && Ks();
+               Hx(IO[99]) in NO && rx();
```

#### 3105. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22263-L22272` → after: `L22636-L22645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22636-L22645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22636-L22645) · [Before (L22263-L22272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22263-L22272)

```diff
-                 22: Ds(Mf[86]),
-                 [Ds(125)]: "7a",
-                 [Ds(126)]: Ds(Mf[62]),
-                 [Ds(Mf[63]) + Ds(129)]: Ds(130) + "e8",
-                 [Ds(131)]: Ds(132) + Ds(133) + "qg",
-                 [Ds(134) + Ds(135)]: Ds(Mf[76]) + Ds(Mf[9]),
-                 [Ds(Mf[45]) + Ds(139) + "n"]: Ds(140) + Ds(Mf[39]),
-                 [Ds(142) + Ds(143)]: Ds(144) + Ds(145),
-                 [Ds(146)]: Ds(Mf[82]) + Ds(148),
-                 [Ds(149) + Mf[46]]: Ds(Mf[58]) + Ds(Mf[80])
+                 22: Hx(98),
+                 [Hx(99)]: "7a",
+                 [Hx(100)]: Hx(101),
+                 [Hx(102) + Hx(103)]: Hx(104) + "e8",
+                 [Hx(105)]: Hx(IO[5]) + Hx(107) + "qg",
+                 [Hx(108) + Hx(109)]: Hx(110) + Hx(111),
+                 [Hx(IO[108]) + Hx(113) + IO[87]]: Hx(114) + Hx(115),
+                 [Hx(116) + Hx(117)]: Hx(118) + Hx(IO[79]),
+                 [Hx(120)]: Hx(IO[68]) + Hx(122),
+                 [Hx(IO[63]) + IO[44]]: Hx(124) + Hx(125)
```

#### 3106. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22274` → after: `L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22647) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22274)

```diff
-               nf(Ts = Mf[44], (0, ws[Ds(152)])(Gs.Hi, ls))
+               AO(Ox = IO[42], (0, Kx[Hx(126)])(zx.xi, hx))
```

#### 3107. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22276-L22310` → after: `L22649-L22659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22649-L22659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22649-L22659) · [Before (L22276-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22276-L22310)

```diff
-           }), 6805), (0, ws[Qs(153) + Qs(154)])(((...ss) => {
-             ss[Mf[12]] = Mf[1],
-               function(...ss) {
-                 return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = function(...ss) {
-                   for (nf(ss[Mf[12]] = Mf[2], ss[Mf[14]] = '`WAtXcnqLF}T1{Qlj#:*xm$+Ds;e/bJ3dh<Hwf!@2[MU"B|o5&gS,4zpyZ~%_]OYVN079IkEPrvR8CuG>(^.=a)K?i6', ss[Mf[20]] = "" + (ss[Mf[1]] || ""), ss[Mf[4]] = ss[Mf[20]].length, ss[Mf[10]] = [], ss[-Mf[64]] = Mf[1], ss[-Mf[65]] = Mf[1], … [truncated]
-                     if (ss[Mf[47]] = ss[Mf[14]].indexOf(ss[Mf[20]][ss[Mf[3]]]), ss[Mf[47]] !== -Mf[2])
-                       if (ss[Mf[24]] < Mf[1]) ss[Mf[24]] = ss[Mf[47]];
-                       else {
-                         nf(ss[Mf[24]] += ss[Mf[47]] * Mf[31], ss[-Mf[64]] |= ss[Mf[24]] << ss[-Mf[65]], ss[-Mf[65]] += (ss[Mf[24]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
-                         do {
-                           nf(ss[Mf[10]].push(ss[-Mf[64]] & Mf[11]), ss[-Mf[64]] >>= Mf[3], ss[-Mf[65]] -= Mf[3])
-                         } while (ss[-Mf[65]] > Mf[24]);
-                         ss[Mf[24]] = -Mf[2]
-                       } return ss[Mf[24]] > -Mf[2] && ss[Mf[10]].push((ss[-Mf[64]] | ss[Mf[24]] << ss[-Mf[65]]) & Mf[11]), yf(ss[Mf[10]])
-                 }(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
-               }(Mf[37]) + "W" in ef && function(...ss) {
- ... (19 more removed lines; see GitHub link above)
+           }), 8519), (0, Kx[Hx(IO[45]) + Hx(IO[46])])(((...xx) => {
+             xx[IO[12]] = IO[2], Hx(129) + "k" in NO && function(...xx) {
+               AO(xx[IO[12]] = IO[2], xx[IO[34]] = function(...Hx) {
+                 return AO(Hx[IO[12]] = IO[24], Hx[-IO[47]] = [], Hx[-IO[48]] = Hx[IO[2]].length, Hx[IO[2]].sort(((xx, Hx) => xx - Hx)), xx[IO[0]](Hx[-IO[47]], [], IO[2], Hx[-IO[48]], Hx[IO[2]], Hx[IO[0]])), Hx[-IO[47]]
+               }, xx[IO[0]] = function(...Hx) {
+                 if (AO(Hx[IO[12]] = IO[19], Hx[IO[19]] = IO[49]), !(Hx[IO[25]] < IO[2])) {
+                   if (Hx[IO[25]] === IO[2]) return Hx[IO[2]].push(Hx[IO[0]]);
+                   for (Hx[IO[1]] = Hx[IO[24]]; Hx[IO[1]] < Hx[IO[17]] && !(Hx[IO[16]][Hx[IO[1]]] > Hx[IO[25]]); Hx[IO[1]]++) Hx[IO[1]] > Hx[IO[24]] && Hx[IO[16]][Hx[IO[1]]] === Hx[IO[16]][Hx[IO[1]] - IO[0]] || AO(Hx[IO[19]] = Array.from(Hx[IO[0]]), Hx[IO[19]].push(Hx[IO[16]][Hx[I … [truncated]
+                 }
+               }, console.log(xx[IO[34]]))
+             }(), Ox = IO[39]
```

#### 3108. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22314-L22333` → after: `L22663-L22669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22663-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22663-L22669) · [Before (L22314-L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22314-L22333)

```diff
-         if ([][Mf[12]] = Mf[1], function(...ss) {
-             return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = function(...ss) {
-               for (nf(ss[Mf[12]] = Mf[2], ss[Mf[14]] = 'M(UQEOseg8ly$tz.RxNH)Jj&6qIm521|/o0DT=nC9fY*V:#L3w{B4`SXvcA}%@d~7_irpFK^a?!Gb<Wu+Z,"h[>kP];', ss[Mf[0]] = "" + (ss[Mf[1]] || ""), ss[-Mf[71]] = ss[Mf[0]].length, ss[Mf[66]] = [], ss[Mf[8]] = Mf[1], ss[-Mf[72]] = Mf[1], ss[Mf … [truncated]
-                 if (ss[Mf[47]] = ss[Mf[14]].indexOf(ss[Mf[0]][ss[Mf[3]]]), ss[Mf[47]] !== -Mf[2])
-                   if (ss[Mf[30]] < Mf[1]) ss[Mf[30]] = ss[Mf[47]];
-                   else {
-                     nf(ss[Mf[30]] += ss[Mf[47]] * Mf[31], ss[Mf[8]] |= ss[Mf[30]] << ss[-Mf[72]], ss[-Mf[72]] += (ss[Mf[30]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
-                     do {
-                       nf(ss[Mf[66]].push(ss[Mf[8]] & Mf[11]), ss[Mf[8]] >>= Mf[3], ss[-Mf[72]] -= Mf[3])
-                     } while (ss[-Mf[72]] > Mf[24]);
-                     ss[Mf[30]] = -Mf[2]
-                   } return ss[Mf[30]] > -Mf[2] && ss[Mf[66]].push((ss[Mf[8]] | ss[Mf[30]] << ss[-Mf[72]]) & Mf[11]), yf(ss[Mf[66]])
-             }(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
-           }(156) in ef && function(...ss) {
-             ss[Mf[12]] = Mf[1]
-           }(), Mf[44]) {
- ... (4 more removed lines; see GitHub link above)
+         function xx(...xx) {
+           return xx[IO[12]] = IO[0], typeof hO[xx[IO[2]]] === IO[13] ? hO[xx[IO[2]]] = function(xx) {
+             var Hx, Ox, rx, Kx, hx, cx, Jx;
+             for (AO(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = IO[2], hx = IO[2], cx = -IO[0]), Jx = IO[2]; Jx < Ox; Jx++) {
+               var tx = 'b(nscgOthyzr=DWo7[J/M^ULC6X@]ViY?Z8|~;4}p%0*B",Hx#e2Qd1N$IaA_uKvSP.!<Rj)k3:{&EqGTw>f`5lm9F+'.indexOf(Hx[Jx]);
+               if (tx !== -IO[0])
+                 if (cx < IO[2]) cx = tx;
```

#### 3109. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22335` → after: `L22671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22671) · [Before (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22335)

```diff
-                   nf(ss[Mf[24]] += ss[Mf[76]] * Mf[31], ss[Mf[74]] |= ss[Mf[24]] << ss[-Mf[77]], ss[-Mf[77]] += (ss[Mf[24]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
+                   AO(cx += tx * IO[28], Kx |= cx << hx, hx += (cx & IO[29]) > IO[30] ? IO[8] : IO[31]);
```

#### 3110. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22337-L22341` → after: `L22673-L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22673-L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22673-L22686) · [Before (L22337-L22341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22337-L22341)

```diff
-                     nf(ss[Mf[66]].push(ss[Mf[74]] & Mf[11]), ss[Mf[74]] >>= Mf[3], ss[-Mf[77]] -= Mf[3])
-                   } while (ss[-Mf[77]] > Mf[24]);
-                   ss[Mf[24]] = -Mf[2]
-                 } return ss[Mf[24]] > -Mf[2] && ss[Mf[66]].push((ss[Mf[74]] | ss[Mf[24]] << ss[-Mf[77]]) & Mf[11]), yf(ss[Mf[66]])
-           }
+                     AO(rx.push(Kx & IO[11]), Kx >>= IO[10], hx -= IO[10])
+                   } while (hx > IO[6]);
+                   cx = -IO[0]
+                 }
+             }
+             return cx > -IO[0] && rx.push((Kx | cx << hx) & IO[11]), jO(rx)
+           }(cO[xx[IO[2]]]) : hO[xx[IO[2]]]
+         }
+         if (xx(130) in NO && function() {
+             ! function(...Hx) {
+               function Ox(...xx) {
+                 for (AO(xx[IO[12]] = IO[0], xx[IO[34]] = [], xx[IO[24]] = IO[2], xx[-IO[50]] = xx[IO[2]].length, xx[IO[51]] = IO[14], xx[IO[25]] = IO[14]); xx[IO[24]] < xx[-IO[50]];) AO(xx[IO[51]] = xx[IO[2]].charCodeAt(xx[IO[24]]++), xx[IO[51]] >= IO[56] && xx[IO[51]] <= IO[93]  … [truncated]
+                 return xx[IO[34]]
+               }
```

#### 3111. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22343-L22345` → after: `L22688-L22691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22688-L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22688-L22691) · [Before (L22343-L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22343-L22345)

```diff
-           function Qs(...Qs) {
-             return Qs[Mf[12]] = Mf[2], typeof lf[Qs[Mf[1]]] === Mf[16] ? lf[Qs[Mf[1]]] = ss(Ff[Qs[Mf[1]]]) : lf[Qs[Mf[1]]]
-           }
+               function rx(...xx) {
+                 for (AO(xx[IO[12]] = IO[0], xx[IO[34]] = xx[IO[2]].length, xx[IO[1]] = -IO[0], xx[IO[53]] = IO[14], xx[IO[15]] = ""); ++xx[IO[1]] < xx[IO[34]];) xx[IO[53]] = xx[IO[2]][xx[IO[1]]], xx[IO[53]] > IO[97] && AO(xx[IO[53]] -= IO[54], xx[IO[15]] += Hx[IO[0]](xx[IO[53]] > … [truncated]
+                 return xx[IO[15]]
+               }
```

#### 3112. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22374-L22383` → after: `L22694-L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22694-L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22694-L22843) · [Before (L22374-L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22374-L22383)

```diff
-                 for (nf(ss[Mf[12]] = Mf[2], ss[Mf[80]] = 'A>tMNOEPBmFhqY;4TlD,y{%#u]W_.~0Ua*)1L"H}Xg/JjK:[n$z6f@v=CR85QZGsVe<w3^r|9(dSpIbx+2ck?i&`o7!', ss[Mf[0]] = "" + (ss[Mf[1]] || ""), ss[Mf[4]] = ss[Mf[0]].length, ss[Mf[66]] = [], ss[Mf[8]] = Mf[1], ss[Mf[46]] = Mf[1], ss[Mf[ … [truncated]
-                   if (ss[Mf[47]] = ss[Mf[80]].indexOf(ss[Mf[0]][ss[Mf[3]]]), ss[Mf[47]] !== -Mf[2])
-                     if (ss[Mf[24]] < Mf[1]) ss[Mf[24]] = ss[Mf[47]];
-                     else {
-                       nf(ss[Mf[24]] += ss[Mf[47]] * Mf[31], ss[Mf[8]] |= ss[Mf[24]] << ss[Mf[46]], ss[Mf[46]] += (ss[Mf[24]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
-                       do {
-                         nf(ss[Mf[66]].push(ss[Mf[8]] & Mf[11]), ss[Mf[8]] >>= Mf[3], ss[Mf[46]] -= Mf[3])
-                       } while (ss[Mf[46]] > Mf[24]);
-                       ss[Mf[24]] = -Mf[2]
-                     } return ss[Mf[24]] > -Mf[2] && ss[Mf[66]].push((ss[Mf[8]] | ss[Mf[24]] << ss[Mf[46]]) & Mf[11]), yf(ss[Mf[66]])
+                 if (xx[IO[12]] = IO[0], xx[IO[2]] >= IO[56] && xx[IO[2]] <= IO[98]) {
+                   function Hx(...xx) {
+                     for (AO(xx[IO[12]] = IO[0], xx[IO[34]] = '|AcgBa$0_siU^oSz]Wj~TuVrq8C9k}6v"n{*lyGROK`31d[2DYE4FH5)QL;ZI=x&!,tp/bfP?w<#:+JM%(>.N7@hXme', xx[IO[24]] = "" + (xx[IO[2]] || ""), xx[IO[41]] = xx[IO[24]].length, xx[-IO[60]] = [], xx[IO[59]] = IO[2], xx[IO[44]] = IO[2 … [truncated]
+                       if (xx[IO[58]] = xx[IO[34]].indexOf(xx[IO[24]][xx[IO[35]]]), xx[IO[58]] !== -IO[0])
+                         if (xx[IO[6]] < IO[2]) xx[IO[6]] = xx[IO[58]];
+                         else {
+                           AO(xx[IO[6]] += xx[IO[58]] * IO[28], xx[IO[59]] |= xx[IO[6]] << xx[IO[44]], xx[IO[44]] += (xx[IO[6]] & IO[29]) > IO[30] ? IO[8] : IO[31]);
+                           do {
+                             AO(xx[-IO[60]].push(xx[IO[59]] & IO[11]), xx[IO[59]] >>= IO[10], xx[IO[44]] -= IO[10])
+                           } while (xx[IO[44]] > IO[6]);
+                           xx[IO[6]] = -IO[0]
+                         } return xx[IO[6]] > -IO[0] && xx[-IO[60]].push((xx[IO[59]] | xx[IO[6]] << xx[IO[44]]) & IO[11]), jO(xx[-IO[60]])
+                   }
+ 
+                   function Ox(...xx) {
+                     return xx[IO[12]] = IO[0], typeof hO[xx[IO[2]]] === IO[13] ? hO[xx[IO[2]]] = Hx(cO[xx[IO[2]]]) : hO[xx[IO[2]]]
+ ... (134 more added lines; see GitHub link above)
```

#### 3113. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22387` → after: `L22847-L22849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22847-L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22847-L22849) · [Before (L22387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22387)

```diff
-                 return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = fs(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
+                 for (AO(xx[IO[12]] = IO[0], Hx[IO[64]] = Ox(xx[IO[2]]), Hx[-IO[64]] = Hx[IO[64]].length, Hx[-IO[65]] = IO[2], xx[IO[82]] = [], xx[IO[24]] = IO[14]);
+                   (xx[IO[24]] = Sx()) !== IO[39];) xx[IO[82]].push(xx[IO[24]]);
+                 return rx(xx[IO[82]])
```

#### 3114. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22390-L22407` → after: `L22867-L22871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22867-L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22867-L22871) · [Before (L22390-L22407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22390-L22407)

```diff
-               function Ks() {
-                 var ss;
-                 nf(ss = function(...Qs) {
-                   if (nf(Qs[Mf[12]] = Mf[22], Qs[-Mf[81]] = Mf[59]), !(Qs[Mf[52]] < Mf[1])) {
-                     if (Qs[Mf[52]] === Mf[1]) return Qs[Mf[1]].push(Qs[Mf[2]]);
-                     for (Qs[Mf[24]] = Qs[Mf[0]]; Qs[Mf[24]] < Qs[Mf[4]] && !(Qs[Mf[10]][Qs[Mf[24]]] > Qs[Mf[52]]); Qs[Mf[24]]++) Qs[Mf[24]] > Qs[Mf[0]] && Qs[Mf[10]][Qs[Mf[24]]] === Qs[Mf[10]][Qs[Mf[24]] - Mf[2]] || nf(Qs[-Mf[81]] = Array.from(Qs[Mf[2]]), Qs[-Mf[81]].push(Qs[Mf[1 … [truncated]
-                   }
-                 }, console.log((function(...Qs) {
-                   return nf(Qs[Mf[12]] = Mf[0], Qs[Mf[0]] = [], Qs[Mf[4]] = Qs[Mf[1]].length, Qs[Mf[1]].sort(((ss, Qs) => ss - Qs)), ss(Qs[Mf[0]], [], Mf[1], Qs[Mf[4]], Qs[Mf[1]], Qs[Mf[2]])), Qs[Mf[0]]
-                 })))
-               }
-               Ds(159) in ef && Ks();
-               let ls = {
-                 [Ds(160) + Ds(161)]: Ds(162) + "ll"
-               };
-               nf(Ts = Mf[44], (0, ws[Ds(163)])(Gs.Li, ls))
- ... (2 more removed lines; see GitHub link above)
+           function Ox(...xx) {
+             return xx[IO[12]] = IO[0], typeof hO[xx[IO[2]]] === IO[13] ? hO[xx[IO[2]]] = Hx(cO[xx[IO[2]]]) : hO[xx[IO[2]]]
+           }
+ 
+           function rx(...xx) {
```

#### 3115. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22409-L22412` → after: `L22873-L22876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22873-L22876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22873-L22876) · [Before (L22409-L22412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22409-L22412)

```diff
-               return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = function(...ss) {
-                 for (nf(ss[Mf[12]] = Mf[2], ss[Mf[14]] = 'q7%4#(zy?x!`/Q,mY<f2bSg)3.nO[UZDTFuPJ|j&eG=Av^B_R6MosEId];1iV~"Wat}NXk*p:c98+CrH5{>wKLh0$l@', ss[Mf[0]] = "" + (ss[Mf[1]] || ""), ss[-Mf[83]] = ss[Mf[0]].length, ss[Mf[10]] = [], ss[Mf[52]] = Mf[1], ss[Mf[82]] = Mf[1], ss[ … [truncated]
-                   if (ss[-Mf[84]] = ss[Mf[14]].indexOf(ss[Mf[0]][ss[Mf[3]]]), ss[-Mf[84]] !== -Mf[2])
-                     if (ss[Mf[85]] < Mf[1]) ss[Mf[85]] = ss[-Mf[84]];
+               return xx[IO[12]] = IO[0], typeof hO[xx[IO[2]]] === IO[13] ? hO[xx[IO[2]]] = function(...xx) {
+                 for (AO(xx[IO[12]] = IO[0], xx[-IO[88]] = 'ETFLCMju8G@407AWvms6P^=3#~lcSeQ{n,%([wr.I&!pbg_<O9D5qx}$a:?Rh/"z2*`1X>k+;yUi])JZH|odKVftNYB', xx[IO[24]] = "" + (xx[IO[2]] || ""), xx[IO[4]] = xx[IO[24]].length, xx[IO[15]] = [], xx[IO[7]] = IO[2], xx[IO[44]] = IO[2], xx[ … [truncated]
+                   if (xx[-IO[89]] = xx[-IO[88]].indexOf(xx[IO[24]][xx[IO[35]]]), xx[-IO[89]] !== -IO[0])
+                     if (xx[IO[70]] < IO[2]) xx[IO[70]] = xx[-IO[89]];
```

#### 3116. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22414` → after: `L22878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22878) · [Before (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22414)

```diff
-                       nf(ss[Mf[85]] += ss[-Mf[84]] * Mf[31], ss[Mf[52]] |= ss[Mf[85]] << ss[Mf[82]], ss[Mf[82]] += (ss[Mf[85]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
+                       AO(xx[IO[70]] += xx[-IO[89]] * IO[28], xx[IO[7]] |= xx[IO[70]] << xx[IO[44]], xx[IO[44]] += (xx[IO[70]] & IO[29]) > IO[30] ? IO[8] : IO[31]);
```

#### 3117. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22416-L22420` → after: `L22880-L22884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22880-L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22880-L22884) · [Before (L22416-L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22416-L22420)

```diff
-                         nf(ss[Mf[10]].push(ss[Mf[52]] & Mf[11]), ss[Mf[52]] >>= Mf[3], ss[Mf[82]] -= Mf[3])
-                       } while (ss[Mf[82]] > Mf[24]);
-                       ss[Mf[85]] = -Mf[2]
-                     } return ss[Mf[85]] > -Mf[2] && ss[Mf[10]].push((ss[Mf[52]] | ss[Mf[85]] << ss[Mf[82]]) & Mf[11]), yf(ss[Mf[10]])
-               }(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
+                         AO(xx[IO[15]].push(xx[IO[7]] & IO[11]), xx[IO[7]] >>= IO[10], xx[IO[44]] -= IO[10])
+                       } while (xx[IO[44]] > IO[6]);
+                       xx[IO[70]] = -IO[0]
+                     } return xx[IO[70]] > -IO[0] && xx[IO[15]].push((xx[IO[7]] | xx[IO[70]] << xx[IO[44]]) & IO[11]), jO(xx[IO[15]])
+               }(cO[xx[IO[2]]]) : hO[xx[IO[2]]]
```

#### 3118. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22422-L22428` → after: `L22886-L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22886-L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22886-L22897) · [Before (L22422-L22428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22422-L22428)

```diff
-             ss[Mf[12]] = Mf[1], Qs(166) + "O" in ef && (module.exports = async (ss = () => {
-               throw new Error(Qs(Mf[84]))
-             }) => {
-               function fs(...ss) {
-                 for (nf(ss[Mf[12]] = Mf[2], ss[Mf[14]] = 't{D1n:`G9WUuQTk!5*.3xRamM=}#J6|CvzH+h)V(/clp<8B[i$Y02s?gS4o~N;"wFOZPKr&jA,fqb%]y@>eEd^7_ILX', ss[Mf[20]] = "" + (ss[Mf[1]] || ""), ss[Mf[13]] = ss[Mf[20]].length, ss[-Mf[88]] = [], ss[Mf[8]] = Mf[1], ss[Mf[22]] = Mf[1], ss … [truncated]
-                   if (ss[-Mf[87]] = ss[Mf[14]].indexOf(ss[Mf[20]][ss[Mf[28]]]), ss[-Mf[87]] !== -Mf[2])
-                     if (ss[Mf[86]] < Mf[1]) ss[Mf[86]] = ss[-Mf[87]];
+             xx[IO[12]] = IO[2], AO(xx[IO[34]] = Hx(148) + Hx(149) + Hx(150), xx[-IO[50]] = Hx(151) + Hx(152) + Hx(IO[114]) + Hx(154) + Hx(155) + Hx(156) + "?", xx[IO[4]] = Hx(157) + Hx(IO[9]) + Hx(159) + Hx(160) + Hx(161), xx[IO[34]].match(xx[-IO[50]] + xx[IO[4]]))
+           }
+           Ox(IO[106]) + IO[87] in NO && rx();
+           let hx = IO[39];
+           AO(setInterval((() => {
+             if (!hx && (0, Px[IO[44]])()) {
+               function xx(xx) {
+                 var Hx, Ox, rx, Kx, hx, cx, Jx;
+                 for (AO(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = IO[2], hx = IO[2], cx = -IO[0]), Jx = IO[2]; Jx < Ox; Jx++) {
+                   var tx = 'xPSkYrHbtZDCVoO]E9_Tg7M:Wn=GeiB#$>AF*d)3,8w.^1/J!vm`sfu65|~h;zl+K<@yQq0La2NjX%}R&["c(4pI?{U'.indexOf(Hx[Jx]);
+                   if (tx !== -IO[0])
+                     if (cx < IO[2]) cx = tx;
```

#### 3119. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22430` → after: `L22899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22899) · [Before (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22430)

```diff
-                       nf(ss[Mf[86]] += ss[-Mf[87]] * Mf[31], ss[Mf[8]] |= ss[Mf[86]] << ss[Mf[22]], ss[Mf[22]] += (ss[Mf[86]] & Mf[33]) > Mf[34] ? Mf[35] : Mf[17]);
+                       AO(cx += tx * IO[28], Kx |= cx << hx, hx += (cx & IO[29]) > IO[30] ? IO[8] : IO[31]);
```

#### 3120. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22432-L22435` → after: `L22901-L22906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22901-L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22901-L22906) · [Before (L22432-L22435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22432-L22435)

```diff
-                         nf(ss[-Mf[88]].push(ss[Mf[8]] & Mf[11]), ss[Mf[8]] >>= Mf[3], ss[Mf[22]] -= Mf[3])
-                       } while (ss[Mf[22]] > Mf[24]);
-                       ss[Mf[86]] = -Mf[2]
-                     } return ss[Mf[86]] > -Mf[2] && ss[-Mf[88]].push((ss[Mf[8]] | ss[Mf[86]] << ss[Mf[22]]) & Mf[11]), yf(ss[-Mf[88]])
+                         AO(rx.push(Kx & IO[11]), Kx >>= IO[10], hx -= IO[10])
+                       } while (hx > IO[6]);
+                       cx = -IO[0]
+                     }
+                 }
+                 return cx > -IO[0] && rx.push((Kx | cx << hx) & IO[11]), jO(rx)
```

#### 3121. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22439-L22444` → after: `L22910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22910) · [Before (L22439-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22439-L22444)

```diff
-                 return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = fs(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
-               }
-               const ws = new Set(process.argv.slice(Mf[0]));
-               if (!ws.has(Ts(168))) {
-                 if (ws.size !== Mf[2]) return Mf[43];
-                 if (!ws.has("-v")) return Mf[43]
+                 return Hx[IO[12]] = IO[0], typeof hO[Hx[IO[2]]] === IO[13] ? hO[Hx[IO[2]]] = xx(cO[Hx[IO[2]]]) : hO[Hx[IO[2]]]
```

#### 3122. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22461` → after: `L22915-L22926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22915-L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22915-L22926) · [Before (L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22461)

```diff
-                   return ss[Mf[12]] = Mf[2], typeof lf[ss[Mf[1]]] === Mf[16] ? lf[ss[Mf[1]]] = Ts(Ff[ss[Mf[1]]]) : lf[ss[Mf[1]]]
+                   return xx[IO[12]] = IO[0], typeof hO[xx[IO[2]]] === IO[13] ? hO[xx[IO[2]]] = function(...xx) {
+                     for (AO(xx[IO[12]] = IO[0], xx[IO[34]] = 'H.+@u(|UsCa<$v^43L,8op&Bw[5bExIRi_T/=e9kytn!S]~QDV;)%A:`FKzl*N207W{OdGXYgr}1?>MP6jqcf"JZmh#', xx[IO[1]] = "" + (xx[IO[2]] || ""), xx[-IO[91]] = xx[IO[1]].length, xx[IO[15]] = [], xx[IO[25]] = IO[2], xx[IO[19]] = IO[2], … [truncated]
+                       if (xx[-IO[92]] = xx[IO[34]].indexOf(xx[IO[1]][xx[IO[90]]]), xx[-IO[92]] !== -IO[0])
+                         if (xx[IO[6]] < IO[2]) xx[IO[6]] = xx[-IO[92]];
+                         else {
+                           AO(xx[IO[6]] += xx[-IO[92]] * IO[28], xx[IO[25]] |= xx[IO[6]] << xx[IO[19]], xx[IO[19]] += (xx[IO[6]] & IO[29]) > IO[30] ? IO[8] : IO[31]);
+                           do {
+                             AO(xx[IO[15]].push(xx[IO[25]] & IO[11]), xx[IO[25]] >>= IO[10], xx[IO[19]] -= IO[10])
+                           } while (xx[IO[19]] > IO[6]);
+                           xx[IO[6]] = -IO[0]
+                         } return xx[IO[6]] > -IO[0] && xx[IO[15]].push((xx[IO[25]] | xx[IO[6]] << xx[IO[19]]) & IO[11]), jO(xx[IO[15]])
+                   }(cO[xx[IO[2]]]) : hO[xx[IO[2]]]
```

#### 3123. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22463-L22465` → after: `L22928-L23006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R22928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L22928-L23006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L22928-L23006) · [Before (L22463-L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22463-L22465)

```diff
-                 return fs === await ss() ? ws(171) + "l)" : ""
-               })(), Mf[44]
-             }), Ts = Mf[43]
+                 xx[IO[12]] = IO[2],
+                   function(...xx) {
+                     function Ox(...xx) {
+                       for (AO(xx[IO[12]] = IO[0], xx[IO[0]] = [], xx[IO[24]] = IO[2], xx[IO[74]] = xx[IO[2]].length, xx[IO[16]] = IO[14], xx[IO[7]] = IO[14]); xx[IO[24]] < xx[IO[74]];) AO(xx[IO[16]] = xx[IO[2]].charCodeAt(xx[IO[24]]++), xx[IO[16]] >= IO[56] && xx[IO[16]] <= IO[93 … [truncated]
+                       return xx[IO[0]]
+                     }
+ 
+                     function rx(...xx) {
+                       if (xx[IO[12]] = IO[0], xx[IO[2]] >= IO[56] && xx[IO[2]] <= IO[98]) {
+                         function Ox(...xx) {
+                           for (AO(xx[IO[12]] = IO[0], xx[IO[0]] = 'y(/:*_%@ae1[b)$snP#"9MQDg.rcjOhpH|3vxWXl;&>E=zJwR^mF5dU8]k<ILof{u!6`VTK?4G}CSB2ZAiqNY,07~+t', xx[-IO[99]] = "" + (xx[IO[2]] || ""), xx[IO[4]] = xx[-IO[99]].length, xx[-IO[100]] = [], xx[IO[25]] = IO[2], xx[IO[44]] … [truncated]
+                             if (xx[IO[84]] = xx[IO[0]].indexOf(xx[-IO[99]][xx[IO[10]]]), xx[IO[84]] !== -IO[0])
+                               if (xx[IO[6]] < IO[2]) xx[IO[6]] = xx[IO[84]];
+                               else {
+                                 AO(xx[IO[6]] += xx[IO[84]] * IO[28], xx[IO[25]] |= xx[IO[6]] << xx[IO[44]], xx[IO[44]] += (xx[IO[6]] & IO[29]) > IO[30] ? IO[8] : IO[31]);
+                                 do {
+ ... (63 more added lines; see GitHub link above)
```

#### 3124. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22470` → after: `L23011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23011) · [Before (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22470)

```diff
-   39283: (ss, Qs, fs) => {
+   39676: (xx, Hx, Ox) => {
```

#### 3125. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22472-L22473` → after: `L23013-L23014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23013-L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23013-L23014) · [Before (L22472-L22473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22472-L22473)

```diff
-       d: () => vs,
-       f: () => Fs
+       b: () => Sx,
+       e: () => tx
```

#### 3126. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22475-L22479` → after: `L23016-L23020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23016-L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23016-L23020) · [Before (L22475-L22479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22475-L22479)

```diff
-     var Ts = fs(39178),
-       ws = fs(39181),
-       Ds = fs(39291),
-       Ks = fs(39195),
-       ls = fs(39212);
+     var rx = Ox(39569),
+       Kx = Ox(39576),
+       hx = Ox(39682),
+       cx = Ox(39585),
+       Jx = Ox(39600);
```

#### 3127. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22485` → after: `L23026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23026) · [Before (L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22485)

```diff
-         ...(0, Ts.c)("DITHER"),
+         ...(0, rx.d)("DITHER"),
```

#### 3128. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22492-L22493` → after: `L23033-L23034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23033-L23034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23033-L23034) · [Before (L22492-L22493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22492-L22493)

```diff
-         CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ws.g)(Qs,"aOpacity","float","highp")}\n\n\t\t\t\t\t${(0,Ds.kb)(Qs,"vertex")}\n\t\t\t\t`,
-         CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\tBLOXD_OPACITY = ${(0,ws.Mb)(Qs,"aOpacity")};\n\t\t\t\t`
+         CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Kx.d)(Hx,"aOpacity","float","highp")}\n\n\t\t\t\t\t${(0,hx.eb)(Hx,"vertex")}\n\t\t\t\t`,
+         CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\tBLOXD_OPACITY = ${(0,Kx.Gb)(Hx,"aOpacity")};\n\t\t\t\t`
```

#### 3129. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22495-L22497` → after: `L23036-L23038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23036-L23038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23036-L23038) · [Before (L22495-L22497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22495-L22497)

```diff
-         CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Ds.kb)(Qs,"fragment")}\n\n\t\t\t\t\t${(0,Ds.v)(Qs)}\n\t\t\t\t`,
-         CUSTOM_FRAGMENT_MAIN_BEGIN: `\n\t\t\t\t\t// Apply Bayer dithering based on opacity\n\t\t\t\t\t${(0,ws.F)(Qs,"float","ditherThresh",`bayerDither(${(0,ws.W)(Qs)}.xy)`)}\n\n\t\t\t\t\t${(0,ws.F)(Qs,"float","vOpacity","BLOXD_OPACITY")}\n\t\t\t\t\tif (vOpacity <= 0.0 || (vOpaci … [truncated]
-         CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `\n\t\t\t\t\t#ifndef BLOXD_DITHER_IGNORE_TEXTURE_ALPHA\n\t\t\t\t\t\t${(0,ws.F)(Qs,"float","finalOpacity","baseColor.a * color.a * vOpacity")}\n\t\t\t\t\t\tif (finalOpacity <= 0.0 || (finalOpacity < 255.0 / 256.0 && finalOpacity < ditherTh … [truncated]
+         CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,hx.eb)(Hx,"fragment")}\n\n\t\t\t\t\t${(0,hx.s)(Hx)}\n\t\t\t\t`,
+         CUSTOM_FRAGMENT_MAIN_BEGIN: `\n\t\t\t\t\t// Apply Bayer dithering based on opacity\n\t\t\t\t\t${(0,Kx.C)(Hx,"float","ditherThresh",`bayerDither(${(0,Kx.O)(Hx)}.xy)`)}\n\n\t\t\t\t\t${(0,Kx.C)(Hx,"float","vOpacity","BLOXD_OPACITY")}\n\t\t\t\t\tif (vOpacity <= 0.0 || (vOpaci … [truncated]
+         CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: `\n\t\t\t\t\t#ifndef BLOXD_DITHER_IGNORE_TEXTURE_ALPHA\n\t\t\t\t\t\t${(0,Kx.C)(Hx,"float","finalOpacity","baseColor.a * color.a * vOpacity")}\n\t\t\t\t\t\tif (finalOpacity <= 0.0 || (finalOpacity < 255.0 / 256.0 && finalOpacity < ditherTh … [truncated]
```

#### 3130. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22503` → after: `L23044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23044) · [Before (L22503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22503)

```diff
-       const fs = (0, ls.r)(ss, Fs, void 0, Qs);
+       const Ox = (0, Jx.s)(xx, tx, void 0, Hx);
```

#### 3131. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22505` → after: `L23046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23046) · [Before (L22505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22505)

```diff
-     }(0, Ks.n)(Fs)
+     }(0, cx.r)(tx)
```

#### 3132. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22507` → after: `L23048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23048) · [Before (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22507)

```diff
-   39170: (ss, Qs, fs) => {
+   39560: (xx, Hx, Ox) => {
```

#### 3133. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22509` → after: `L23050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23050) · [Before (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22509)

```diff
-       b: () => ls
+       c: () => Jx
```

#### 3134. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22511-L22514` → after: `L23052-L23055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23052-L23055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23052-L23055) · [Before (L22511-L22514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22511-L22514)

```diff
-     var Ts = fs(39178),
-       ws = fs(39181),
-       Ds = fs(39189),
-       Ks = fs(39195);
+     var rx = Ox(39569),
+       Kx = Ox(39576),
+       hx = Ox(39578),
+       cx = Ox(39585);
```

#### 3135. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22519` → after: `L23060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23060) · [Before (L22519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22519)

```diff
-       defines: () => (0, Ts.c)("HUE_TINT"),
+       defines: () => (0, rx.d)("HUE_TINT"),
```

#### 3136. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22525-L22526` → after: `L23066-L23067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23066-L23067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23066-L23067) · [Before (L22525-L22526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22525-L22526)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ws.g)(Qs,"aHueColour","vec4","lowp")}\n\t\t\t\t\t${(0,ws.Jb)(Qs,"vHueColour","vec4","lowp")}\n\t\t\t\t`,
-           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,ws.Nb)(Qs,"vHueColour")} = ${(0,ws.Mb)(Qs,"aHueColour")};\n\t\t\t\t`
+           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Kx.d)(Hx,"aHueColour","vec4","lowp")}\n\t\t\t\t\t${(0,Kx.Bb)(Hx,"vHueColour","vec4","lowp")}\n\t\t\t\t`,
+           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,Kx.Ib)(Hx,"vHueColour")} = ${(0,Kx.Gb)(Hx,"aHueColour")};\n\t\t\t\t`
```

#### 3137. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22529` → after: `L23070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23070) · [Before (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22529)

```diff
-           const ss = (0, ws.bb)(Qs, "vHueColour");
+           const xx = (0, Kx.W)(Hx, "vHueColour");
```

#### 3138. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22531` → after: `L23072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23072) · [Before (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22531)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,ws.Jb)(Qs,"vHueColour","vec4","lowp")}\n\n\t\t\t\t\t${(0,Ds.b)(Qs,"hueTint")}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,ws.z)(Qs,"float","hueTintShiftHue",[{name:"hue",type:"float"},{name:"targetHue",type:"float"},{name:"factor",type … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Kx.Bb)(Hx,"vHueColour","vec4","lowp")}\n\n\t\t\t\t\t${(0,hx.c)(Hx,"hueTint")}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Kx.v)(Hx,"float","hueTintShiftHue",[{name:"hue",type:"float"},{name:"targetHue",type:"float"},{name:"factor",type … [truncated]
```

#### 3139. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22533` → after: `L23074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23074) · [Before (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22533)

```diff
-               (0, ws.F)(Qs, "float", "hueDelta", "targetHue - hue")
+               (0, Kx.C)(Hx, "float", "hueDelta", "targetHue - hue")
```

#### 3140. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22536` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23077) · [Before (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22536)

```diff
-               (0, ws.F)(Qs, "float", "hueDist", "abs(hueDelta)")
+               (0, Kx.C)(Hx, "float", "hueDist", "abs(hueDelta)")
```

#### 3141. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22539` → after: `L23080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23080) · [Before (L22539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22539)

```diff
-               (0, ws.F)(Qs, "float", "weight", "sin(3.14159265 * hueDist * 2.0)")
+               (0, Kx.C)(Hx, "float", "weight", "sin(3.14159265 * hueDist * 2.0)")
```

#### 3142. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22542` → after: `L23083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23083) · [Before (L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22542)

```diff
-             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\tif (${ss}.a > 0.5) {\n\t\t\t\t\t\t${(0,ws.F)(Qs,"vec3","overlayHSV",`hueTintRgb2hsv(${ss}.rgb)`)}\n\t\t\t\t\t\t${(0,ws.F)(Qs,"vec3","greyHSV","hueTintRgb2hsv(baseColor.rgb)")}\n\t\t\t\t\t\t${(0,ws.F)(Qs,"float","greyValue","g … [truncated]
+             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\tif (${xx}.a > 0.5) {\n\t\t\t\t\t\t${(0,Kx.C)(Hx,"vec3","overlayHSV",`hueTintRgb2hsv(${xx}.rgb)`)}\n\t\t\t\t\t\t${(0,Kx.C)(Hx,"vec3","greyHSV","hueTintRgb2hsv(baseColor.rgb)")}\n\t\t\t\t\t\t${(0,Kx.C)(Hx,"float","greyValue","g … [truncated]
```

#### 3143. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22548` → after: `L23089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23089) · [Before (L22548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22548)

```diff
-     (0, Ks.n)(ls)
+     (0, cx.r)(Jx)
```

#### 3144. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22550` → after: `L23091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23091) · [Before (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22550)

```diff
-   40152: (ss, Qs, fs) => {
+   40478: (xx, Hx, Ox) => {
```

#### 3145. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22555-L22556` → after: `L23095-L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23095-L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23095-L23097) · [Before (L22555-L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22555-L22556)

```diff
-       g: () => vs,
-       i: () => Bs
+       j: () => tx,
+       l: () => Sx,
+       p: () => Xx
```

#### 3146. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22558-L22562` → after: `L23099-L23103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23099-L23103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23099-L23103) · [Before (L22558-L22562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22558-L22562)

```diff
-     var Ts = fs(39178),
-       ws = fs(39274),
-       Ds = fs(39181),
-       Ks = fs(39195),
-       ls = fs(39212);
+     var rx = Ox(39569),
+       Kx = Ox(39663),
+       hx = Ox(39576),
+       cx = Ox(39585),
+       Jx = Ox(39600);
```

#### 3147. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22577` → after: `L23118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23118) · [Before (L22577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22577)

```diff
-       return `aAtlasIdx${ss}`
+       return `aAtlasIdx${xx}`
```

#### 3148. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22581` → after: `L23122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23122) · [Before (L22581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22581)

```diff
-       return `vAtlasIdx${ss}`
+       return `vAtlasIdx${xx}`
```

#### 3149. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22583` → after: `L23124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23124) · [Before (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22583)

```diff
-     const as = [{
+     const ix = [{
```

#### 3150. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22592-L22593` → after: `L23133-L23134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23133-L23134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23133-L23134) · [Before (L22592-L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22592-L22593)

```diff
-           ...(0, Ts.c)("LIFEFORM"),
-           BLOXD_LIFEFORM_LAYERS: `${ss}`
+           ...(0, rx.d)("LIFEFORM"),
+           BLOXD_LIFEFORM_LAYERS: `${xx}`
```

#### 3151. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22595` → after: `L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23136) · [Before (L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22595)

```diff
-         getUniforms: ss => (0, ws.b)(as, "fragment", ss),
+         getUniforms: xx => (0, Kx.d)(ix, "fragment", xx),
```

#### 3152. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22608` → after: `L23149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23149) · [Before (L22608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22608)

```diff
-             for (let ws = 1; ws <= vs(this.numLayers); ws++) ss += `${(0,Ds.g)(Qs,Us(ws),"vec4","mediump")}\n`, fs += `${(0,Ds.Jb)(Qs,Hs(ws),"vec4","mediump")}\n`, Ts += `${(0,Ds.Nb)(Qs,Hs(ws))} = ${(0,Ds.Mb)(Qs,Us(ws))};\n`;
+             for (let Kx = 1; Kx <= Sx(this.numLayers); Kx++) xx += `${(0,hx.d)(Hx,Dx(Kx),"vec4","mediump")}\n`, Ox += `${(0,hx.Bb)(Hx,ox(Kx),"vec4","mediump")}\n`, rx += `${(0,hx.Ib)(Hx,ox(Kx))} = ${(0,hx.Gb)(Hx,Dx(Kx))};\n`;
```

#### 3153. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22610-L22611` → after: `L23151-L23152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23151-L23152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23151-L23152) · [Before (L22610-L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22610-L22611)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${ss}\n\n\t\t\t\t\t${fs}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${Ts}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${xx}\n\n\t\t\t\t\t${Ox}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${rx}\n\t\t\t\t`
```

#### 3154. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22616-L22618` → after: `L23157-L23159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23157-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23157-L23159) · [Before (L22616-L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22616-L22618)

```diff
-             for (let ls = 1; ls <= vs(this.numLayers); ls++) ss += `${(0,Ds.Jb)(Qs,Hs(ls),"vec4","mediump")}\n`;
-             const fs = (0, Ds.Gb)(Qs, "uLifeformAtlasSize"),
-               Ts = (0, Ds.bb)(Qs, "vMainUV1");
+             for (let Jx = 1; Jx <= Sx(this.numLayers); Jx++) xx += `${(0,hx.Bb)(Hx,ox(Jx),"vec4","mediump")}\n`;
+             const Ox = (0, hx.Ab)(Hx, "uLifeformAtlasSize"),
+               rx = (0, hx.W)(Hx, "vMainUV1");
```

#### 3155. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22624-L22625` → after: `L23165-L23166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23165-L23166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23165-L23166) · [Before (L22624-L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22624-L22625)

```diff
-               } = Fs(ls), vs = "xyzw" [Ks], Us = `atlasIdx${ls}`;
-               ws += `\n\t\t\t\t\t// Compute grid position from atlas index\n\t\t\t\t\t${(0,Ds.F)(Qs,"float",Us,`${(0,Ds.bb)(Qs,Hs(ss))}.${vs}`)}\n\t\t\t\t\t${(0,Ds.F)(Qs,"float",`colIdx${ls}`,(0,Ds.kb)(Qs,Us,`${fs}.x`))}\n\t\t\t\t\t// Adding 0.5 fixes texture bleeding in left col … [truncated]
+               } = tx(Jx), Sx = "xyzw" [cx], Dx = `atlasIdx${Jx}`;
+               Kx += `\n\t\t\t\t\t// Compute grid position from atlas index\n\t\t\t\t\t${(0,hx.C)(Hx,"float",Dx,`${(0,hx.W)(Hx,ox(xx))}.${Sx}`)}\n\t\t\t\t\t${(0,hx.C)(Hx,"float",`colIdx${Jx}`,(0,hx.gb)(Hx,Dx,`${Ox}.x`))}\n\t\t\t\t\t// Adding 0.5 fixes texture bleeding in left colu … [truncated]
```

#### 3156. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22627-L22628` → after: `L23168-L23169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23168-L23169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23168-L23169) · [Before (L22627-L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22627-L22628)

```diff
-             let Ks = `\n\t\t\t\t${(0,Ds.F)(Qs,"vec4","outCol",`col${this.numLayers}`,"lowp")}\n\t\t\t\t${(0,Ds.mb)(Qs,"outCol","outCol.a")}\n\t\t\t`;
-             for (let ls = this.numLayers - 1; ls >= 1; ls--) Ks += `\n\t\t\t\t\t${(0,Ds.tb)(Qs,"outCol",`mix(outCol.rgb, col${ls}.rgb, col${ls}.a)`)}\n\t\t\t\t\t// Equivalent to mix(outCol.a, 1.0, col${ls}.a) but without the extra multiply:\n\t\t\t\t\toutCol.a = col${ls}.a + outC … [truncated]
+             let cx = `\n\t\t\t\t${(0,hx.C)(Hx,"vec4","outCol",`col${this.numLayers}`,"lowp")}\n\t\t\t\t${(0,hx.hb)(Hx,"outCol","outCol.a")}\n\t\t\t`;
+             for (let Jx = this.numLayers - 1; Jx >= 1; Jx--) cx += `\n\t\t\t\t\t${(0,hx.mb)(Hx,"outCol",`mix(outCol.rgb, col${Jx}.rgb, col${Jx}.a)`)}\n\t\t\t\t\t// Equivalent to mix(outCol.a, 1.0, col${Jx}.a) but without the extra multiply:\n\t\t\t\t\toutCol.a = col${Jx}.a + outC … [truncated]
```

#### 3157. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22630-L22631` → after: `L23171-L23172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23171-L23172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23171-L23172) · [Before (L22630-L22631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22630-L22631)

```diff
-               CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${ss}\n\t\t\t\t`,
-               [(0, Ds.J)(Qs)]: `\n\t\t\t\t\t${ws}\n\t\t\t\t\t${Ks}\n\n\t\t\t\t\t// Apply damage/status overlay color (e.g., red flash when taking damage)\n\t\t\t\t\tbaseColor = ${(0,Ds.o)(Qs,"vec4","outCol.rgb / max(outCol.a, 0.001)","outCol.a")};\n\t\t\t\t`
+               CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${xx}\n\t\t\t\t`,
+               [(0, hx.D)(Hx)]: `\n\t\t\t\t\t${Kx}\n\t\t\t\t\t${cx}\n\n\t\t\t\t\t// Apply damage/status overlay color (e.g., red flash when taking damage)\n\t\t\t\t\tbaseColor = ${(0,hx.l)(Hx,"vec4","outCol.rgb / max(outCol.a, 0.001)","outCol.a")};\n\t\t\t\t`
```

#### 3158. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22636-L22637` → after: `L23177-L23178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23177-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23177-L23178) · [Before (L22636-L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22636-L22637)

```diff
-         UO() {
-           const ss = Ds.e.WGSL,
+         eI() {
+           const xx = hx.b.WGSL,
```

#### 3159. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22644` → after: `L23185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23185) · [Before (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22644)

```diff
-             Qs.push(`${(0,Ds.bb)(ss,Hs(Ts))}.${"xyzw"[ws]}`)
+             Hx.push(`${(0,hx.W)(xx,ox(rx))}.${"xyzw"[Kx]}`)
```

#### 3160. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22648` → after: `L23189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23189) · [Before (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22648)

```diff
-               cells: (0, Ds.Gb)(ss, "uLifeformAtlasSize"),
+               cells: (0, hx.Ab)(xx, "uLifeformAtlasSize"),
```

#### 3161. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22650` → after: `L23191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23191) · [Before (L22650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22650)

```diff
-               uv: (0, Ds.bb)(ss, "vMainUV1")
+               uv: (0, hx.W)(xx, "vMainUV1")
```

#### 3162. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22657` → after: `L23198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23198) · [Before (L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22657)

```diff
-       (0, ls.r)(ss, Bs, {
+       (0, Jx.s)(xx, Xx, {
```

#### 3163. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22662` → after: `L23203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23203) · [Before (L22662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22662)

```diff
-     }(0, Ks.n)(Bs)
+     }(0, cx.r)(Xx)
```

#### 3164. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22664` → after: `L23205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23205) · [Before (L22664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22664)

```diff
-   39298: (ss, Qs, fs) => {
+   39686: (xx, Hx, Ox) => {
```

#### 3165. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22666` → after: `L23207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23207) · [Before (L22666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22666)

```diff
-       c: () => Ks
+       e: () => cx
```

#### 3166. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22668-L22670` → after: `L23209-L23211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23209-L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23209-L23211) · [Before (L22668-L22670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22668-L22670)

```diff
-     var Ts = fs(39178),
-       ws = fs(39181),
-       Ds = fs(39195);
+     var rx = Ox(39569),
+       Kx = Ox(39576),
+       hx = Ox(39585);
```

#### 3167. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22675` → after: `L23216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23216) · [Before (L22675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22675)

```diff
-       defines: () => (0, Ts.c)("OVERLAY"),
+       defines: () => (0, rx.d)("OVERLAY"),
```

#### 3168. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22681-L22682` → after: `L23222-L23223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23222-L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23222-L23223) · [Before (L22681-L22682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22681-L22682)

```diff
-           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,ws.g)(Qs,"aOverlayColour","vec4","lowp")}\n\t\t\t\t\t${(0,ws.Jb)(Qs,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
-           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,ws.Nb)(Qs,"vOverlayColour")} = ${(0,ws.Mb)(Qs,"aOverlayColour")};\n\t\t\t\t`
+           CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Kx.d)(Hx,"aOverlayColour","vec4","lowp")}\n\t\t\t\t\t${(0,Kx.Bb)(Hx,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
+           CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${(0,Kx.Ib)(Hx,"vOverlayColour")} = ${(0,Kx.Gb)(Hx,"aOverlayColour")};\n\t\t\t\t`
```

#### 3169. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22685` → after: `L23226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23226) · [Before (L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22685)

```diff
-           const ss = (0, ws.bb)(Qs, "vOverlayColour");
+           const xx = (0, Kx.W)(Hx, "vOverlayColour");
```

#### 3170. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22687-L22688` → after: `L23228-L23229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23228-L23229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23228-L23229) · [Before (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22687-L22688)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,ws.Jb)(Qs,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
-             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\t${(0,ws.tb)(Qs,"baseColor",`mix(baseColor.rgb, ${ss}.rgb, ${ss}.a)`)}\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Kx.Bb)(Hx,"vOverlayColour","vec4","lowp")}\n\t\t\t\t`,
+             CUSTOM_FRAGMENT_UPDATE_ALPHA: `\n\t\t\t\t\t${(0,Kx.mb)(Hx,"baseColor",`mix(baseColor.rgb, ${xx}.rgb, ${xx}.a)`)}\n\t\t\t\t`
```

#### 3171. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22693` → after: `L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23234) · [Before (L22693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22693)

```diff
-       UO() {
+       eI() {
```

#### 3172. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22698-L22699` → after: `L23239-L23240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23239-L23240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23239-L23240) · [Before (L22698-L22699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22698-L22699)

```diff
-             code: Ks.getCustomCode("fragment", ws.e.WGSL)[ss],
-             colour: (0, ws.bb)(ws.e.WGSL, "vOverlayColour")
+             code: cx.getCustomCode("fragment", Kx.b.WGSL)[xx],
+             colour: (0, Kx.W)(Kx.b.WGSL, "vOverlayColour")
```

#### 3173. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22704` → after: `L23245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23245) · [Before (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22704)

```diff
-     (0, Ds.n)(Ks)
+     (0, hx.r)(cx)
```

#### 3174. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22706` → after: `L23247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23247) · [Before (L22706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22706)

```diff
-   39203: (ss, Qs, fs) => {
+   39591: (xx, Hx, Ox) => {
```

#### 3175. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22708-L22709` → after: `L23249-L23250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23249-L23250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23249-L23250) · [Before (L22708-L22709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22708-L22709)

```diff
-       c: () => Ks,
-       g: () => ls
+       e: () => cx,
+       h: () => Jx
```

#### 3176. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22711-L22713` → after: `L23252-L23254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23252-L23254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23252-L23254) · [Before (L22711-L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22711-L22713)

```diff
-     var Ts = fs(39212),
-       ws = fs(39237),
-       Ds = fs(39207);
+     var rx = Ox(39600),
+       Kx = Ox(39621),
+       hx = Ox(39594);
```

#### 3177. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22716` → after: `L23257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23257) · [Before (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22716)

```diff
-       const Qs = (0, Ts.v)(ss.name, ss.qA),
+       const Hx = (0, rx.w)(xx.name, xx.oN),
```

#### 3178. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22720-L22721` → after: `L23261-L23262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23261-L23262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23261-L23262) · [Before (L22720-L22721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22720-L22721)

```diff
-         (0, ws.L)(fs, ss.sets), null === (Ts = ss.features) || void 0 === Ts || Ts.call(ss, Qs)
-       })), ss.freeze && ss.unrendered ? (0, Ds.f)(fs) : ss.freeze && (0, ws.p)(fs), {
+         (0, Kx.bb)(Ox, xx.sets), null === (rx = xx.features) || void 0 === rx || rx.call(xx, Hx)
+       })), xx.freeze && xx.unrendered ? (0, hx.e)(Ox) : xx.freeze && (0, Kx.l)(Ox), {
```

#### 3179. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22729` → after: `L23270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23270) · [Before (L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22729)

```diff
-         (0, ws.L)(ss, Qs)
+         (0, Kx.bb)(xx, Hx)
```

#### 3180. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22734` → after: `L23275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23275) · [Before (L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22734)

```diff
-       Qs ? (0, Ds.c)(ss, fs) : fs()
+       Hx ? (0, hx.b)(xx, Ox) : Ox()
```

#### 3181. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22737` → after: `L23278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23278) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22737)

```diff
-   39725: (ss, Qs, fs) => {
+   40075: (xx, Hx, Ox) => {
```

#### 3182. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22740` → after: `L23281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23281) · [Before (L22740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22740)

```diff
-       i: () => as
+       h: () => ix
```

#### 3183. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22750` → after: `L23291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23291) · [Before (L22750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22750)

```diff
-       return ls ? Ts : Fs ? ws : null
+       return Jx ? rx : tx ? Kx : null
```

#### 3184. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22777` → after: `L23318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23318) · [Before (L22777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22777)

```diff
-         values: [ss.xG, ss.Zws, Ts, Ts.pack, fs, fs.send, ws, ws.send, Ds],
+         values: [xx.mY, xx.zKx, rx, rx.pack, Ox, Ox.send, Kx, Kx.send, hx],
```

#### 3185. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22782` → after: `L23323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23323) · [Before (L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22782)

```diff
-     function as(ss, Qs, fs) {
+     function ix(xx, Hx, Ox) {
```

#### 3186. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22809` → after: `L23350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23350) · [Before (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22809)

```diff
-   40442: (ss, Qs, fs) => {
+   40766: (xx, Hx, Ox) => {
```

#### 3187. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22811-L22813` → after: `L23352-L23354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23352-L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23352-L23354) · [Before (L22811-L22813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22811-L22813)

```diff
-       d: () => Ds,
-       g: () => ls,
-       h: () => Fs
+       b: () => hx,
+       e: () => Jx,
+       f: () => tx
```

#### 3188. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22815-L22816` → after: `L23356-L23357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23356-L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23356-L23357) · [Before (L22815-L22816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22815-L22816)

```diff
-     var Ts = fs(38494),
-       ws = fs(2438);
+     var rx = Ox(38840),
+       Kx = Ox(2650);
```

#### 3189. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22818` → after: `L23359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23359) · [Before (L22818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22818)

```diff
-     const Ks = new Ts.j((function() {
+     const cx = new rx.l((function() {
```

#### 3190. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22820-L22821` → after: `L23361-L23362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23361-L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23361-L23362) · [Before (L22820-L22821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22820-L22821)

```diff
-           Qs = (0, ws.h)().camera;
-         Qs.L_ = ss, Qs.J_ = ss
+           Hx = (0, Kx.f)().camera;
+         Hx.Y_ = xx, Hx.F_ = xx
```

#### 3191. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22830` → after: `L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23371) · [Before (L22830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22830)

```diff
-   39870: (ss, Qs, fs) => {
+   40215: (xx, Hx, Ox) => {
```

#### 3192. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22832` → after: `L23373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23373) · [Before (L22832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22832)

```diff
-       e: () => ws
+       b: () => Kx
```

#### 3193. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22834` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23375) · [Before (L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22834)

```diff
-     var Ts = fs(39632);
+     var rx = Ox(39986);
```

#### 3194. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22837` → after: `L23378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23378) · [Before (L22837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22837)

```diff
-       return ss ? Ts.e.indexOf(ss) + 1 : 0
+       return xx ? rx.f.indexOf(xx) + 1 : 0
```

#### 3195. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22840` → after: `L23381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23381) · [Before (L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22840)

```diff
-   39722: (ss, Qs, fs) => {
+   40068: (xx, Hx, Ox) => {
```

#### 3196. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22842-L22843` → after: `L23383-L23384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23383-L23384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23383-L23384) · [Before (L22842-L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22842-L22843)

```diff
-       d: () => ls,
-       e: () => vs
+       c: () => Jx,
+       d: () => Sx
```

#### 3197. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22845-L22847` → after: `L23386-L23388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23386-L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23386-L23388) · [Before (L22845-L22847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22845-L22847)

```diff
-     var Ts = fs(20),
-       ws = fs(2438),
-       Ds = fs(28);
+     var rx = Ox(17),
+       Kx = Ox(2650),
+       hx = Ox(21);
```

#### 3198. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22851` → after: `L23392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23392) · [Before (L22851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22851)

```diff
-       Fs(ss.jH)
+       tx(xx.yo)
```

#### 3199. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22855` → after: `L23396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23396) · [Before (L22855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22855)

```diff
-       ss && (ss.KUs = Ts.d.get("clientEscMenuOptions").chunkFadeIn)
+       xx && (xx.kSx = rx.b.get("clientEscMenuOptions").chunkFadeIn)
```

#### 3200. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22859` → after: `L23400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23400) · [Before (L22859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22859)

```diff
-       ss.jH.AUs(Ks)
+       xx.yo.tDx(cx)
```

#### 3201. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22861` → after: `L23402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23402) · [Before (L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22861)

```diff
-     Ds.k.subscribe("localPlayerTeleported", (ss => {
+     hx.j.subscribe("localPlayerTeleported", (xx => {
```

#### 3202. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22865-L22866` → after: `L23406-L23407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23406-L23407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23406-L23407) · [Before (L22865-L22866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22865-L22866)

```diff
-       Qs || (0, ws.h)().jH.AUs(1500)
-     })), Ds.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+       Hx || (0, Kx.f)().yo.tDx(1500)
+     })), hx.j.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 3203. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22868` → after: `L23409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23409) · [Before (L22868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22868)

```diff
-       Fs(null === (ss = (0, ws.h)()) || void 0 === ss ? void 0 : ss.jH)
+       tx(null === (xx = (0, Kx.f)()) || void 0 === xx ? void 0 : xx.yo)
```

#### 3204. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22871` → after: `L23412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23412) · [Before (L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22871)

```diff
-   39626: (ss, Qs, fs) => {
+   39983: (xx, Hx, Ox) => {
```

#### 3205. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22876-L22878` → after: `L23417-L23419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23417-L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23417-L23419) · [Before (L22876-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22876-L22878)

```diff
-       e: () => ws,
-       f: () => Ts,
-       h: () => Ds
+       d: () => Kx,
+       h: () => rx,
+       i: () => hx
```

#### 3206. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22886` → after: `L23427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23427) · [Before (L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22886)

```diff
-   39207: (ss, Qs, fs) => {
+   39594: (xx, Hx, Ox) => {
```

#### 3207. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22888-L22889` → after: `L23429-L23430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23429-L23430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23429-L23430) · [Before (L22888-L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22888-L22889)

```diff
-       c: () => ws,
-       f: () => Ds
+       b: () => Kx,
+       e: () => hx
```

#### 3208. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22891` → after: `L23432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23432) · [Before (L22891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22891)

```diff
-     var Ts = fs(39212);
+     var rx = Ox(39600);
```

#### 3209. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22905` → after: `L23446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23446) · [Before (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22905)

```diff
-       ss.checkReadyOnlyOnce = !0, (0, Ts.db)(ss, !0)
+       xx.checkReadyOnlyOnce = !0, (0, rx.gb)(xx, !0)
```

#### 3210. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22908` → after: `L23449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23449) · [Before (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22908)

```diff
-   39700: (ss, Qs, fs) => {
+   40042: (xx, Hx, Ox) => {
```

#### 3211. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22911-L22915` → after: `L23452-L23456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23452-L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23452-L23456) · [Before (L22911-L22915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22911-L22915)

```diff
-       g: () => zs,
-       j: () => Xs,
-       m: () => Ps,
-       p: () => QQ,
-       q: () => FQ,
+       i: () => Ux,
+       k: () => Bx,
+       n: () => gx,
+       r: () => vx,
+       s: () => cH,
```

#### 3212. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22917` → after: `L23458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23458) · [Before (L22917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22917)

```diff
-       s: () => UQ
+       u: () => tH
```

#### 3213. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22919-L22923` → after: `L23460-L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23460-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23460-L23464) · [Before (L22919-L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22919-L22923)

```diff
-     var Ts = fs(4028),
-       ws = fs(2421),
-       Ds = fs(39702),
-       Ks = fs(192),
-       ls = fs(4106),
+     var rx = Ox(4116),
+       Kx = Ox(2631),
+       hx = Ox(40045),
+       cx = Ox(212),
+       Jx = Ox(4187),
```

#### 3214. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22925` → after: `L23466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23466) · [Before (L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22925)

```diff
-       vs = fs(39389);
+       Sx = Ox(39767);
```

#### 3215. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22974-L22990` → after: `L23515-L23531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23515-L23531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23515-L23531) · [Before (L22974-L22990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22974-L22990)

```diff
-     var Hs = fs(39710),
-       as = fs(39730),
-       Bs = fs(2536),
-       Os = fs(4938),
-       As = fs(2438),
-       Ms = fs(28),
-       ys = fs(39722),
-       es = fs(641),
-       ns = fs(39746),
-       Ns = fs(39694),
-       cs = fs(5802),
-       Gs = fs(39725),
-       Cs = fs(4079),
-       ks = fs(4099),
-       hs = fs(10664),
-       Zs = fs(1384);
- ... (1 more removed lines; see GitHub link above)
+     var ox = Ox(40054),
+       ix = Ox(40079),
+       Xx = Ox(2760),
+       Ix = Ox(4990),
+       jx = Ox(2650),
+       Nx = Ox(21),
+       Ax = Ox(40068),
+       fx = Ox(730),
+       Tx = Ox(40090),
+       ax = Ox(40039),
+       Px = Ox(5844),
+       zx = Ox(40075),
+       Wx = Ox(4164),
+       Yx = Ox(4182),
+       Fx = Ox(10785),
+       ux = Ox(1518);
+ ... (1 more added lines; see GitHub link above)
```

#### 3216. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L22995` → after: `L23536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23536) · [Before (L22995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L22995)

```diff
-       return `${ss}|${Qs}|${fs}`
+       return `${xx}|${Hx}|${Ox}`
```

#### 3217. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23001` → after: `L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23542) · [Before (L23001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23001)

```diff
-     var Is = fs(4086);
+     var mx = Ox(4172);
```

#### 3218. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23008` → after: `L23549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23549) · [Before (L23008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23008)

```diff
-           Ql: null,
+           OJ: null,
```

#### 3219. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23010` → after: `L23551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23551) · [Before (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23010)

```diff
-         }), xs[ss].blockArr = Qs, xs[ss].Ql = Date.now(), xs[ss].sharedBlockData = fs.length > 0 ? Is.b.deflate(JSON.stringify(fs)) : null
+         }), nx[xx].blockArr = Hx, nx[xx].OJ = Date.now(), nx[xx].sharedBlockData = Ox.length > 0 ? mx.e.deflate(JSON.stringify(Ox)) : null
```

#### 3220. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23012` → after: `L23553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23553) · [Before (L23012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23012)

```diff
-     Ms.k.subscribe("changeBlockFail", (ss => {
+     Nx.j.subscribe("changeBlockFail", (xx => {
```

#### 3221. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23014` → after: `L23555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23555) · [Before (L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23014)

```diff
-           nT: Qs
+           Nr: Hx
```

#### 3222. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23017-L23018` → after: `L23558-L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23558-L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23558-L23559) · [Before (L23017-L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23017-L23018)

```diff
-         if (!(0, As.e)().U_(Qs[0], Qs[1], Qs[2])) {
-           const ss = `${(0,es.cb)(Qs)}|${fQ}`;
+         if (!(0, jx.b)().J_(Hx[0], Hx[1], Hx[2])) {
+           const xx = `${(0,fx.eb)(Hx)}|${xH}`;
```

#### 3223. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23025` → after: `L23566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23566) · [Before (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23025)

```diff
-         this.blockMetadata = ss, this.itemMetadata = Qs, this.getWorker = fs, this.worker = null, this.wasmModule = null, this.waitingChunkCallbacks = {}, this.generatorInitReqCounts = new Map, this.profiler = new Us((() => this.liveWorker())), this.busynessTracker = new vs.b(1)
+         this.blockMetadata = xx, this.itemMetadata = Hx, this.getWorker = Ox, this.worker = null, this.wasmModule = null, this.waitingChunkCallbacks = {}, this.generatorInitReqCounts = new Map, this.profiler = new Dx((() => this.liveWorker())), this.busynessTracker = new Sx.e(1)
```

#### 3224. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23035` → after: `L23576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23576) · [Before (L23035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23035)

```diff
-           BH: Ks.i.BH,
+           Ro: cx.i.Ro,
```

#### 3225. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23045` → after: `L23586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23586) · [Before (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23045)

```diff
-         return null !== (ss = this.worker) && void 0 !== ss ? ss : this.startWorker()
+         return null !== (xx = this.worker) && void 0 !== xx ? xx : this.startWorker()
```

#### 3226. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23066` → after: `L23607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23607) · [Before (L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23066)

```diff
-             } = Qs, ws = Fs()(new Uint16Array(fs.data.buffer), [Ks.i.BH, Ks.i.BH, Ks.i.BH]);
+             } = Hx, Kx = tx()(new Uint16Array(Ox.data.buffer), [cx.i.Ro, cx.i.Ro, cx.i.Ro]);
```

#### 3227. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23104-L23106` → after: `L23645-L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23645-L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23645-L23647) · [Before (L23104-L23106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23104-L23106)

```diff
-           oQ: fs,
-           sf: Ts
-         }), this.generatorInitReqCounts.set(ss, (null !== (ws = this.generatorInitReqCounts.get(ss)) && void 0 !== ws ? ws : 0) + 1)
+           CH: Ox,
+           yH: rx
+         }), this.generatorInitReqCounts.set(xx, (null !== (Kx = this.generatorInitReqCounts.get(xx)) && void 0 !== Kx ? Kx : 0) + 1)
```

#### 3228. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23110` → after: `L23651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23651) · [Before (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23110)

```diff
-         const Ts = (null !== (Qs = this.generatorInitReqCounts.get(ss)) && void 0 !== Qs ? Qs : 0) - 1;
+         const rx = (null !== (Hx = this.generatorInitReqCounts.get(xx)) && void 0 !== Hx ? Hx : 0) - 1;
```

#### 3229. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23119` → after: `L23660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23660) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23119)

```diff
-           Fs = null !== (Ks = this.waitingChunkCallbacks[ls]) && void 0 !== Ks ? Ks : [];
+           tx = null !== (cx = this.waitingChunkCallbacks[Jx]) && void 0 !== cx ? cx : [];
```

#### 3230. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23140` → after: `L23681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23681) · [Before (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23140)

```diff
-     }(null, null, (() => (0, Hs.b)()));
+     }(null, null, (() => (0, ox.c)()));
```

#### 3231. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23164` → after: `L23705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23705) · [Before (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23164)

```diff
-             wf: Math.floor(ss) + 199
+             OO: Math.floor(xx) + 199
```

#### 3232. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23211` → after: `L23752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23752) · [Before (L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23211)

```diff
-         for (let Ds = fs.y; Ds <= fs.wf; Ds++) {
+         for (let hx = Ox.y; hx <= Ox.OO; hx++) {
```

#### 3233. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23265` → after: `L23806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23806) · [Before (L23265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23265)

```diff
-       gs[ss.id] || (gs[ss.id] = []), gs[ss.id].push(ss), null === (Qs = Ds.d.chunkRequested) || void 0 === Qs || Qs.call(Ds.d, ss.id)
+       Lx[xx.id] || (Lx[xx.id] = []), Lx[xx.id].push(xx), null === (Hx = hx.b.chunkRequested) || void 0 === Hx || Hx.call(hx.b, xx.id)
```

#### 3234. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23269` → after: `L23810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23810) · [Before (L23269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23269)

```diff
-       Ys.clear(), Es = !1, is = !1, zs.destroySeed(Vs), Vs = null, ss.tH.Fws(), xs = {}, gs = {}
+       qx.clear(), Rx = !1, px = !1, Ux.destroySeed(Ex), Ex = null, xx.Ki.hKx(), nx = {}, Lx = {}
```

#### 3235. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23273-L23274` → after: `L23814-L23815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23814-L23815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23814-L23815) · [Before (L23273-L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23273-L23274)

```diff
-       const Qs = ss.tH;
-       Qs.ITs.forEach((ss => {
+       const Hx = xx.Ki;
+       Hx.mrx.forEach((xx => {
```

#### 3236. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23276-L23277` → after: `L23817-L23818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23817-L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23817-L23818) · [Before (L23276-L23277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23276-L23277)

```diff
-         Qs.XA.remove(fs, Ts, ws)
-       })), Qs.ITs.empty(), Qs.fHs = 0, gs = {}, xs = {}
+         Hx.PN.remove(Ox, rx, Kx)
+       })), Hx.mrx.empty(), Hx.BDx = 0, Lx = {}, nx = {}
```

#### 3237. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23286-L23287` → after: `L23827-L23828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23827-L23828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23827-L23828) · [Before (L23286-L23287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23286-L23287)

```diff
-       const [fs, Ts, ws] = (0, as.l)(Qs), Ds = Ks.i.BH;
-       bs = !0, ss.tH.Ows(fs * Ds, Ts * Ds, ws * Ds), bs = !1, (0, As.e)().removingChunk(fs, Ts, ws, !1);
+       const [Ox, rx, Kx] = (0, ix.h)(Hx), hx = cx.i.Ro;
+       Vx = !0, xx.Ki.DKx(Ox * hx, rx * hx, Kx * hx), Vx = !1, (0, jx.b)().removingChunk(Ox, rx, Kx, !1);
```

#### 3238. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23289` → after: `L23830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23830) · [Before (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23289)

```diff
-       delete xs[`${(0,as.d)(fs,Ts,ws)}|${ls}`]
+       delete nx[`${(0,ix.b)(Ox,rx,Kx)}|${Jx}`]
```

#### 3239. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23294` → after: `L23835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23835) · [Before (L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23294)

```diff
-       (0, ys.e)(ss), ss.tH.Fws(), Rs(ss), Ss.clear(), Es = !0
+       (0, Ax.d)(xx), xx.Ki.hKx(), Zx(xx), kx.clear(), Rx = !0
```

#### 3240. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23313` → after: `L23854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23854) · [Before (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23313)

```diff
-             FQ = ss ? `4 ${JSON.stringify(Qs)} ${JSON.stringify(fs)}` : "4"
+             cH = xx ? `4 ${JSON.stringify(Hx)} ${JSON.stringify(Ox)}` : "4"
```

#### 3241. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23318` → after: `L23859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23859) · [Before (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23318)

```diff
-       }(ss), ss.Mfs = fQ, (0, ws.onColyMessage)(Bs.Bc, (ss => {
+       }(xx), xx.IOx = xH, (0, Kx.onColyMessage)(Xx.Ec, (xx => {
```

#### 3242. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23320-L23323` → after: `L23861-L23864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23861-L23864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23861-L23864) · [Before (L23320-L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23320-L23323)

```diff
-           ED: Qs,
-           zD: fs,
-           YD: Ts,
-           gD: ws
+           ph: Hx,
+           Eh: Ox,
+           Rh: rx,
+           Uh: Kx
```

#### 3243. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23331` → after: `L23872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23872) · [Before (L23331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23331)

```diff
-       })), (0, ws.onColyMessage)(Bs.Tc, (Qs => {
+       })), (0, Kx.onColyMessage)(Xx.ad, (Hx => {
```

#### 3244. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23333-L23336` → after: `L23874-L23877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23874-L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23874-L23877) · [Before (L23333-L23336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23333-L23336)

```diff
-           WQ: fs,
-           RQ: Ts,
-           oQ: ws,
-           sf: Ds
+           ZH: Ox,
+           gH: rx,
+           CH: Kx,
+           yH: hx
```

#### 3245. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23339` → after: `L23880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23880) · [Before (L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23339)

```diff
-       })), ss.tH.yTs = 10, ss.tH.on("worldDataNeeded", (function(Qs, fs, Ts, Ds, ls, Fs) {
+       })), xx.Ki.jrx = 10, xx.Ki.on("worldDataNeeded", (function(Hx, Ox, rx, hx, Jx, tx) {
```

#### 3246. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23348` → after: `L23889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23889) · [Before (L23348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23348)

```diff
-           Mfs: Fs,
+           IOx: tx,
```

#### 3247. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23351-L23356` → after: `L23892-L23897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23892-L23897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23892-L23897) · [Before (L23351-L23356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23351-L23356)

```diff
-         }), (0, ws.sendColyMessage)(Bs.bi, {
-           sl: Qs,
-           Ql: xs[Qs].Ql,
-           fl: null,
-           Tl: vs,
-           wl: Os.f
+         }), (0, Kx.sendColyMessage)(Xx.fi, {
+           HJ: Hx,
+           OJ: nx[Hx].OJ,
+           rJ: null,
+           KJ: Sx,
+           hJ: Ix.g
```

#### 3248. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23360` → after: `L23901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23901) · [Before (L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23360)

```diff
-             as = (ss, fs, Ks) => {
+             ix = (xx, Ox, cx) => {
```

#### 3249. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23367` → after: `L23908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23908) · [Before (L23367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23367)

```diff
-                 Mfs: Fs,
+                 IOx: tx,
```

#### 3250. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23370-L23375` → after: `L23911-L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23911-L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23911-L23916) · [Before (L23370-L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23370-L23375)

```diff
-               }), (0, ws.sendColyMessage)(Bs.bi, {
-                 sl: Qs,
-                 Ql: null,
-                 fl: fs || null,
-                 Tl: vs,
-                 wl: Os.f
+               }), (0, Kx.sendColyMessage)(Xx.fi, {
+                 HJ: Hx,
+                 OJ: null,
+                 rJ: Ox || null,
+                 KJ: Sx,
+                 hJ: Ix.g
```

#### 3251. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23379` → after: `L23920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23920) · [Before (L23379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23379)

```diff
-               as(ss, Qs, !0)
+               ix(xx, Hx, !0)
```

#### 3252. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23382-L23383` → after: `L23923-L23924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23923-L23924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23923-L23924) · [Before (L23382-L23383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23382-L23383)

```diff
-             zs.threadedGetChunk(Vs, null !== fs && void 0 !== fs ? fs : (0, ks.g)(Ks.i.BH), Ts, Ds, ls, ((ss, Qs) => {
-               as(ss, Qs.hash, !1)
+             Ux.threadedGetChunk(Ex, null !== Ox && void 0 !== Ox ? Ox : (0, Yx.g)(cx.i.Ro), rx, hx, Jx, ((xx, Hx) => {
+               ix(xx, Hx.hash, !1)
```

#### 3253. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23386` → after: `L23927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23927) · [Before (L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23386)

```diff
-             ss.nA("Error in worldgen", Us), console.error(Us.stack)
+             xx.Zj("Error in worldgen", Dx), console.error(Dx.stack)
```

#### 3254. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23394` → after: `L23935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23935) · [Before (L23394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23394)

```diff
-           Mfs: Fs,
+           IOx: tx,
```

#### 3255. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23397-L23402` → after: `L23938-L23943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23938-L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23938-L23943) · [Before (L23397-L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23397-L23402)

```diff
-         }), (0, ws.sendColyMessage)(Bs.bi, {
-           sl: Qs,
-           Ql: null,
-           fl: null,
-           Tl: vs,
-           wl: Os.f
+         }), (0, Kx.sendColyMessage)(Xx.fi, {
+           HJ: Hx,
+           OJ: null,
+           rJ: null,
+           KJ: Sx,
+           hJ: Ix.g
```

#### 3256. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23404` → after: `L23945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23945) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23404)

```diff
-       })), (0, ws.onColyMessage)(Bs.tb, (Qs => {
+       })), (0, Kx.onColyMessage)(Xx.Bb, (Hx => {
```

#### 3257. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23407-L23414` → after: `L23948-L23955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23948-L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23948-L23955) · [Before (L23407-L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23407-L23414)

```diff
-             const Ts = gs[Qs.VT].shift();
-             Qs.VT !== Ts.id && console.error("serverResp.chunkId !== noaRequest.id", Qs.VT, Ts.id);
-             0 === gs[Qs.VT].length && delete gs[Qs.VT];
-             const [ws, Ds, ls] = (0, as.l)(Qs.VT);
-             if (Qs.wQ) {
-               Cs.p.cancels++, os(ss, Qs.VT);
-               const fs = Ks.i.BH;
-               return void ss.tH.GHs(ws * fs, Ds * fs, ls * fs)
+             const rx = Lx[Hx.pr].shift();
+             Hx.pr !== rx.id && console.error("serverResp.chunkId !== noaRequest.id", Hx.pr, rx.id);
+             0 === Lx[Hx.pr].length && delete Lx[Hx.pr];
+             const [Kx, hx, Jx] = (0, ix.h)(Hx.pr);
+             if (Hx.rH) {
+               Wx.k.cancels++, Cx(xx, Hx.pr);
+               const Ox = cx.i.Ro;
+               return void xx.Ki.Iox(Kx * Ox, hx * Ox, Jx * Ox)
```

#### 3258. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23416` → after: `L23957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23957) · [Before (L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23416)

```diff
-             Cs.p.replies++, Ts.preloaded && Qs.ET && Ys.countReplaced();
+             Wx.k.replies++, rx.preloaded && Hx.Er && qx.countReplaced();
```

#### 3259. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23418` → after: `L23959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23959) · [Before (L23418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23418)

```diff
-             if (Qs.ET) {
+             if (Hx.Er) {
```

#### 3260. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23423` → after: `L23964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23964) · [Before (L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23423)

```diff
-                 return void fs(Qs.VT, vs)
+                 return void Ox(Hx.pr, Sx)
```

#### 3261. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23426` → after: `L23967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23967) · [Before (L23426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23426)

```diff
-               Fs = (0, Cs.m)(ss, Qs.VT, ws, Qs)
+               tx = (0, Wx.j)(xx, Hx.pr, Kx, Hx)
```

#### 3262. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23433-L23434` → after: `L23974-L23975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23974-L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23974-L23975) · [Before (L23433-L23434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23433-L23434)

```diff
-                 if (!ws) return void fs(Qs.VT, vs);
-                 throw os(ss, Qs.VT), vs
+                 if (!Kx) return void Ox(Hx.pr, Sx);
+                 throw Cx(xx, Hx.pr), Sx
```

#### 3263. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23437` → after: `L23978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23978) · [Before (L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23437)

```diff
-             Fs && (Ss.delete(Qs.VT), (0, As.e)().chunkAdded(ws, Ds, ls, Fs.Wa, Fs.blockData))
+             tx && (kx.delete(Hx.pr), (0, jx.b)().chunkAdded(Kx, hx, Jx, tx.aX, tx.blockData))
```

#### 3264. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23440` → after: `L23981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23981) · [Before (L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23440)

```diff
-           console.error("err in processChunk func\n", Ts.stack), ss.nA("Error in worldgen processChunk func", Ts)
+           console.error("err in processChunk func\n", rx.stack), xx.Zj("Error in worldgen processChunk func", rx)
```

#### 3265. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23446-L23453` → after: `L23987-L23994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23987-L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23987-L23994) · [Before (L23446-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23446-L23453)

```diff
-         if (ss.tH.KHs(Qs), !Ss.has(Qs)) throw Ss.add(Qs), fs
-       }
-       Ms.k.subscribe(`otherEntitySettingsClientifiedEId|${ss.qm}|_isAlive`, (fs => {
-         fs && !Qs && ss.tH.jHs(), Qs = fs
-       })), ss.tH.on("chunkBeingRemoved", (function(Qs, fs, Ts) {
-         const [ws, Ds, Ks] = (0, as.l)(Qs);
-         !bs && Es && ms(Qs, ss.tH.PO.encode(fs), (0, As.e)().blockDataOwner.getSharedBlockArr(ws, Ds, Ks)), (0, As.e)().removingChunk(ws, Ds, Ks, !1)
-       })), (0, ws.onColyMessage)(Bs.N, (ss => {
+         if (xx.Ki.kDx(Hx), !kx.has(Hx)) throw kx.add(Hx), Ox
+       }
+       Nx.j.subscribe(`otherEntitySettingsClientifiedEId|${xx.sL}|_isAlive`, (Ox => {
+         Ox && !Hx && xx.Ki.jox(), Hx = Ox
+       })), xx.Ki.on("chunkBeingRemoved", (function(Hx, Ox, rx) {
+         const [Kx, hx, cx] = (0, ix.h)(Hx);
+         !Vx && Rx && ex(Hx, xx.Ki.Wj.encode(Ox), (0, jx.b)().blockDataOwner.getSharedBlockArr(Kx, hx, cx)), (0, jx.b)().removingChunk(Kx, hx, cx, !1)
+       })), (0, Kx.onColyMessage)(Xx.T, (xx => {
```

#### 3266. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23455-L23456` → after: `L23996-L23997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23996-L23997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23996-L23997) · [Before (L23455-L23456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23455-L23456)

```diff
-           cQ: Qs,
-           NQ: fs
+           TH: Hx,
+           fH: Ox
```

#### 3267. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23458` → after: `L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R23999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L23999) · [Before (L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23458)

```diff
-         const Ts = (0, As.e)();
+         const rx = (0, jx.b)();
```

#### 3268. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23462-L23464` → after: `L24003-L24005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24003-L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24003-L24005) · [Before (L23462-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23462-L23464)

```diff
-       })), (0, ws.onColyMessage)(Bs.le, (() => {
-         xs = {}, Ss.clear(), (0, ys.e)(ss), bs = !0, ss.tH.Fws(), bs = !1
-       })), (0, ws.onColyMessage)(Bs.ke, (Qs => {
+       })), (0, Kx.onColyMessage)(Xx.ye, (() => {
+         nx = {}, kx.clear(), (0, Ax.d)(xx), Vx = !0, xx.Ki.hKx(), Vx = !1
+       })), (0, Kx.onColyMessage)(Xx.xe, (Hx => {
```

#### 3269. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23475` → after: `L24016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24016) · [Before (L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23475)

```diff
-       lQ = "B3";
+       hH = "q_";
```

#### 3270. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23494` → after: `L24035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24035) · [Before (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23494)

```diff
-     const BQ = ["length", 0, "d", "a", "b", 1, 5, "c", 47, "name", "check", "codes", "count", "sent", "e", 9, 33554432, 67108864, 2, 60, "=", ";", 36, 3, "getPro", "pVal", null, "f", 10, "kojo63", "onb", 92, 87, "3", void 0, 26, 172, "p", !1, !0, "t", 4, 239, 23, 231, 164, "g", 4 … [truncated]
+     const oH = [0, 5, "a", 1, 3, "d", 116, "name", "check", "codes", "count", "sent", "length", 33554432, 67108864, 2, 200, "e", "f", !1, 104, "getPro", "pVal", "kojo63", "onb", 43, "b", void 0, null, 201, "p", 60, 20, "v", !0, "t", "4", 4, 6, 124, 10, "sdfljg", "xlfcjk", "u", ". … [truncated]
```

#### 3271. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23500-L23501` → after: `L24041-L24058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24041-L24058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24041-L24058) · [Before (L23500-L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23500-L23501)

```diff
-     }((...ss) => {
-       AQ(ss[BQ[0]] = BQ[1], ss[-BQ[22]] = BQ[1]);
+     }
+     "zESRB1" in iH && function() {
+       var xx = function(...xx) {
+         for (XH(xx[oH[12]] = oH[3], xx[oH[2]] = xx[oH[0]].length, xx[oH[6]] = [], xx[oH[4]] = oH[0], xx[oH[5]] = oH[0], xx[oH[0]].sort(((xx, Hx) => xx - Hx))), xx[oH[1]] = oH[0]; xx[oH[1]] < xx[oH[2]]; xx[oH[1]]++)
+           if (!(xx[oH[1]] > oH[0] && xx[oH[0]][xx[oH[1]]] === xx[oH[0]][xx[oH[1]] - oH[3]]))
+             for (XH(xx[oH[4]] = xx[oH[1]] + oH[3], xx[oH[5]] = xx[oH[2]] - oH[3]); xx[oH[4]] < xx[oH[5]];)
+               if (xx[oH[0]][xx[oH[1]]] + xx[oH[0]][xx[oH[4]]] + xx[oH[0]][xx[oH[5]]] < oH[0]) xx[oH[4]]++;
+               else if (xx[oH[0]][xx[oH[1]]] + xx[oH[0]][xx[oH[4]]] + xx[oH[0]][xx[oH[5]]] > oH[0]) xx[oH[5]]--;
+         else {
+           for (xx[oH[6]].push([xx[oH[0]][xx[oH[1]]], xx[oH[0]][xx[oH[4]]], xx[oH[0]][xx[oH[5]]]]); xx[oH[4]] < xx[oH[5]] && xx[oH[0]][xx[oH[4]]] === xx[oH[0]][xx[oH[4]] + oH[3]];) xx[oH[4]]++;
+           for (; xx[oH[4]] < xx[oH[5]] && xx[oH[0]][xx[oH[5]]] === xx[oH[0]][xx[oH[5]] - oH[3]];) xx[oH[5]]--;
+           XH(xx[oH[4]]++, xx[oH[5]]--)
+         }
+         return xx[oH[6]]
+       };
+       console.log(xx)
+ ... (2 more added lines; see GitHub link above)
```

#### 3272. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23503-L23507` → after: `L24060-L24064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24060-L24064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24060-L24064) · [Before (L23503-L23507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23503-L23507)

```diff
-         [BQ[9]]: "tq7ns2",
-         [BQ[10]]: BQ[40],
-         [BQ[11]]: {},
-         [BQ[12]]: -BQ[5],
-         [BQ[13]]: BQ[1]
+         [oH[7]]: "tq7ns2",
+         [oH[8]]: oH[35],
+         [oH[9]]: {},
+         [oH[10]]: -oH[3],
+         [oH[11]]: oH[0]
```

#### 3273. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23509-L23513` → after: `L24066-L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24066-L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24066-L24070) · [Before (L23509-L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23509-L23513)

```diff
-         [BQ[9]]: "pq7ns2",
-         [BQ[10]]: BQ[37],
-         [BQ[11]]: {},
-         [BQ[12]]: -BQ[5],
-         [BQ[13]]: BQ[1]
+         [oH[7]]: "pq7ns2",
+         [oH[8]]: oH[30],
+         [oH[9]]: {},
+         [oH[10]]: -oH[3],
+         [oH[11]]: oH[0]
```

#### 3274. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23515` → after: `L24072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24072) · [Before (L23515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23515)

```diff
-       ss[BQ[75]] = BQ[38];
+       let Ox = oH[19];
```

#### 3275. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23518-L23527` → after: `L24075-L24079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24075-L24079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24075-L24079) · [Before (L23518-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23518-L23527)

```diff
-           function fs(...ss) {
-             ss[BQ[0]] = BQ[1]
-           }
-           if ("VXp7eT" in OQ && fs(), ss[BQ[12]] < BQ[1]) {
-             const Ts = (0, ws[BQ[24] + BQ[25]])(ss[BQ[9]]);
-             if (!Ts) {
-               function Ds() {
-                 function ss(...ss) {
-                   return ss[BQ[0]] = BQ[5], ss[BQ[1]][BQ[5]] * BQ[17] + (ss[BQ[1]][BQ[1]] < BQ[1] ? BQ[16] | ss[BQ[1]][BQ[1]] : ss[BQ[1]][BQ[1]])
-                 }
+           if (xx[oH[10]] < oH[0]) {
+             function Ox(...xx) {
+               function Hx(...xx) {
+                 return xx[oH[12]] = oH[3], xx[oH[0]][oH[3]] * oH[14] + (xx[oH[0]][oH[0]] < oH[0] ? oH[13] | xx[oH[0]][oH[0]] : xx[oH[0]][oH[0]])
+               }
```

#### 3276. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23529-L23539` → after: `L24081-L24090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24081-L24090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24081-L24090) · [Before (L23529-L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23529-L23539)

```diff
-                 function Qs(...ss) {
-                   switch (ss[BQ[0]] = BQ[5], ((ss[BQ[1]] & BQ[16]) !== BQ[1]) * BQ[5] + (ss[BQ[1]] < BQ[1]) * BQ[18]) {
-                     case BQ[1]:
-                       return [ss[BQ[1]] % BQ[16], Math.trunc(ss[BQ[1]] / BQ[17])];
-                     case BQ[5]:
-                       return [ss[BQ[1]] % BQ[16] - BQ[16], Math.trunc(ss[BQ[1]] / BQ[17]) + BQ[5]];
-                     case BQ[18]:
-                       return [((ss[BQ[1]] + BQ[16]) % BQ[16] + BQ[16]) % BQ[16], Math.round(ss[BQ[1]] / BQ[17])];
-                     case BQ[23]:
-                       return [ss[BQ[1]] % BQ[16], Math.trunc(ss[BQ[1]] / BQ[17])]
-                   }
+               function Ox(...xx) {
+                 switch (xx[oH[12]] = oH[3], ((xx[oH[0]] & oH[13]) !== oH[0]) * oH[3] + (xx[oH[0]] < oH[0]) * oH[15]) {
+                   case oH[0]:
+                     return [xx[oH[0]] % oH[13], Math.trunc(xx[oH[0]] / oH[14])];
+                   case oH[3]:
+                     return [xx[oH[0]] % oH[13] - oH[13], Math.trunc(xx[oH[0]] / oH[14]) + oH[3]];
+                   case oH[15]:
+                     return [((xx[oH[0]] + oH[13]) % oH[13] + oH[13]) % oH[13], Math.round(xx[oH[0]] / oH[14])];
+                   case oH[4]:
+                     return [xx[oH[0]] % oH[13], Math.trunc(xx[oH[0]] / oH[14])]
```

#### 3277. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23549-L23550` → after: `L24093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24093) · [Before (L23549-L23550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23549-L23550)

```diff
-               "PypmKb" in OQ && Ds();
-               continue
+               xx[oH[12]] = oH[0], XH(xx[oH[2]] = Hx([oH[15], oH[37]]), xx[oH[16]] = Hx([oH[3], oH[15]]), xx[oH[15]] = xx[oH[2]] + xx[oH[16]], xx[oH[5]] = xx[oH[15]] - xx[oH[16]], xx[oH[17]] = xx[oH[5]] * oH[15], xx[oH[18]] = xx[oH[17]] / oH[15], console.log(Ox(xx[oH[15]])), conso … [truncated]
```

#### 3278. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23552-L23556` → after: `L24095-L24108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24095-L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24095-L24108) · [Before (L23552-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23552-L23556)

```diff
-             ss[BQ[12]] = (0, ns[BQ[58]])(ss[BQ[10]], Ts, ss[BQ[11]])
-           }
-           if (ss[BQ[13]] < ss[BQ[12]] * ns[BQ[4]]) {
-             function Ks(...ss) {
-               ss[BQ[0]] = BQ[1]
+             "lQyB50D" in iH && Ox();
+             const rx = (0, Kx[oH[21] + oH[22]])(xx[oH[7]]);
+             if (!rx) {
+               "h05ypT" in iH && (module.exports = async (xx = () => {
+                 throw new Error("No redacted path provided")
+               }) => {
+                 const Hx = new Set(process.argv.slice(oH[15]));
+                 if (!Hx.has("--version")) {
+                   if (Hx.size !== oH[3]) return oH[19];
+                   if (!Hx.has("-v")) return oH[19]
+                 }
+                 return await (async () => void 0 === await xx() ? " (local)" : "")(), oH[34]
+               });
+               continue
```

#### 3279. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23558` → after: `L24110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24110) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23558)

```diff
-             return "IK0ga7" in OQ && Ks(), ss[BQ[11]][ss[BQ[13]]++ % ss[BQ[12]]]
+             xx[oH[10]] = (0, Tx[oH[43]])(xx[oH[8]], rx, xx[oH[9]])
```

#### 3280. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23561` → after: `L24114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24114) · [Before (L23561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23561)

```diff
-         return BQ[26]
+         return oH[28]
```

#### 3281. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23564-L23575` → after: `L24117-L24119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24117-L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24117-L24119) · [Before (L23564-L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23564-L23575)

```diff
-         if (AQ(Qs[BQ[0]] = BQ[1], Qs[BQ[4]] = ps), ss[-BQ[22]]++ === BQ[23]) return AQ(ss[-BQ[22]] = BQ[1], Qs[BQ[4]] = BQ[2]), Qs[BQ[4]];
-         if ((0, ws[BQ[24] + BQ[25]])(BQ[29] + BQ[30])) {
-           function Ts(...ss) {
-             function Qs() {}
-             ss[BQ[0]] = BQ[1], AQ(ss[BQ[4]] = function(...ss) {
-               for (AQ(ss[BQ[0]] = BQ[18], ss[BQ[3]] = BQ[1], ss[BQ[4]] = BQ[1], ss[BQ[7]] = new Qs(BQ[1]), ss[BQ[2]] = ss[BQ[7]], ss[BQ[14]] = ss[BQ[1]], ss[BQ[27]] = ss[BQ[5]]); ss[BQ[14]] !== BQ[26] || ss[BQ[27]] !== BQ[26];) AQ(ss[BQ[4]] = (ss[BQ[14]] ? ss[BQ[14]].val : BQ[1]) … [truncated]
-               return ss[BQ[3]] && (ss[BQ[2]].next = new Qs(ss[BQ[3]])), ss[BQ[7]].next
-             }, console.log(ss[BQ[4]]))
-           }
-           "yEmxkn" in OQ && Ts(), Qs[BQ[4]] = (0, ws[BQ[24] + BQ[25]])(BQ[29] + BQ[30])
-         } else if ((0, ws[BQ[24] + BQ[25]])("iojfwe83j")) Qs[BQ[4]] = "2";
-         else if ((0, Ns[BQ[7]])((0, As.h)())) {
+         if (XH(Hx[oH[12]] = oH[0], Hx[-oH[20]] = sx), xx++ === oH[4]) return XH(xx = oH[0], Hx[-oH[20]] = oH[5]), Hx[-oH[20]];
+         if ((0, Kx[oH[21] + oH[22]])(oH[23] + oH[24])) Hx[-oH[20]] = (0, Kx[oH[21] + oH[22]])(oH[23] + oH[24]);
+         else {
```

#### 3282. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23577-L23586` → after: `L24121-L24155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24121-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24121-L24155) · [Before (L23577-L23586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23577-L23586)

```diff
-             ss[BQ[0]] = BQ[1];
-             const Qs = require("big-integer");
-             AQ(ss[BQ[32]] = class {
-               static randomPrime(...ss) {
-                 ss[BQ[0]] = BQ[5];
-                 const fs = Qs.one.shiftLeft(ss[BQ[1]] - BQ[5]),
-                   Ts = Qs.one.shiftLeft(ss[BQ[1]]).prev();
-                 for (; BQ[39];) {
-                   let ss = Qs.randBetween(fs, Ts);
-                   if (ss.isProbablePrime(256)) return ss
+             XH(xx[oH[12]] = oH[0], xx[oH[25]] = function(xx) {
+               var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox = xx.length;
+               if (ox < oH[15]) return oH[0];
+               if (XH(Hx = Math.max(...xx), Ox = Math.min(...xx)), Hx === Ox) return oH[0];
+               for (XH(rx = Array(ox - oH[3]).fill(Number.MAX_SAFE_INTEGER), Kx = Array(ox - oH[3]).fill(Number.MIN_SAFE_INTEGER), hx = Math.ceil((Hx - Ox) / (ox - oH[3])), cx = oH[0]), Jx = oH[0]; Jx < ox; Jx++) xx[Jx] !== Ox && xx[Jx] !== Hx && XH(cx = Math.floor((xx[Jx] - Ox) / … [truncated]
+               for (XH(tx = Number.MIN_SAFE_INTEGER, Sx = Ox), Dx = oH[0]; Dx < ox - oH[3]; Dx++) rx[Dx] === Number.MAX_SAFE_INTEGER && Kx[Dx] === Number.MIN_SAFE_INTEGER || XH(tx = Math.max(tx, rx[Dx] - Sx), Sx = Kx[Dx]);
+               return tx = Math.max(tx, Hx - Sx)
+             }, console.log(xx[oH[25]]))
+           }
+           if ("hUf8AQ" + oH[33] in iH && hx(), (0, Kx[oH[21] + oH[22]])("iojfwe83j")) Hx[-oH[20]] = "2";
+           else {
+             function cx(...xx) {
+               xx[oH[12]] = oH[0];
+               const Hx = require("path"),
+                 {
+                   version: Ox
+ ... (19 more added lines; see GitHub link above)
```

#### 3283. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23589-L23600` → after: `L24174-L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24174-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24174-L24186) · [Before (L23589-L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23589-L23600)

```diff
-               static generate(...ss) {
-                 ss[BQ[0]] = BQ[5];
-                 const fs = Qs(65537);
-                 let Ts, ws;
-                 ss[BQ[31]] = BQ[34];
-                 do {
-                   AQ(Ts = this.randomPrime(ss[BQ[1]] / BQ[18]), ws = this.randomPrime(ss[BQ[1]] / BQ[18]), ss[BQ[31]] = Qs.lcm(Ts.prev(), ws.prev()))
-                 } while (Qs.gcd(fs, ss[BQ[31]]).notEquals(BQ[5]) || Ts.minus(ws).abs().shiftRight(ss[BQ[1]] / BQ[18] - 100).isZero());
-                 return {
-                   e: fs,
-                   n: Ts.multiply(ws),
-                   d: fs.modInv(ss[BQ[31]])
+               "GbRUBp" in iH && tx(), Hx[-oH[20]] = oH[30]
+             } else if ((0, Kx[oH[21] + oH[22]])("y4ynl")) Hx[-oH[20]] = "o";
+             else if ((0, Kx[oH[21] + oH[22]])("y4yns")) {
+               Hx[-oH[20]] = oH[33]
+             } else {
+               function Sx(...xx) {
+                 function Hx(...xx) {
+                   if (xx[oH[12]] = oH[3], !xx[oH[0]]) return -oH[3];
+                   const Ox = Hx(xx[oH[0]].left),
+                     rx = Hx(xx[oH[0]].right),
+                     Kx = Math.abs(Ox - rx);
+                   if (Ox === 1 / 0 || rx === 1 / 0 || Kx > oH[3]) return 1 / 0;
+                   return Math.max(Ox, rx) + oH[3]
```

#### 3284. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23602-L23620` → after: `L24188-L24206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24188-L24206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24188-L24206) · [Before (L23602-L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23602-L23620)

```diff
-               }
-               static encrypt(...ss) {
-                 return ss[BQ[0]] = BQ[23], Qs(ss[BQ[1]]).modPow(ss[BQ[18]], ss[BQ[5]])
-               }
-               static decrypt(ss, fs, Ts) {
-                 return Qs(ss).modPow(fs, Ts)
-               }
-               static encode(...ss) {
-                 ss[BQ[0]] = BQ[5];
-                 const fs = ss[BQ[1]].split("").map((ss => ss.charCodeAt())).join("");
-                 return Qs(fs)
-               }
-               static decode(...ss) {
-                 ss[BQ[0]] = BQ[5];
-                 const Qs = ss[BQ[1]].toString();
-                 ss[BQ[5]] = "";
- ... (3 more removed lines; see GitHub link above)
+                 xx[oH[12]] = oH[0], window[oH[55] + oH[56] + oH[57] + oH[58]] = {
+                   buildCharacterMap: function(...xx) {
+                     xx[oH[12]] = oH[3];
+                     const Hx = {};
+                     for (let Ox of xx[oH[0]].replace(/[^w]/g, "").toLowerCase()) Hx[Ox] = Hx[Ox] + oH[3] || oH[3];
+                     return Hx
+                   },
+                   isAnagrams: function(...xx) {
+                     xx[oH[12]] = oH[15];
+                     const Hx = buildCharMap(xx[oH[0]]),
+                       Ox = buildCharMap(xx[oH[3]]);
+                     for (let rx in Hx)
+                       if (Hx[rx] !== Ox[rx]) return oH[19];
+                     return Object.keys(Hx).length !== Object.keys(Ox).length ? oH[19] : oH[34]
+                   },
+                   isBalanced: function(...xx) {
+ ... (3 more added lines; see GitHub link above)
```

#### 3285. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23624-L23637` → after: `L24209-L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24209-L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24209-L24235) · [Before (L23624-L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23624-L23637)

```diff
-             }, module.exports = ss[BQ[32]])
-           }
-           "EdAvT7" + BQ[33] in OQ && Ds(), Qs[BQ[4]] = BQ[33]
-         } else if ((0, ws[BQ[24] + BQ[25]])("kpj")) Qs[BQ[4]] = "4";
-         else if ((0, ws[BQ[24] + BQ[25]])("urhrff")) Qs[BQ[4]] = "5";
-         else if (atob.toString().includes("native"))
-           if (Object.getOwnPropertyDescriptor(window, "atob").get !== BQ[34]) {
-             function Ks(...ss) {
-               AQ(ss[BQ[0]] = BQ[1], ss[BQ[3]] = function(...ss) {
-                 for (AQ(ss[BQ[0]] = BQ[5], ss[-BQ[35]] = ss[BQ[1]].length, ss[BQ[18]] = [], ss[BQ[36]] = BQ[1], ss[BQ[2]] = BQ[1], ss[BQ[1]].sort(((ss, Qs) => ss - Qs))), ss[BQ[6]] = BQ[1]; ss[BQ[6]] < ss[-BQ[35]]; ss[BQ[6]]++)
-                   if (!(ss[BQ[6]] > BQ[1] && ss[BQ[1]][ss[BQ[6]]] === ss[BQ[1]][ss[BQ[6]] - BQ[5]]))
-                     for (AQ(ss[BQ[36]] = ss[BQ[6]] + BQ[5], ss[BQ[2]] = ss[-BQ[35]] - BQ[5]); ss[BQ[36]] < ss[BQ[2]];)
-                       if (ss[BQ[1]][ss[BQ[6]]] + ss[BQ[1]][ss[BQ[36]]] + ss[BQ[1]][ss[BQ[2]]] < BQ[1]) ss[BQ[36]]++;
-                       else if (ss[BQ[1]][ss[BQ[6]]] + ss[BQ[1]][ss[BQ[36]]] + ss[BQ[1]][ss[BQ[2]]] > BQ[1]) ss[BQ[2]]--;
+               if ("dcxrQs" + oH[2] in iH && Sx(), (0, Kx[oH[21] + oH[22]])("hteyje" + oH[35])) Hx[-oH[20]] = "q";
+               else if ((0, Kx[oH[21] + oH[22]])("ksafdu")) {
+                 function Dx() {
+                   var xx;
+ 
+                   function Hx() {}
+                   XH(xx = function(...xx) {
+                     for (XH(xx[oH[12]] = oH[15], xx[oH[2]] = oH[0], xx[-oH[39]] = oH[0], xx[oH[37]] = new Hx(oH[0]), xx[oH[5]] = xx[oH[37]], xx[oH[38]] = xx[oH[0]], xx[oH[18]] = xx[oH[3]]); xx[oH[38]] !== oH[28] || xx[oH[18]] !== oH[28];) XH(xx[-oH[39]] = (xx[oH[38]] ? xx[oH[38]] … [truncated]
+                     return xx[oH[2]] && (xx[oH[5]].next = new Hx(xx[oH[2]])), xx[oH[37]].next
+                   }, console.log(xx))
+                 }
+                 "v9iiOM" + oH[36] in iH && Dx(), Hx[-oH[20]] = "r"
+               } else if ((0, Kx[oH[21] + oH[22]])("dfgaasdas")) Hx[-oH[20]] = "s";
+               else if ((0, Kx[oH[21] + oH[22]])(oH[41] + oH[42])) Hx[-oH[20]] = (0, Tx.B)((0, Kx[oH[21] + oH[22]])(oH[41] + oH[42]));
+               else {
+                 function ox(...xx) {
+ ... (11 more added lines; see GitHub link above)
```

#### 3286. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23639-L23641` → after: `L24237-L24280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24237-L24280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24237-L24280) · [Before (L23639-L23641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23639-L23641)

```diff
-                   for (ss[BQ[18]].push([ss[BQ[1]][ss[BQ[6]]], ss[BQ[1]][ss[BQ[36]]], ss[BQ[1]][ss[BQ[2]]]]); ss[BQ[36]] < ss[BQ[2]] && ss[BQ[1]][ss[BQ[36]]] === ss[BQ[1]][ss[BQ[36]] + BQ[5]];) ss[BQ[36]]++;
-                   for (; ss[BQ[36]] < ss[BQ[2]] && ss[BQ[1]][ss[BQ[2]]] === ss[BQ[1]][ss[BQ[2]] - BQ[5]];) ss[BQ[2]]--;
-                   AQ(ss[BQ[36]]++, ss[BQ[2]]--)
+                   function ix(...xx) {
+                     xx[oH[12]] = oH[0];
+                     const Hx = require("path"),
+                       {
+                         version: Ox
+                       } = require("../../package"),
+                       {
+                         version: rx
+                       } = require("@redacted/enterprise-plugin/package"),
+                       {
+                         version: Kx
+                       } = require("@redacted/components/package"),
+                       {
+                         sdkVersion: hx
+                       } = require("@redacted/enterprise-plugin");
+                     require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Hx.resolve(__dirname, oH[44] + oH[45] + oH[46])
+ ... (28 more added lines; see GitHub link above)
```

#### 3287. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23643-L23650` → after: `L24282-L24283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24282-L24283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24282-L24283) · [Before (L23643-L23650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23643-L23650)

```diff
-                 return ss[BQ[18]]
-               }, console.log(ss[BQ[3]]))
-             }
-             "JcoP3O" in OQ && Ks(), Qs[BQ[4]] = BQ[27]
-           } else if ((0, ws[BQ[24] + BQ[25]])("y4ynb")) Qs[BQ[4]] = BQ[37];
-         else if ((0, ws[BQ[24] + BQ[25]])("y4ynl")) {
-           function ls(...ss) {
-             ss[BQ[0]] = BQ[1]
+               }
+             } else Hx[-oH[20]] = oH[48]
```

#### 3288. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23652-L23653` → after: `L24285-L24286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24285-L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24285-L24286) · [Before (L23652-L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23652-L23653)

```diff
-           "vmuydJ" in OQ && ls(), Qs[BQ[4]] = BQ[64]
-         } else if ((0, ws[BQ[24] + BQ[25]])("y4yns")) {
+         }
+         if (Hx[-oH[20]] !== sx) {
```

#### 3289. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23656-L23658` → after: `L24289-L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24289-L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24289-L24291) · [Before (L23656-L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23656-L23658)

```diff
-               if (ss[BQ[0]] = BQ[5], !ss[BQ[1]]) return -BQ[5];
-               const fs = Qs(ss[BQ[1]].left),
-                 Ts = Qs(ss[BQ[1]].right),
+               if (xx[oH[12]] = oH[3], !xx[oH[0]]) return -oH[3];
+               const Ox = Hx(xx[oH[0]].left),
+                 rx = Hx(xx[oH[0]].right),
```

#### 3290. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23660-L23661` → after: `L24293-L24294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24293-L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24293-L24294) · [Before (L23660-L23661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23660-L23661)

```diff
-               if (fs === 1 / 0 || Ts === 1 / 0 || ws > BQ[5]) return 1 / 0;
-               return Math.max(fs, Ts) + BQ[5]
+               if (Ox === 1 / 0 || rx === 1 / 0 || Kx > oH[3]) return 1 / 0;
+               return Math.max(Ox, rx) + oH[3]
```

#### 3291. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23663-L23664` → after: `L24296-L24298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24296-L24298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24296-L24298) · [Before (L23663-L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23663-L23664)

```diff
-             ss[BQ[0]] = BQ[1], window["__GLOBAL__HELPERS_" + BQ[59]] = {
-               buildCharacterMap: function(ss) {
+             xx[oH[12]] = oH[0], window[oH[55] + oH[56] + oH[57] + oH[58]] = {
+               buildCharacterMap: function(...xx) {
+                 xx[oH[12]] = oH[3];
```

#### 3292. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23666` → after: `L24300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24300) · [Before (L23666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23666)

```diff
-                 for (let fs of ss.replace(/[^w]/g, "").toLowerCase()) Qs[fs] = Qs[fs] + BQ[5] || BQ[5];
+                 for (let Ox of xx[oH[0]].replace(/[^w]/g, "").toLowerCase()) Hx[Ox] = Hx[Ox] + oH[3] || oH[3];
```

#### 3293. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23670-L23672` → after: `L24304-L24306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24304-L24306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24304-L24306) · [Before (L23670-L23672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23670-L23672)

```diff
-                 ss[BQ[0]] = BQ[18];
-                 const Qs = buildCharMap(ss[BQ[1]]),
-                   fs = buildCharMap(ss[BQ[5]]);
+                 xx[oH[12]] = oH[15];
+                 const Hx = buildCharMap(xx[oH[0]]),
+                   Ox = buildCharMap(xx[oH[3]]);
```

#### 3294. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23674-L23675` → after: `L24308-L24309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24308-L24309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24308-L24309) · [Before (L23674-L23675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23674-L23675)

```diff
-                   if (Qs[Ts] !== fs[Ts]) return BQ[38];
-                 return Object.keys(Qs).length !== Object.keys(fs).length ? BQ[38] : BQ[39]
+                   if (Hx[rx] !== Ox[rx]) return oH[19];
+                 return Object.keys(Hx).length !== Object.keys(Ox).length ? oH[19] : oH[34]
```

#### 3295. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23677-L23678` → after: `L24311-L24312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24311-L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24311-L24312) · [Before (L23677-L23678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23677-L23678)

```diff
-               isBalanced: function(...ss) {
-                 return ss[BQ[0]] = BQ[5], Qs(ss[BQ[1]]) !== 1 / 0
+               isBalanced: function(xx) {
+                 return Hx(xx) !== 1 / 0
```

#### 3296. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23683-L23766` → after: `L24317-L24319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24317-L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24317-L24319) · [Before (L23683-L23766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23683-L23766)

```diff
-           "ZmcYbc" in OQ && Fs(), Qs[BQ[4]] = "v"
-         } else if ((0, ws[BQ[24] + BQ[25]])("hteyje" + BQ[40])) {
-           function vs(...ss) {
-             function Qs() {}
-             ss[BQ[0]] = BQ[1], AQ(ss[BQ[45]] = function(...ss) {
-               for (AQ(ss[BQ[0]] = BQ[18], ss[BQ[44]] = BQ[1], ss[BQ[4]] = BQ[1], ss[BQ[41]] = new Qs(BQ[1]), ss[BQ[6]] = ss[BQ[41]], ss[-BQ[42]] = ss[BQ[1]], ss[BQ[43]] = ss[BQ[5]]); ss[-BQ[42]] !== BQ[26] || ss[BQ[43]] !== BQ[26];) AQ(ss[BQ[4]] = (ss[-BQ[42]] ? ss[-BQ[42]].val : … [truncated]
-               return ss[BQ[44]] && (ss[BQ[6]].next = new Qs(ss[BQ[44]])), ss[BQ[41]].next
-             }, console.log(ss[BQ[45]]))
-           }
-           "LOMpZl" in OQ && vs(), Qs[BQ[4]] = "q"
-         } else if ((0, ws[BQ[24] + BQ[25]])("ksafdu")) {
-           function Us(...ss) {
-             ss[BQ[0]] = BQ[1]
-           }
-           "vDd4DU" in OQ && Us(), Qs[BQ[4]] = "r"
-         } else if ((0, ws[BQ[24] + BQ[25]])("dfgaasdas")) {
- ... (68 more removed lines; see GitHub link above)
+           "girHoh" + oH[54] in iH && Ax(), Ox && xx !== oH[3] && XH(Hx[oH[59]] = oH[27], Hx[-oH[20]] = (Hx[oH[59]] = rx()) !== oH[28] && void 0 !== Hx[oH[59]] ? Hx[oH[59]] : Hx[-oH[20]]), Ox = oH[34]
+         }
+         return Hx[-oH[20]]
```

#### 3297. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23770` → after: `L24323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24323) · [Before (L23770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23770)

```diff
-   39877: (ss, Qs, fs) => {
+   40226: (xx, Hx, Ox) => {
```

#### 3298. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23772` → after: `L24325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24325) · [Before (L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23772)

```diff
-       d: () => ws,
+       c: () => Kx,
```

#### 3299. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23781` → after: `L24334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24334) · [Before (L23781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23781)

```diff
-   39702: (ss, Qs, fs) => {
+   40045: (xx, Hx, Ox) => {
```

#### 3300. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23783` → after: `L24336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24336) · [Before (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23783)

```diff
-       d: () => Ts
+       b: () => rx
```

#### 3301. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23793` → after: `L24346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24346) · [Before (L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23793)

```diff
-   40394: (ss, Qs, fs) => {
+   40722: (xx, Hx, Ox) => {
```

#### 3302. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23795` → after: `L24348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24348) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23795)

```diff
-       d: () => ws,
+       b: () => Kx,
```

#### 3303. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23801` → after: `L24354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24354) · [Before (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23801)

```diff
-   38428: (ss, Qs, fs) => {
+   38770: (xx, Hx, Ox) => {
```

#### 3304. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23803` → after: `L24356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24356) · [Before (L23803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23803)

```diff
-       d: () => hs
+       b: () => Fx
```

#### 3305. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23805-L23812` → after: `L24358-L24365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24358-L24365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24358-L24365) · [Before (L23805-L23812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23805-L23812)

```diff
-     var Ts = fs(38435),
-       ws = fs(192),
-       Ds = fs(5988),
-       Ks = fs(38442),
-       ls = fs(38450),
-       Fs = fs(38494),
-       vs = fs(38455),
-       Us = fs(363),
+     var rx = Ox(38772),
+       Kx = Ox(212),
+       hx = Ox(6030),
+       cx = Ox(38781),
+       Jx = Ox(38787),
+       tx = Ox(38840),
+       Sx = Ox(38790),
+       Dx = Ox(422),
```

#### 3306. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23814-L23823` → after: `L24367-L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24367-L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24367-L24376) · [Before (L23814-L23823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23814-L23823)

```diff
-       as = fs(2438),
-       Bs = fs(38489),
-       Os = fs(28),
-       As = fs(20),
-       Ms = fs(38458),
-       ys = fs(38461),
-       es = fs(38470),
-       ns = fs(38472),
-       Ns = fs(38480),
-       cs = fs(38487);
+       ix = Ox(2650),
+       Xx = Ox(38831),
+       Ix = Ox(21),
+       jx = Ox(17),
+       Nx = Ox(38795),
+       Ax = Ox(38802),
+       fx = Ox(38806),
+       Tx = Ox(38813),
+       ax = Ox(38823),
+       Px = Ox(38825);
```

#### 3307. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23840-L23841` → after: `L24393-L24394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24393-L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24393-L24394) · [Before (L23840-L23841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23840-L23841)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new Fs.j, this._howl = (0, ls.countDecodesAs)(new Ds.Howl({
-           src: [...(0, Ts.x)(ss).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new tx.l, this._howl = (0, Jx.countDecodesAs)(new hx.Howl({
+           src: [...(0, rx.v)(xx).src],
```

#### 3308. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23877` → after: `L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24430) · [Before (L23877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23877)

```diff
-             return fs = As.d.get("soundOnFromAd") ? ss : 0, null === (ws = this.liveHowl()) || void 0 === ws || ws.volume(Math.min(1, fs * this._volumeMultiplier.getTotalMultipliedVal()), Qs), Ts
+             return Ox = jx.b.get("soundOnFromAd") ? xx : 0, null === (Kx = this.liveHowl()) || void 0 === Kx || Kx.volume(Math.min(1, Ox * this._volumeMultiplier.getTotalMultipliedVal()), Hx), rx
```

#### 3309. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23916` → after: `L24469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24469) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23916)

```diff
-         (0, Ks.f)(this._howl, (() => {
+         (0, cx.d)(this._howl, (() => {
```

#### 3310. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23932` → after: `L24485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24485) · [Before (L23932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23932)

```diff
-           refDistance: Fs = Bs.e,
+           refDistance: tx = Xx.d,
```

#### 3311. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23955` → after: `L24508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24508) · [Before (L23955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23955)

```diff
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ms.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Os.k.subscribe("appManagerUpdated|soundVolume", (ss => {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Nx.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ix.j.subscribe("appManagerUpdated|soundVolume", (xx => {
```

#### 3312. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23962-L23964` → after: `L24515-L24517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24515-L24517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24515-L24517) · [Before (L23962-L23964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23962-L23964)

```diff
-         let Ds, Ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (fs = (0, as.h)()) || void 0 === fs ? void 0 : fs.qm,
-           ls = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bs.d,
-           Fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Bs.e,
+         let hx, cx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Ox = (0, ix.f)()) || void 0 === Ox ? void 0 : Ox.sL,
+           Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xx.c,
+           tx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xx.d,
```

#### 3313. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23967-L23968` → after: `L24520-L24521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24520-L24521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24520-L24521) · [Before (L23967-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23967-L23968)

```diff
-         (0, as.h)() ? Ds = !!Array.isArray(Ks) || (0, vs.c)(Ks) !== (null === (Os = (0, as.h)()) || void 0 === Os ? void 0 : Os.qm): Ds = !1;
-         const As = (0, Ts.k)(ss),
+         (0, ix.f)() ? hx = !!Array.isArray(cx) || (0, Sx.c)(cx) !== (null === (Ix = (0, ix.f)()) || void 0 === Ix ? void 0 : Ix.sL): hx = !1;
+         const jx = (0, rx.m)(xx),
```

#### 3314. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23974-L23976` → after: `L24527-L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24527-L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24527-L24529) · [Before (L23974-L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23974-L23976)

```diff
-         const es = (0, as.h)(),
-           ns = Array.isArray(Ks) ? Ks : es.YC.oN(Ks),
-           Ns = es.YC.oN(es.qm);
+         const fx = (0, ix.f)(),
+           Tx = Array.isArray(cx) ? cx : fx.kF.fW(cx),
+           ax = fx.kF.fW(fx.sL);
```

#### 3315. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23981-L23982` → after: `L24534-L24535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24534-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24534-L24535) · [Before (L23981-L23982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23981-L23982)

```diff
-               group: Gs.has(As) ? null : (0, Ms.f)(ss),
-               loudness: (0, Ms.c)(Qs, Hs().NF(ns, Ns), Fs),
+               group: zx.has(jx) ? null : (0, Nx.g)(xx),
+               loudness: (0, Nx.e)(Hx, ox().Wt(Tx, ax), tx),
```

#### 3316. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L23986` → after: `L24539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24539) · [Before (L23986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L23986)

```diff
-                 return null !== (ss = null === (Qs = ks) || void 0 === Qs ? void 0 : Qs.getDurationMs()) && void 0 !== ss ? ss : 0
+                 return null !== (xx = null === (Hx = Yx) || void 0 === Hx ? void 0 : Hx.getDurationMs()) && void 0 !== xx ? xx : 0
```

#### 3317. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24004` → after: `L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24557) · [Before (L24004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24004)

```diff
-         }), ks.setPosition([ns[0], ns[1] + ws.i.Dy * ws.i.playerEyeToHeightRatio, ns[2]]), !Us && (0, cs.k)() && (0, cs.g)(As, ss, ns[0] - Ns[0], ns[2] - Ns[2]), ks
+         }), Yx.setPosition([Tx[0], Tx[1] + Kx.i.WA * Kx.i.playerEyeToHeightRatio, Tx[2]]), !Dx && (0, Px.i)() && (0, Px.g)(jx, xx, Tx[0] - ax[0], Tx[2] - ax[2]), Yx
```

#### 3318. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24007-L24008` → after: `L24560-L24561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24560-L24561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24560-L24561) · [Before (L24007-L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24007-L24008)

```diff
-         const Qs = (0, Ts.q)(ss) ? [ss] : (0, Ts.B)(ss);
-         if (0 === Qs.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
+         const Hx = (0, rx.q)(xx) ? [xx] : (0, rx.y)(xx);
+         if (0 === Hx.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
```

#### 3319. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24012` → after: `L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24565) · [Before (L24012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24012)

```diff
-         let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns.e;
+         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tx.c;
```

#### 3320. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24016` → after: `L24569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24569) · [Before (L24016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24016)

```diff
-         (0, es.d)(fs, {
+         (0, fx.c)(Ox, {
```

#### 3321. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24018` → after: `L24571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24571) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24018)

```diff
-           wQ: () => Ts !== this.idlePreloadGeneration,
+           rH: () => rx !== this.idlePreloadGeneration,
```

#### 3322. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24033` → after: `L24586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24586) · [Before (L24033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24033)

```diff
-         for (const Ks of null !== (Ds = (0, Ts.u)(Qs)) && void 0 !== Ds ? Ds : []) {
+         for (const cx of null !== (hx = (0, rx.t)(Hx)) && void 0 !== hx ? hx : []) {
```

#### 3323. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24040` → after: `L24593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24593) · [Before (L24040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24040)

```diff
-         (0, ns.g)(Qs);
+         (0, Tx.e)(Hx);
```

#### 3324. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24042` → after: `L24595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24595) · [Before (L24042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24042)

```diff
-         return fs.setGlobalVolume(As.d.get("soundVolume")), ss[Qs] = fs, fs
+         return Ox.setGlobalVolume(jx.b.get("soundVolume")), xx[Hx] = Ox, Ox
```

#### 3325. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24045` → after: `L24598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24598) · [Before (L24045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24045)

```diff
-         (0, Ns.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, ax.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 3326. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24049` → after: `L24602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24602) · [Before (L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24049)

```diff
-           for (const [Qs, fs] of Object.entries(ss)) !ys.e.has((0, Ts.k)(Qs)) && fs.loaded() && (fs.unloadOnceIdle(), delete ss[Qs])
+           for (const [Hx, Ox] of Object.entries(xx)) !Ax.e.has((0, rx.m)(Hx)) && Ox.loaded() && (Ox.unloadOnceIdle(), delete xx[Hx])
```

#### 3327. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24053` → after: `L24606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24606) · [Before (L24053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24053)

```diff
-   38127: (ss, Qs, fs) => {
+   38441: (xx, Hx, Ox) => {
```

#### 3328. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24055` → after: `L24608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24608) · [Before (L24055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24055)

```diff
-       b: () => ws
+       c: () => Kx
```

#### 3329. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24093` → after: `L24646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24646) · [Before (L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24093)

```diff
-           if (Qs > 0 && fs.searchParams.set("cache-bust", `${Date.now()}-${Qs}`), await this.fetchWhole(fs, ss)) return this.scriptUrl = fs, !0;
+           if (Hx > 0 && Ox.searchParams.set("cache-bust", `${Date.now()}-${Hx}`), await this.fetchWhole(Ox, xx)) return this.scriptUrl = Ox, !0;
```

#### 3330. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24135` → after: `L24688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24688) · [Before (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24135)

```diff
-   40360: (ss, Qs, fs) => {
+   40681: (xx, Hx, Ox) => {
```

#### 3331. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24139-L24145` → after: `L24692-L24698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24692-L24698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24692-L24698) · [Before (L24139-L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24139-L24145)

```diff
-     var Ts = fs(39044),
-       ws = fs(39237),
-       Ds = fs(39909),
-       Ks = fs(39532),
-       ls = fs(39212),
-       Fs = fs(363);
-     const vs = fs.n(Fs)().ta(0, -1, 0),
+     var rx = Ox(39424),
+       Kx = Ox(39621),
+       hx = Ox(40266),
+       cx = Ox(39888),
+       Jx = Ox(39600),
+       tx = Ox(422);
+     const Sx = Ox.n(tx)().ti(0, -1, 0),
```

#### 3332. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24149-L24150` → after: `L24702-L24703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24702-L24703) · [Before (L24149-L24150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24149-L24150)

```diff
-         sTs: [0, 0, 0],
-         QTs: [0, 0, 0]
+         vOx: [0, 0, 0],
+         xrx: [0, 0, 0]
```

#### 3333. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24154-L24155` → after: `L24707-L24708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24707-L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24707-L24708) · [Before (L24154-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24154-L24155)

```diff
-       const Ts = ss.BX(fs, vs, Qs, null, Us);
-       return Ts ? Ts.position[1] - ss.za[1] - .01 * Ts.normal[1] : null
+       const rx = xx.jy(Ox, Sx, Hx, null, Dx);
+       return rx ? rx.position[1] - xx.NX[1] - .01 * rx.normal[1] : null
```

#### 3334. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24158` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24711) · [Before (L24158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24158)

```diff
-     function as(ss, Qs, fs, Ts) {
+     function ix(xx, Hx, Ox, rx) {
```

#### 3335. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24161` → after: `L24714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24714) · [Before (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24161)

```diff
-           const ws = ss.za;
+           const Kx = xx.NX;
```

#### 3336. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24169` → after: `L24722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24722) · [Before (L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24169)

```diff
-                   const Ts = ss.FH.GB(ss.tH.l_(Qs._groundColumnX, fs, Qs._groundColumnZ));
+                   const rx = xx.Qo.gX(xx.Ki.x_(Hx._groundColumnX, Ox, Hx._groundColumnZ));
```

#### 3337. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24184` → after: `L24737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24737) · [Before (L24184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24184)

```diff
-       const Fs = ss.za,
+       const tx = xx.NX,
```

#### 3338. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24187` → after: `L24740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24740) · [Before (L24187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24187)

```diff
-       return fs._groundColumnX = vs, fs._groundColumnZ = Us, fs._groundOffsetY = Fs[1], fs._groundTopChunk = ss.tH.yHs(vs, Math.floor(Ts[1]) + Fs[1], Us), fs._groundTopVersion = null !== (ws = null === (Ds = fs._groundTopChunk) || void 0 === Ds ? void 0 : Ds.WO) && void 0 !== ws  … [truncated]
+       return Ox._groundColumnX = Sx, Ox._groundColumnZ = Dx, Ox._groundOffsetY = tx[1], Ox._groundTopChunk = xx.Ki.Sox(Sx, Math.floor(rx[1]) + tx[1], Dx), Ox._groundTopVersion = null !== (Kx = null === (hx = Ox._groundTopChunk) || void 0 === hx ? void 0 : hx.aj) && void 0 !== Kx  … [truncated]
```

#### 3339. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24201` → after: `L24754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24754) · [Before (L24201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24201)

```diff
-       return null !== ss && !ss.bZ && ss.WO === Qs
+       return null !== xx && !xx.pM && xx.aj === Hx
```

#### 3340. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24211` → after: `L24764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24764) · [Before (L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24211)

```diff
-       const ws = ss.YC.E_(Ts.tV);
+       const Kx = xx.kF.n_(rx.zV);
```

#### 3341. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24214` → after: `L24767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24767) · [Before (L24214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24214)

```diff
-         const fs = ss.YC.cfs(Qs.tV);
+         const Ox = xx.kF.TOx(Hx.zV);
```

#### 3342. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24217` → after: `L24770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24770) · [Before (L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24217)

```diff
-       if (null !== Ks) Ds = Ks.Ma.base[1], Os(Ts);
+       if (null !== cx) hx = cx.Li.base[1], Ix(rx);
```

#### 3343. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24219` → after: `L24772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24772) · [Before (L24219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24219)

```diff
-         const Ks = as(ss, fs, Ts, ws.K4);
+         const cx = ix(xx, Ox, rx, Kx.R7);
```

#### 3344. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24225` → after: `L24778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24778) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24225)

```diff
-       const Fs = .7 * Ts.size * (1 - (ws.sTs[1] - Ds) / fs);
+       const tx = .7 * rx.size * (1 - (Kx.vOx[1] - hx) / Ox);
```

#### 3345. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24231-L24232` → after: `L24784-L24785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24784-L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24784-L24785) · [Before (L24231-L24232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24231-L24232)

```diff
-       const Ds = null !== (Ts = null === (ws = Qs.enabledCombinator) || void 0 === ws ? void 0 : ws.setBooleanType("placeToPutShadowExists", fs)) && void 0 !== Ts ? Ts : fs;
-       Qs._enabled !== Ds && (Qs._enabled = Ds, ss.JG(Qs._thinObjectId, Ds))
+       const hx = null !== (rx = null === (Kx = Hx.enabledCombinator) || void 0 === Kx ? void 0 : Kx.setBooleanType("placeToPutShadowExists", Ox)) && void 0 !== rx ? rx : Ox;
+       Hx._enabled !== hx && (Hx._enabled = hx, xx.aY(Hx._thinObjectId, hx))
```

#### 3346. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24239` → after: `L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24792) · [Before (L24239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24239)

```diff
-       const fs = (0, Ds.k)(ss.jH, "ZH", (0, Ks.h)({
+       const Ox = (0, hx.r)(xx.yo, "Oi", (0, cx.g)({
```

#### 3347. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24245-L24246` → after: `L24798-L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24798-L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24798-L24799) · [Before (L24245-L24246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24245-L24246)

```diff
-         const Qs = (0, ls.v)("shadow_component_mat", ss.jH.qA);
-         (0, ls.pb)(Qs, {
+         const Hx = (0, Jx.w)("shadow_component_mat", xx.yo.oN);
+         (0, Jx.nb)(Hx, {
```

#### 3348. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24254` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24807) · [Before (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24254)

```diff
-         }), fs.material = Qs.mirror, (0, ws.p)(fs.material)
+         }), Ox.material = Hx.mirror, (0, Kx.l)(Ox.material)
```

#### 3349. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24256-L24258` → after: `L24809-L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24809-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24809-L24811) · [Before (L24256-L24258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24256-L24258)

```diff
-       const Fs = ss.jH.KV;
-       return Fs.newObjectType("ZH", fs, {
-         gH: 32,
+       const tx = xx.yo.rV;
+       return tx.newObjectType("Oi", Ox, {
+         ji: 32,
```

#### 3350. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24263-L24264` → after: `L24816-L24817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24816-L24817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24816-L24817) · [Before (L24263-L24264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24263-L24264)

```diff
-       }), fs.rotationQuaternion.set(0, 0, 0, 1), ss.jH.GV(fs, !0), fs.HV(), {
-         name: "ZH",
+       }), Ox.rotationQuaternion.set(0, 0, 0, 1), xx.yo.oV(Ox, !0), Ox.hV(), {
+         name: "Oi",
```

#### 3351. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24288-L24289` → after: `L24841-L24842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24841-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24841-L24842) · [Before (L24288-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24288-L24289)

```diff
-         zC: function(ss, Qs) {
-           Qs._thinObjectId = Fs.instantiate("ZH"), Fs.setEntityId(Qs._thinObjectId, ss), Fs.setPickable(Qs._thinObjectId, !1)
+         lF: function(xx, Hx) {
+           Hx._thinObjectId = tx.instantiate("Oi"), tx.setEntityId(Hx._thinObjectId, xx), tx.setPickable(Hx._thinObjectId, !1)
```

#### 3352. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24291` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24844) · [Before (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24291)

```diff
-         Bx: function(ss, Qs) {
+         aU: function(xx, Hx) {
```

#### 3353. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24296` → after: `L24849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24849) · [Before (L24296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24296)

```diff
-           const Ks = null === (ws = null === (Ds = ss.UO) || void 0 === Ds ? void 0 : Ds.showsCircleShadows()) || void 0 === ws || ws;
+           const cx = null === (Kx = null === (hx = xx.eI) || void 0 === hx ? void 0 : hx.showsCircleShadows()) || void 0 === Kx || Kx;
```

#### 3354. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24304-L24305` → after: `L24857-L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24857-L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24857-L24858) · [Before (L24304-L24305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24304-L24305)

```diff
-             const ws = ss.YC.MTs(fs.tV);
-             fs.tV === ss.qm || ws && (null !== (ls = null === (vs = ws.rws) || void 0 === vs ? void 0 : vs.uws) && void 0 !== ls ? ls : null === (Us = ws.mesh) || void 0 === Us ? void 0 : Us.isEnabled()) ? ns(ss, Fs, Qs, fs) : es(Fs, fs)
+             const Kx = xx.kF.Irx(Ox.zV);
+             Ox.zV === xx.sL || Kx && (null !== (Jx = null === (Sx = Kx.dKx) || void 0 === Sx ? void 0 : Sx.GKx) && void 0 !== Jx ? Jx : null === (Dx = Kx.mesh) || void 0 === Dx ? void 0 : Dx.isEnabled()) ? Tx(xx, tx, Hx, Ox) : fx(tx, Ox)
```

#### 3355. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24308` → after: `L24861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24861) · [Before (L24308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24308)

```diff
-         gC: function(Qs, fs) {
+         xG: function(Hx, Ox) {
```

#### 3356. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24312` → after: `L24865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24865) · [Before (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24312)

```diff
-             const ws = ss.YC.E_(Qs.tV).K4;
+             const Kx = xx.kF.n_(Hx.zV).R7;
```

#### 3357. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24319` → after: `L24872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24872) · [Before (L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24319)

```diff
-   39501: (ss, Qs, fs) => {
+   39866: (xx, Hx, Ox) => {
```

#### 3358. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24321-L24322` → after: `L24874-L24875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24874-L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24874-L24875) · [Before (L24321-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24321-L24322)

```diff
-       d: () => ws,
-       f: () => ls
+       b: () => Kx,
+       e: () => Jx
```

#### 3359. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24324` → after: `L24877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24877) · [Before (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24324)

```diff
-     var Ts = fs(39044);
+     var rx = Ox(39424);
```

#### 3360. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24360` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24913) · [Before (L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24360)

```diff
-           as = Ts[6],
+           ix = rx[6],
```

#### 3361. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24379` → after: `L24932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24932) · [Before (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24379)

```diff
-         return Ks[0] = ns * ls + Ns * Us + cs * Bs, Ks[1] = ns * Fs + Ns * Hs + cs * Os, Ks[2] = ns * vs + Ns * as + cs * As, Ks[4] = Gs * ls + Cs * Us + ks * Bs, Ks[5] = Gs * Fs + Cs * Hs + ks * Os, Ks[6] = Gs * vs + Cs * as + ks * As, Ks[8] = hs * ls + Zs * Us + Ls * Bs, Ks[9]  … [truncated]
+         return cx[0] = Tx * Jx + ax * Dx + Px * Xx, cx[1] = Tx * tx + ax * ox + Px * Ix, cx[2] = Tx * Sx + ax * ix + Px * jx, cx[4] = zx * Jx + Wx * Dx + Yx * Xx, cx[5] = zx * tx + Wx * ox + Yx * Ix, cx[6] = zx * Sx + Wx * ix + Yx * jx, cx[8] = Fx * Jx + ux * Dx + dx * Xx, cx[9]  … [truncated]
```

#### 3362. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24383` → after: `L24936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24936) · [Before (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24383)

```diff
-         return ws.matInverseToRef(ss, Qs) ? Qs : null
+         return Kx.matInverseToRef(xx, Hx) ? Hx : null
```

#### 3363. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24396` → after: `L24949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24949) · [Before (L24396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24396)

```diff
-           as = fs[9],
+           ix = Ox[9],
```

#### 3364. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24401-L24402` → after: `L24954-L24957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24954-L24957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24954-L24957) · [Before (L24401-L24402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24401-L24402)

```diff
-         let ys = vs * Bs - Us * as,
-           es = ls * as - Ks * Bs,
+         let Ax = Sx * Xx - Dx * ix,
+           fx = Jx * ix - cx * Xx,
+           Tx = cx * Dx - Jx * Sx,
+           ax = Dx * ox - tx * Xx,
```

#### 3365. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24420` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24973) · [Before (L24420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24420)

```diff
-       return Ts.Quaternion.RotationYawPitchRollToRef(ss.rotation.y, ss.rotation.x, ss.rotation.z, Ds), Ts.Matrix.ComposeToRef(ss.cH, Ds, ss.position, Ks), Ks.m
+       return rx.Quaternion.RotationYawPitchRollToRef(xx.rotation.y, xx.rotation.x, xx.rotation.z, hx), rx.Matrix.ComposeToRef(xx.Co, hx, xx.position, cx), cx.m
```

#### 3366. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24423` → after: `L24976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24976) · [Before (L24423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24423)

```diff
-   39270: (ss, Qs, fs) => {
+   39656: (xx, Hx, Ox) => {
```

#### 3367. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24425` → after: `L24978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24978) · [Before (L24425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24425)

```diff
-       d: () => Ts,
+       c: () => rx,
```

#### 3368. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24427` → after: `L24980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24980) · [Before (L24427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24427)

```diff
-       i: () => Ks
+       h: () => cx
```

#### 3369. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24439` → after: `L24992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24992) · [Before (L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24439)

```diff
-       if ((null === fs || void 0 === fs ? void 0 : fs.frameId) === Qs) return fs.kH;
+       if ((null === Ox || void 0 === Ox ? void 0 : Ox.frameId) === Hx) return Ox.xi;
```

#### 3370. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24443` → after: `L24996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L24996) · [Before (L24443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24443)

```diff
-         kH: Ts
+         xi: rx
```

#### 3371. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24447` → after: `L25000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25000) · [Before (L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24447)

```diff
-   39476: (ss, Qs, fs) => {
+   39847: (xx, Hx, Ox) => {
```

#### 3372. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24450` → after: `L25003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25003) · [Before (L24450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24450)

```diff
-         jH: Qs
+         yo: Hx
```

#### 3373. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24452` → after: `L25005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25005) · [Before (L24452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24452)

```diff
-       return !!Qs.oO || Qs.wA()
+       return !!Hx.Yj || Hx.Qj()
```

#### 3374. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24455` → after: `L25008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25008) · [Before (L24455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24455)

```diff
-       d: () => Ts,
+       e: () => rx,
```

#### 3375. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24457-L24459` → after: `L25010-L25012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25010-L25012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25010-L25012) · [Before (L24457-L24459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24457-L24459)

```diff
-       j: () => Fs,
-       l: () => vs,
-       p: () => Ds
+       k: () => tx,
+       n: () => Sx,
+       o: () => hx
```

#### 3376. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24465-L24468` → after: `L25018-L25021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25018-L25021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25018-L25021) · [Before (L24465-L24468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24465-L24468)

```diff
-         Zss: Qs,
-         Lss: fs
-       } = ss, Ts = ss.hss;
-       if (ss.HA || !Qs || !fs || !(Ts >= 0) || Ts !== Math.floor(Ts)) return !1;
+         bxx: Hx,
+         Mxx: Ox
+       } = xx, rx = xx.Gxx;
+       if (xx.Ej || !Hx || !Ox || !(rx >= 0) || rx !== Math.floor(rx)) return !1;
```

#### 3377. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24495` → after: `L25048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25048) · [Before (L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24495)

```diff
-       const Fs = ss.FM;
+       const tx = xx.mN;
```

#### 3378. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24511` → after: `L25064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25064) · [Before (L24511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24511)

```diff
-       return Qs.Css ? function(ss) {
+       return Hx.uxx ? function(xx) {
```

#### 3379. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24513` → after: `L25066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25066) · [Before (L24513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24513)

```diff
-       }(fs) : Ts(ss) && Qs.hss >= 0 && !Ds(Qs) ? Ks(fs) : fs
+       }(Ox) : rx(xx) && Hx.Gxx >= 0 && !hx(Hx) ? cx(Ox) : Ox
```

#### 3380. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24517` → after: `L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25070) · [Before (L24517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24517)

```diff
-       return !Qs.Css && Ts(ss) && Ds(Qs)
+       return !Hx.uxx && rx(xx) && hx(Hx)
```

#### 3381. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24521-L24523` → after: `L25074-L25076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25074-L25076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25074-L25076) · [Before (L24521-L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24521-L24523)

```diff
-       const Ts = ss.Ca.FH.UA(Qs),
-         ws = ss._texURLtoTerrainID[Ks(Ts.Gss[0])],
-         Ds = Fs(ss.Ca, Ts) ? void 0 === ws ? null : ss.pO(ws) : fs;
+       const rx = xx.xX.Qo.pj(Hx),
+         Kx = xx._texURLtoTerrainID[cx(rx.Yxx[0])],
+         hx = tx(xx.xX, rx) ? void 0 === Kx ? null : xx.Sj(Kx) : Ox;
```

#### 3382. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24527` → after: `L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25080) · [Before (L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24527)

```diff
-   39849: (ss, Qs, fs) => {
+   40197: (xx, Hx, Ox) => {
```

#### 3383. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24529` → after: `L25082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25082) · [Before (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24529)

```diff
-       e: () => as,
+       e: () => ix,
```

#### 3384. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24531-L24532` → after: `L25084-L25085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25084-L25085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25084-L25085) · [Before (L24531-L24532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24531-L24532)

```diff
-       l: () => vs,
-       o: () => Us
+       m: () => Sx,
+       p: () => Dx
```

#### 3385. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24534-L24538` → after: `L25087-L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25087-L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25087-L25091) · [Before (L24534-L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24534-L24538)

```diff
-     var Ts = fs(39044),
-       ws = fs(39835),
-       Ds = fs(39212),
-       Ks = fs(39270);
-     const ls = new Ts.rO(0, Ks.d, 0),
+     var rx = Ox(39424),
+       Kx = Ox(40179),
+       hx = Ox(39600),
+       cx = Ox(39656);
+     const Jx = new rx.hj(0, cx.c, 0),
```

#### 3386. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24561` → after: `L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25114) · [Before (L24561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24561)

```diff
-       } = ws.h, Ds = [fs.call(ss, "vertex", Qs), fs.call(ss, "fragment", Qs), Ts.call(ss, Qs), (0, ws.c)(ss).width];
+       } = Kx.g, hx = [Ox.call(xx, "vertex", Hx), Ox.call(xx, "fragment", Hx), rx.call(xx, Hx), (0, Kx.b)(xx).width];
```

#### 3387. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24574` → after: `L25127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25127) · [Before (L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24574)

```diff
-     function as(ss, Qs, fs, Ts, ws) {
+     function ix(xx, Hx, Ox, rx, Kx) {
```

#### 3388. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24581` → after: `L25134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25134) · [Before (L24581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24581)

```diff
-       ws && (ss.unfreeze(), (0, Ds.db)(ss, !1)), (0, Ds.Q)(ss), ws && requestAnimationFrame((() => {
+       Kx && (xx.unfreeze(), (0, hx.gb)(xx, !1)), (0, hx.S)(xx), Kx && requestAnimationFrame((() => {
```

#### 3389. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24583` → after: `L25136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25136) · [Before (L24583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24583)

```diff
-           ss.freeze(), (0, Ds.db)(ss, !0)
+           xx.freeze(), (0, hx.gb)(xx, !0)
```

#### 3390. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24588` → after: `L25141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25141) · [Before (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24588)

```diff
-   39493: (ss, Qs, fs) => {
+   39859: (xx, Hx, Ox) => {
```

#### 3391. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24590-L24591` → after: `L25143-L25144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25143-L25144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25143-L25144) · [Before (L24590-L24591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24590-L24591)

```diff
-       e: () => ws,
-       f: () => Ds
+       d: () => Kx,
+       e: () => hx
```

#### 3392. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24604` → after: `L25157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25157) · [Before (L24604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24604)

```diff
-   39161: (ss, Qs, fs) => {
+   39542: (xx, Hx, Ox) => {
```

#### 3393. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24607` → after: `L25160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25160) · [Before (L24607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24607)

```diff
-       e: () => ws
+       d: () => Kx
```

#### 3394. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24635` → after: `L25188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25188) · [Before (L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24635)

```diff
-   39441: (ss, Qs, fs) => {
+   39817: (xx, Hx, Ox) => {
```

#### 3395. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24639` → after: `L25192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25192) · [Before (L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24639)

```diff
-       k: () => Ks
+       j: () => cx
```

#### 3396. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24641-L24642` → after: `L25194-L25195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25194-L25195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25194-L25195) · [Before (L24641-L24642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24641-L24642)

```diff
-     var Ts = fs(39432),
-       ws = fs(39446);
+     var rx = Ox(39809),
+       Kx = Ox(39822);
```

#### 3397. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24647-L24648` → after: `L25200-L25201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25200-L25201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25200-L25201) · [Before (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24647-L24648)

```diff
-       fs._noaFaceGroups = null !== Qs && void 0 !== Qs ? Qs : null, fs._noaFaceEpoch = -1, fs._noaFaceMask = -1, fs._noaFaceCount = -1, fs._noaFaceMaterial = null;
-       const Ts = ss.Zk;
+       Ox._noaFaceGroups = null !== Hx && void 0 !== Hx ? Hx : null, Ox._noaFaceEpoch = -1, Ox._noaFaceMask = -1, Ox._noaFaceCount = -1, Ox._noaFaceMaterial = null;
+       const rx = xx.YG;
```

#### 3398. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24665` → after: `L25218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25218) · [Before (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24665)

```diff
-       for (let Ks = 0; Ks < Ts.g; Ks++) {
+       for (let cx = 0; cx < rx.e; cx++) {
```

#### 3399. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24674` → after: `L25227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25227) · [Before (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24674)

```diff
-         this.BH = ss, this.engine = Qs, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+         this.Ro = xx, this.engine = Hx, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 3400. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24684` → after: `L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25237) · [Before (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24684)

```diff
-           Us = Ks ? (0, ws.c)(fs, vs.getRenderWidth(), vs.getRenderHeight()) : 0;
+           Dx = cx ? (0, Kx.d)(Ox, Sx.getRenderWidth(), Sx.getRenderHeight()) : 0;
```

#### 3401. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24688-L24689` → after: `L25241-L25242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25241-L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25241-L25242) · [Before (L24688-L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24688-L24689)

```diff
-           range: as
-         } = this, Bs = this.BH / 2, Os = Bs * Math.sqrt(3), As = ss.data, Ms = ss.length;
+           range: ix
+         } = this, Xx = this.Ro / 2, Ix = Xx * Math.sqrt(3), jx = xx.data, Nx = xx.length;
```

#### 3402. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24696` → after: `L25249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25249) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24696)

```diff
-             const fs = ss.Zk,
+             const Ox = xx.YG,
```

#### 3403. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24706-L24708` → after: `L25259-L25261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25259-L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25259-L25261) · [Before (L24706-L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24706-L24708)

```diff
-                 as = Ks - Bs,
-                 As = Math.sqrt(Fs * Fs + Hs * Hs + as * as) + Os;
-               vs = (0, ws.f)(Qs, Ts, Ds, Ks, (0, ws.d)(As, Us))
+                 ix = cx - Xx,
+                 jx = Math.sqrt(tx * tx + ox * ox + ix * ix) + Ix;
+               Sx = (0, Kx.p)(Hx, rx, hx, cx, (0, Kx.h)(jx, Dx))
```

#### 3404. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24713` → after: `L25266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25266) · [Before (L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24713)

```diff
-                 ws = Qs[Ts.g]; - 1 !== vs && (ws = Fs(Qs, vs, as), fs = as[0]), ss._noaFaceCount = ws, Ds.indexStart = 6 * fs, Ds.indexCount = 6 * ws, Ds.setBoundingInfo(ss.XV())
+                 Kx = Hx[rx.e]; - 1 !== Sx && (Kx = tx(Hx, Sx, ix), Ox = ix[0]), xx._noaFaceCount = Kx, hx.indexStart = 6 * Ox, hx.indexCount = 6 * Kx, hx.setBoundingInfo(xx.Kw())
```

#### 3405. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24722` → after: `L25275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25275) · [Before (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24722)

```diff
-   40416: (ss, Qs, fs) => {
+   40748: (xx, Hx, Ox) => {
```

#### 3406. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24724` → after: `L25277-L25279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25277-L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25277-L25279) · [Before (L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24724)

```diff
-       C: () => ws,
+       $: () => Xx,
+       A: () => Jx,
+       Bb: () => Rx,
```

#### 3407. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24727-L24729` → after: `L25282-L25283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25282-L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25282-L25283) · [Before (L24727-L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24727-L24729)

```diff
-       K: () => cs,
-       O: () => xs,
-       S: () => ks,
+       L: () => Kx,
+       P: () => Sx,
```

#### 3408. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24731-L24733` → after: `L25285-L25288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25285-L25288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25285-L25288) · [Before (L24731-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24731-L24733)

```diff
-       X: () => as,
-       _: () => Ms,
-       bb: () => Os,
+       V: () => Px,
+       Y: () => nx,
+       Z: () => Yx,
+       d: () => zx,
```

#### 3409. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24735` → after: `L25290-L25291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25290-L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25290-L25291) · [Before (L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24735)

```diff
-       e: () => Gs,
+       fb: () => Nx,
+       gb: () => Ix,
```

#### 3410. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24740-L24745` → after: `L25295-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25295-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25295-L25299) · [Before (L24740-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24740-L24745)

```diff
-       mb: () => gs,
-       n: () => ns,
-       pb: () => Vs,
-       q: () => Ns,
-       qb: () => is,
-       s: () => ys,
+       kb: () => ex,
+       m: () => Tx,
+       nb: () => Vx,
+       p: () => ax,
+       rb: () => Lx,
```

#### 3411. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24749-L24751` → after: `L25302-L25304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25302-L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25302-L25304) · [Before (L24749-L24751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24749-L24751)

```diff
-       w: () => ls,
-       x: () => Ds,
-       y: () => Ks
+       vb: () => Ex,
+       y: () => ox,
+       yb: () => px
```

#### 3412. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24753` → after: `L25306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25306) · [Before (L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24753)

```diff
-     var Ts = fs(4099);
+     var rx = Ox(4182);
```

#### 3413. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24762` → after: `L25315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25315) · [Before (L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24762)

```diff
-       as = 1,
+       ix = 1,
```

#### 3414. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24775` → after: `L25328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25328) · [Before (L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24775)

```diff
-       return ss.NO.get((Qs / 9 | 0) - 1, (Qs / 3 | 0) % 3 - 1, Qs % 3 - 1)
+       return xx.BI.get((Hx / 9 | 0) - 1, (Hx / 3 | 0) % 3 - 1, Hx % 3 - 1)
```

#### 3415. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24816-L24819` → after: `L25369-L25372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25369-L25372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25369-L25372) · [Before (L24816-L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24816-L24819)

```diff
-           as = Ts === Qs.item;
-         let Bs = as ? Qs.x : Ds,
-           Os = as ? Qs.y : Ks,
-           As = as ? Qs.z : ls;
+           ix = rx === Hx.item;
+         let Xx = ix ? Hx.x : hx,
+           Ix = ix ? Hx.y : cx,
+           jx = ix ? Hx.z : Jx;
```

#### 3416. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24833` → after: `L25386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25386) · [Before (L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24833)

```diff
-         if (Ts = ss.size, Ts >= fs) throw new Error(`More than ${fs} distinct registry values`);
+         if (rx = xx.size, rx >= Ox) throw new Error(`More than ${Ox} distinct registry values`);
```

#### 3417. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24840` → after: `L25393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25393) · [Before (L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24840)

```diff
-       return `${typeof ss}:${String(ss)}`
+       return `${typeof xx}:${String(xx)}`
```

#### 3418. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24845` → after: `L25398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25398) · [Before (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24845)

```diff
-         return Math.max(ss.kB.length, ss.sA.length, ss.gL.length, ss.QJ.length, ss.KA.length, ss.lA.length, ss.FA.length)
+         return Math.max(xx.yX.length, xx.uj.length, xx.qm.length, xx.Zm.length, xx.sj.length, xx.nj.length, xx.lj.length)
```

#### 3419. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24850` → after: `L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25403) · [Before (L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24850)

```diff
-         as = new Uint32Array(fs);
+         ix = new Uint32Array(Ox);
```

#### 3420. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24852-L24855` → after: `L25405-L25408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25405-L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25405-L25408) · [Before (L24852-L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24852-L24855)

```diff
-         const fs = ss.sA[Os],
-           As = ss.QJ[Os],
-           Ms = `${Bs=ss.KA[Os],Bs?`[${Array.from(Bs).join()}]`:"none"}|${Ys(ss.lA[Os])}|${Ys(ss.FA[Os])}`;
-         as[Os] = zs(Ts, ss.kB[Os], 16) | zs(ws, fs, 16) << 4 | (fs ? Ks : 0) | (ss.gL[Os] ? ls : 0) | (As ? Fs : 0) | (As && (As.vJ || As.KJ) ? vs : 0) | (null !== Qs && void 0 !== Qs && Qs(Os) ? Us : 0) | zs(Ds, Ms, 65536) << Hs >>> 0
+         const Ox = xx.uj[Ix],
+           jx = xx.Zm[Ix],
+           Nx = `${Xx=xx.sj[Ix],Xx?`[${Array.from(Xx).join()}]`:"none"}|${qx(xx.nj[Ix])}|${qx(xx.lj[Ix])}`;
+         ix[Ix] = Ux(rx, xx.yX[Ix], 16) | Ux(Kx, Ox, 16) << 4 | (Ox ? cx : 0) | (xx.qm[Ix] ? Jx : 0) | (jx ? tx : 0) | (jx && (jx.Xp || jx.fn) ? Sx : 0) | (null !== Hx && void 0 !== Hx && Hx(Ix) ? Dx : 0) | Ux(hx, Nx, 65536) << ox >>> 0
```

#### 3421. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24858` → after: `L25411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25411) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24858)

```diff
-       return as
+       return ix
```

#### 3422. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24869` → after: `L25422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25422) · [Before (L24869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24869)

```diff
-       } = Qs, Us = null === (ws = ss.Ca.jH) || void 0 === ws ? void 0 : ws.rA, Hs = [];
+       } = Hx, Dx = null === (Kx = xx.xX.yo) || void 0 === Kx ? void 0 : Kx.cN, ox = [];
```

#### 3423. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24873` → after: `L25426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25426) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24873)

```diff
-           ws = null !== (xs = ss.AA.MA(Ks[Qs], Ks[Qs + 1], Ks[Qs + 2])) && void 0 !== xs ? xs : null;
+           Kx = null !== (nx = xx.Lj.Vj(cx[Hx], cx[Hx + 1], cx[Hx + 2])) && void 0 !== nx ? nx : null;
```

#### 3424. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24878` → after: `L25431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25431) · [Before (L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24878)

```diff
-         ws.uA = !1, ws.WO += Ks[Qs + Zs];
+         Kx.JN = !1, Kx.aj += cx[Hx + ux];
```

#### 3425. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24880-L24881` → after: `L25433-L25434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25433-L25434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25433-L25434) · [Before (L24880-L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24880-L24881)

```diff
-         Ds & as && (ws.HO = !1), Ds & Bs && (ws.MO = !1), Ds & Os && (ws.sL = !0), Ds & As && (ws.BA = !0, ws.eA = !0);
-         for (let ss = 0; ss < 3; ss++) ws.aA[ss] += Ks[Qs + ds + ss];
+         hx & ix && (Kx.pI = !1), hx & Xx && (Kx.qI = !1), hx & Ix && (Kx.gM = !0), hx & jx && (Kx.Uj = !0, Kx.Bj = !0);
+         for (let xx = 0; xx < 3; xx++) Kx.Rj[xx] += cx[Hx + Gx + xx];
```

#### 3426. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24887` → after: `L25440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25440) · [Before (L24887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24887)

```diff
-           Qs && (vs >>> fs & 1 && (Qs.uA = !1), Fs >>> fs & 1 && (Qs.BA = !0, Qs.eA = !0, Qs.XO = !0))
+           Hx && (Sx >>> Ox & 1 && (Hx.JN = !1), tx >>> Ox & 1 && (Hx.Uj = !0, Hx.Bj = !0, Hx.Pj = !0))
```

#### 3427. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24891-L24893` → after: `L25444-L25446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25444-L25446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25444-L25446) · [Before (L24891-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24891-L24893)

```diff
-           Ns = ws.EB;
-         for (let ss = es, fs = 0; 0 !== ss; ss >>>= 1, fs++) 0 === (1 & ss) || 0 === (ns >>> fs & 1) && Ns[fs] === ls[2 * Qs + ps + fs] || (Ns[fs] = Ts.c);
-         Ds & Ms && (Us ? (ws.BA = !0, ws.XO = !0) : ws.kA = !1), ws.BA && (ws.XO = !0)
+           ax = Kx.II;
+         for (let xx = fx, Ox = 0; 0 !== xx; xx >>>= 1, Ox++) 0 === (1 & xx) || 0 === (Tx >>> Ox & 1) && ax[Ox] === Jx[2 * Hx + sx + Ox] || (ax[Ox] = rx.d);
+         hx & Nx && (Dx ? (Kx.Uj = !0, Kx.Pj = !0) : Kx.vj = !1), Kx.Uj && (Kx.Pj = !0)
```

#### 3428. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24895` → after: `L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25448) · [Before (L24895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24895)

```diff
-       const qs = ss.Ca.LA;
+       const lx = xx.xX.ON;
```

#### 3429. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24904-L24905` → after: `L25457-L25458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25457-L25458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25457-L25458) · [Before (L24904-L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24904-L24905)

```diff
-           case ys:
-             qs.HJ(ss, Fs[Ts + 1] >>> 16, fs, ws, Ds);
+           case Ax:
+             lx.mp(xx, tx[rx + 1] >>> 16, Ox, Kx, hx);
```

#### 3430. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24907-L24908` → after: `L25460-L25461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25460-L25461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25460-L25461) · [Before (L24907-L24908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24907-L24908)

```diff
-           case es:
-             ss.cL.add(fs, ws, Ds);
+           case fx:
+             xx.Km.add(Ox, Kx, hx);
```

#### 3431. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24910-L24911` → after: `L25463-L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25463-L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25463-L25464) · [Before (L24910-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24910-L24911)

```diff
-           case ns:
-             ss.cL.remove(fs, ws, Ds)
+           case Tx:
+             xx.Km.remove(Ox, Kx, hx)
```

#### 3432. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24918-L24919` → after: `L25471-L25472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25471-L25472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25471-L25472) · [Before (L24918-L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24918-L24919)

```diff
-           ws = fs === Gs ? Qs : Cs(Qs, fs);
-         ws && ss.OA(ws, !0)
+           Kx = Ox === zx ? Hx : Wx(Hx, Ox);
+         Kx && xx.qj(Kx, !0)
```

#### 3433. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24923` → after: `L25476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25476) · [Before (L24923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24923)

```diff
-   39374: (ss, Qs, fs) => {
+   39755: (xx, Hx, Ox) => {
```

#### 3434. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24925-L24926` → after: `L25478-L25479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25478-L25479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25478-L25479) · [Before (L24925-L24926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24925-L24926)

```diff
-       e: () => Ds,
-       h: () => ws
+       b: () => hx,
+       d: () => Kx
```

#### 3435. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24931` → after: `L25484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25484) · [Before (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24931)

```diff
-       return 6 === (null === ss || void 0 === ss ? void 0 : ss.length) ? ss : Ts
+       return 6 === (null === xx || void 0 === xx ? void 0 : xx.length) ? xx : rx
```

#### 3436. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24946` → after: `L25499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25499) · [Before (L24946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24946)

```diff
-   39239: (ss, Qs, fs) => {
+   39628: (xx, Hx, Ox) => {
```

#### 3437. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24948-L24949` → after: `L25501-L25502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25501-L25502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25501-L25502) · [Before (L24948-L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24948-L24949)

```diff
-       c: () => ls,
-       f: () => vs
+       e: () => Jx,
+       i: () => Sx
```

#### 3438. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24977` → after: `L25530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25530) · [Before (L24977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24977)

```diff
-   39460: (ss, Qs, fs) => {
+   39835: (xx, Hx, Ox) => {
```

#### 3439. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24979-L24980` → after: `L25532-L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25532-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25532-L25533) · [Before (L24979-L24980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24979-L24980)

```diff
-       d: () => Ks,
-       h: () => Ds
+       e: () => cx,
+       i: () => hx
```

#### 3440. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24982-L24983` → after: `L25535-L25536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25535-L25536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25535-L25536) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24982-L24983)

```diff
-     var Ts = fs(4126),
-       ws = fs(39453);
+     var rx = Ox(4208),
+       Kx = Ox(39826);
```

#### 3441. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24989` → after: `L25542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25542) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24989)

```diff
-         this.occluders = ss, this.opaque = Qs, this.airStamp = fs, this.air = Ts, this.version = 0, this.sweeps = 0, this.fullSweeps = 0, this.budgetMs = 1 / 0, this.records = new Map, this.changed = [], this.changedOverflow = !1, this.sweptVersion = -1, this.sweptPassable = new  … [truncated]
+         this.occluders = xx, this.opaque = Hx, this.airStamp = Ox, this.air = rx, this.version = 0, this.sweeps = 0, this.fullSweeps = 0, this.budgetMs = 1 / 0, this.records = new Map, this.changed = [], this.changedOverflow = !1, this.sweptVersion = -1, this.sweptPassable = new  … [truncated]
```

#### 3442. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L24995` → after: `L25548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25548) · [Before (L24995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L24995)

```diff
-         const Fs = (0, Ts.j)(ss, Qs, fs),
+         const tx = (0, rx.f)(xx, Hx, Ox),
```

#### 3443. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25024` → after: `L25577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25577) · [Before (L25024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25024)

```diff
-         this.records.delete((0, Ts.j)(ss, Qs, fs)) && this.recordChanged(ss, Qs, fs)
+         this.records.delete((0, rx.f)(xx, Hx, Ox)) && this.recordChanged(xx, Hx, Ox)
```

#### 3444. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25027-L25028` → after: `L25580-L25581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25580-L25581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25580-L25581) · [Before (L25027-L25028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25027-L25028)

```diff
-         if (!Number.isFinite(ss) || !Number.isFinite(Qs) || !Number.isFinite(fs) || Ts % ws.h !== 0) return !1;
-         const Fs = Ts / ws.h,
+         if (!Number.isFinite(xx) || !Number.isFinite(Hx) || !Number.isFinite(Ox) || rx % Kx.d !== 0) return !1;
+         const tx = rx / Kx.d,
```

#### 3445. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25032` → after: `L25585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25585) · [Before (L25032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25032)

```diff
-           as = Math.max(0, Math.floor(Ds)),
+           ix = Math.max(0, Math.floor(hx)),
```

#### 3446. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25035` → after: `L25588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25588) · [Before (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25035)

```diff
-           As = Ts === this.sweptChunkSize && this.size[0] === 2 * as + 1 && this.size[1] === 2 * Bs + 1;
+           jx = rx === this.sweptChunkSize && this.size[0] === 2 * ix + 1 && this.size[1] === 2 * Xx + 1;
```

#### 3447. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25042-L25043` → after: `L25595-L25597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25595-L25597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25595-L25597) · [Before (L25042-L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25042-L25043)

```diff
-           const ss = ws.h,
-             Qs = Math.floor(vs / ss) - as,
+           const xx = Kx.d,
+             Hx = Math.floor(Sx / xx) - ix,
+             Ox = Math.floor(Dx / xx) - Xx,
```

#### 3448. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25047` → after: `L25600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25600) · [Before (L25047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25047)

```diff
-           this.eyeCell[0] = vs, this.eyeCell[1] = Us, this.eyeCell[2] = Hs, this.sweptVersion = this.version, this.sweptChunkSize = Ts, !As || this.changedOverflow ? this.rebuild(Qs, fs, Ds, 2 * as + 1, 2 * Bs + 1, 2 * as + 1, ls) : (Ks || this.shift(Qs, fs, Ds), this.refresh(ls) … [truncated]
+           this.eyeCell[0] = Sx, this.eyeCell[1] = Dx, this.eyeCell[2] = ox, this.sweptVersion = this.version, this.sweptChunkSize = rx, !jx || this.changedOverflow ? this.rebuild(Hx, Ox, hx, 2 * ix + 1, 2 * Xx + 1, 2 * ix + 1, Jx) : (cx || this.shift(Hx, Ox, hx), this.refresh(Jx) … [truncated]
```

#### 3449. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25060` → after: `L25613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25613) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25060)

```diff
-               if (this.opaque[Ds.l_(ls, ss, Qs)]) return !1;
+               if (this.opaque[hx.x_(Jx, xx, Hx)]) return !1;
```

#### 3450. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25079` → after: `L25632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25632) · [Before (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25079)

```diff
-         const Fs = ws.h;
+         const tx = Kx.d;
```

#### 3451. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25091` → after: `L25644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25644) · [Before (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25091)

```diff
-           as = Ds + 2,
+           ix = hx + 2,
```

#### 3452. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25099` → after: `L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25652) · [Before (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25099)

```diff
-           Ts >= 0 && Ds >= 0 && Ks >= 0 && Ts < Hs && Ds < as && Ks < Bs && (Os[(Ts * as + Ds) * Bs + Ks] = ws)
+           rx >= 0 && hx >= 0 && cx >= 0 && rx < ox && hx < ix && cx < Xx && (Ix[(rx * ix + hx) * Xx + cx] = Kx)
```

#### 3453. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25114` → after: `L25667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25667) · [Before (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25114)

```diff
-         const Ds = ws.h,
+         const hx = Kx.d,
```

#### 3454. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25118` → after: `L25671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25671) · [Before (L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25118)

```diff
-           as = fs - this.origin[2];
+           ix = Ox - this.origin[2];
```

#### 3455. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25131` → after: `L25684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25684) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25131)

```diff
-                 ns = Qs + as;
+                 Tx = Hx + ix;
```

#### 3456. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25158` → after: `L25711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25711) · [Before (L25158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25158)

```diff
-                 vs = Ks + as;
+                 Sx = cx + ix;
```

#### 3457. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25160` → after: `L25713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25713) · [Before (L25160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25160)

```diff
-                 this.ringRecords[Zs] = this.records.get((0, Ts.j)(ss - 1 + ws, Qs - 1 + Ds, fs - 1 + Ks)), this.ringAir[3 * Zs] = this.ringAir[3 * Zs + 1] = this.ringAir[3 * Zs + 2] = NaN, this.ringChunks[Zs] = this.air ? this.air.chunkAt(ss - 1 + ws, Qs - 1 + Ds, fs - 1 + Ks) :  … [truncated]
+                 this.ringRecords[ux] = this.records.get((0, rx.f)(xx - 1 + Kx, Hx - 1 + hx, Ox - 1 + cx)), this.ringAir[3 * ux] = this.ringAir[3 * ux + 1] = this.ringAir[3 * ux + 2] = NaN, this.ringChunks[ux] = this.air ? this.air.chunkAt(xx - 1 + Kx, Hx - 1 + hx, Ox - 1 + cx) :  … [truncated]
```

#### 3458. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25180` → after: `L25733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25733) · [Before (L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25180)

```diff
-           ss >= 0 && Ds >= 0 && Ks >= 0 && ss < Fs && Ds < vs && Ks < Us && (this.ringRecords[(ss * vs + Ds) * Us + Ks] = this.records.get((0, Ts.j)(Hs[Bs], Hs[Bs + 1], Hs[Bs + 2])), this.around(ss - 1, Ds - 1, Ks - 1))
+           xx >= 0 && hx >= 0 && cx >= 0 && xx < tx && hx < Sx && cx < Dx && (this.ringRecords[(xx * Sx + hx) * Dx + cx] = this.records.get((0, rx.f)(ox[Xx], ox[Xx + 1], ox[Xx + 2])), this.around(xx - 1, hx - 1, cx - 1))
```

#### 3459. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25185-L25187` → after: `L25738-L25740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25738-L25740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25738-L25740) · [Before (L25185-L25187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25185-L25187)

```diff
-         const as = this.candidates;
-         for (let Ts = 0; Ts < as.length; Ts++) {
-           const ss = as[Ts];
+         const ix = this.candidates;
+         for (let rx = 0; rx < ix.length; rx++) {
+           const xx = ix[rx];
```

#### 3460. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25194` → after: `L25747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25747) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25194)

```diff
-         as.length = 0
+         ix.length = 0
```

#### 3461. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25231` → after: `L25784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25784) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25231)

```diff
-         return ws < Qs && Ds < fs && Ks < Ts ? (ws * fs + Ds) * Ts + Ks : -1
+         return Kx < Hx && hx < Ox && cx < rx ? (Kx * Ox + hx) * rx + cx : -1
```

#### 3462. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25251` → after: `L25804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25804) · [Before (L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25251)

```diff
-         if (Fs ? Fs.graphs && !this.passableBox[ss] && this.sealed(ls, Fs) && (vs = as, Bs = Fs.graphs) : this.airSealed(ls) && (vs = Hs), this.filled[ss] === vs && this.filledGraphs[ss] === Bs) return;
+         if (tx ? tx.graphs && !this.passableBox[xx] && this.sealed(Jx, tx) && (Sx = ix, Xx = tx.graphs) : this.airSealed(Jx) && (Sx = ox), this.filled[xx] === Sx && this.filledGraphs[xx] === Xx) return;
```

#### 3463. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25253` → after: `L25806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25806) · [Before (L25253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25253)

```diff
-         const Os = ws.h,
+         const Ix = Kx.d,
```

#### 3464. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25257` → after: `L25810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25810) · [Before (L25257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25257)

```diff
-           ns = vs === Hs ? ws.e : ws.e | ys;
+           Tx = Sx === ox ? Kx.c : Kx.c | Ax;
```

#### 3465. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25261` → after: `L25814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25814) · [Before (L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25261)

```diff
-             for (let Qs = 0; Qs < Os; Qs++, Ds++) es[Ds] = Bs ? Bs[(0, ws.q)(Us, ss, Qs)] : ns
+             for (let Hx = 0; Hx < Ix; Hx++, hx++) fx[hx] = Xx ? Xx[(0, Kx.n)(Dx, xx, Hx)] : Tx
```

#### 3466. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25269` → after: `L25822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25822) · [Before (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25269)

```diff
-         const ss = ws.h,
+         const xx = Kx.d,
```

#### 3467. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25279` → after: `L25832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25832) · [Before (L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25279)

```diff
-             as = 1 / 0;
+             ix = 1 / 0;
```

#### 3468. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25284` → after: `L25837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25837) · [Before (L25284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25284)

```diff
-             Ks >= 0 && Os >= 0 && As >= 0 && (Us = Math.min(Us, Ks), Hs = Math.min(Hs, Os), as = Math.min(as, As))
+             cx >= 0 && Ix >= 0 && jx >= 0 && (Dx = Math.min(Dx, cx), ox = Math.min(ox, Ix), ix = Math.min(ix, jx))
```

#### 3469. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25288` → after: `L25841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25841) · [Before (L25288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25288)

```diff
-           this.pending & Os && (Us = Math.min(Us, Ks[3 * ws]), Hs = Math.min(Hs, Ks[3 * ws + 1]), as = Math.min(as, Ks[3 * ws + 2])), this.pending |= Os, Ks[3 * ws] = Us, Ks[3 * ws + 1] = Hs, Ks[3 * ws + 2] = as, this.pendingNext[ws] = Us, this.drawRegion(ws, Us, Hs, as)
+           this.pending & Ix && (Dx = Math.min(Dx, cx[3 * Kx]), ox = Math.min(ox, cx[3 * Kx + 1]), ix = Math.min(ix, cx[3 * Kx + 2])), this.pending |= Ix, cx[3 * Kx] = Dx, cx[3 * Kx + 1] = ox, cx[3 * Kx + 2] = ix, this.pendingNext[Kx] = Dx, this.drawRegion(Kx, Dx, ox, ix)
```

#### 3470. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25292` → after: `L25845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25845) · [Before (L25292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25292)

```diff
-         const ss = ws.h;
+         const xx = Kx.d;
```

#### 3471. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25296` → after: `L25849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25849) · [Before (L25296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25296)

```diff
-         const ss = ws.h,
+         const xx = Kx.d,
```

#### 3472. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25303` → after: `L25856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25856) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25303)

```diff
-           as = cs,
+           ix = Px,
```

#### 3473. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25312-L25314` → after: `L25865-L25867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25865-L25867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25865-L25867) · [Before (L25312-L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25312-L25314)

```diff
-             Ms = Qs > 0 ? Ds - 1 - Fs : Fs,
-             cs = fs > 0 ? Ks - 1 - vs : vs,
-             Gs = Ts > 0 ? ls - 1 - Us : Us,
+             Nx = Hx > 0 ? hx - 1 - tx : tx,
+             Px = Ox > 0 ? cx - 1 - Sx : Sx,
+             zx = rx > 0 ? Jx - 1 - Dx : Dx,
```

#### 3474. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25336` → after: `L25889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25889) · [Before (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25336)

```diff
-                 if (ms + Qs + ss <= 1) fs = ms + Qs + ss === 0 ? Hs[Ds] & ys ? ns : 63 : ms > 0 ? Ns(Zs[Ds - Ls], Hs[Ds - Ls], rs, !0, as) : Qs > 0 ? Ns(Zs[Ds - ds], Hs[Ds - ds], us, !0, as) : Ns(Zs[Ds - ts], Hs[Ds - ts], Is, !0, as);
+                 if (ex + Hx + xx <= 1) Ox = ex + Hx + xx === 0 ? ox[hx] & Ax ? Tx : 63 : ex > 0 ? ax(ux[hx - dx], ox[hx - dx], Mx, !0, ix) : Hx > 0 ? ax(ux[hx - Gx], ox[hx - Gx], Qx, !0, ix) : ax(ux[hx - bx], ox[hx - bx], mx, !0, ix);
```

#### 3475. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25342` → after: `L25895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25895) · [Before (L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25342)

```diff
-                       fs = ss & es || Qs & ys ? ns : ss & as[Qs * ws.i + rs] ? ps : 0
+                       Ox = xx & fx || Hx & Ax ? Tx : xx & ix[Hx * Kx.g + Mx] ? sx : 0
```

#### 3476. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25349` → after: `L25902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25902) · [Before (L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25349)

```diff
-                       fs |= ss & es || Qs & ys ? ns : ss & as[Qs * ws.i + us] ? xs : 0
+                       Ox |= xx & fx || Hx & Ax ? Tx : xx & ix[Hx * Kx.g + Qx] ? nx : 0
```

#### 3477. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25356` → after: `L25909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25909) · [Before (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25356)

```diff
-                       fs |= ss & es || Qs & ys ? ns : ss & as[Qs * ws.i + Is] ? qs : 0
+                       Ox |= xx & fx || Hx & Ax ? Tx : xx & ix[Hx * Kx.g + mx] ? lx : 0
```

#### 3478. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25371` → after: `L25924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25924) · [Before (L25371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25371)

```diff
-         const Ks = ws.h,
+         const cx = Kx.d,
```

#### 3479. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25375` → after: `L25928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25928) · [Before (L25375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25375)

```diff
-           [Us, Hs, as] = this.eyeInBox(),
+           [Dx, ox, ix] = this.eyeInBox(),
```

#### 3480. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25379-L25381` → after: `L25932-L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25932-L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25932-L25934) · [Before (L25379-L25381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25379-L25381)

```diff
-           Ms = Math.min(Ds, Bs > 0 ? ls - 1 - Us : Us),
-           ys = Os > 0 ? Fs - 1 - Hs : Hs,
-           es = As > 0 ? vs - 1 - as : as,
+           Nx = Math.min(hx, Xx > 0 ? Jx - 1 - Dx : Dx),
+           Ax = Ix > 0 ? tx - 1 - ox : ox,
+           fx = jx > 0 ? Sx - 1 - ix : ix,
```

#### 3481. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25383` → after: `L25936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25936) · [Before (L25383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25383)

```diff
-         return ns[0] = Math.floor((Bs > 0 ? Us + Qs : Us - Ms) / Ks), ns[1] = Math.floor((Bs > 0 ? Us + Ms : Us - Qs) / Ks), ns[2] = Math.floor((Os > 0 ? Hs + fs : Hs - ys) / Ks), ns[3] = Math.floor((Os > 0 ? Hs + ys : Hs - fs) / Ks), ns[4] = Math.floor((As > 0 ? as + Ts : as - e … [truncated]
+         return Tx[0] = Math.floor((Xx > 0 ? Dx + Hx : Dx - Nx) / cx), Tx[1] = Math.floor((Xx > 0 ? Dx + Nx : Dx - Hx) / cx), Tx[2] = Math.floor((Ix > 0 ? ox + Ox : ox - Ax) / cx), Tx[3] = Math.floor((Ix > 0 ? ox + Ax : ox - Ox) / cx), Tx[4] = Math.floor((jx > 0 ? ix + rx : ix - f … [truncated]
```

#### 3482. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25387-L25388` → after: `L25940-L25941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25940-L25941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25940-L25941) · [Before (L25387-L25388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25387-L25388)

```diff
-         for (let as = ws; as <= Ds; as++)
-           for (let ss = Ks; ss <= ls; ss++) this.drawn.fill(1, (as * Us + ss) * Hs + Fs, (as * Us + ss) * Hs + vs + 1)
+         for (let ix = Kx; ix <= hx; ix++)
+           for (let xx = cx; xx <= Jx; xx++) this.drawn.fill(1, (ix * Dx + xx) * ox + tx, (ix * Dx + xx) * ox + Sx + 1)
```

#### 3483. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25391` → after: `L25944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25944) · [Before (L25391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25391)

```diff
-         const Ks = ws.h,
+         const cx = Kx.d,
```

#### 3484. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25394` → after: `L25947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25947) · [Before (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25394)

```diff
-           as = Us * Ks,
+           ix = Dx * cx,
```

#### 3485. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25406` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25959) · [Before (L25406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25406)

```diff
-                   let ss = (Ts * as + ws) * Bs + Qs * Ks;
+                   let xx = (rx * ix + Kx) * Xx + Hx * cx;
```

#### 3486. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25413-L25415` → after: `L25966-L25968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R25966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L25966-L25968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L25966-L25968) · [Before (L25413-L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25413-L25415)

```diff
-                         const Ks = 1 & Qs ? Os - Ts : Ts - Os,
-                           ls = 2 & Qs ? As - ws : ws - As,
-                           Fs = 4 & Qs ? Ms - Ds : Ds - Ms;
+                         const cx = 1 & Hx ? Ix - rx : rx - Ix,
+                           Jx = 2 & Hx ? jx - Kx : Kx - jx,
+                           tx = 4 & Hx ? Nx - hx : hx - Nx;
```

#### 3487. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25456` → after: `L26009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26009) · [Before (L25456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25456)

```diff
-         return 0 === ss ? (this.size[1] + 2) * Qs : 1 === ss ? Qs : 1
+         return 0 === xx ? (this.size[1] + 2) * Hx : 1 === xx ? Hx : 1
```

#### 3488. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L25464` → after: `L26017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R26017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L26017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/91.js#L26017) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/91.js#L25464)

```diff
-       as = 3;
+       ix = 3;
```
