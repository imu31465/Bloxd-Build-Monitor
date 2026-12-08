# Changed — Bundle Modifications Report (Part 008 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `8 / 82` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (140 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L389-L412` → after: `L346-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L346-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L346-L359) · [Before (L389-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L389-L412)

```diff
-       return xx.nodes().forEach((function(xx) {
-         px = [], Px(xx), px.length && Zx.push(px)
-       })), Zx
-     }
-     var qx = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((xx => xx.key))
-         }
-         has(xx) {
-           return xx in this._keyIndices
- ... (8 more removed lines; see GitHub link above)
+ 
+       function mP(PP, JP) {
+         var RP, AP, fP, sP, SP, lP, wP, IP, gP, jP, vP = PP.constructor,
+           zP = vP.precision;
+         if (!PP.s || !JP.s) return JP.s ? JP.s = -JP.s : JP = new vP(PP), GP ? WP(JP, zP) : JP;
+         if (wP = PP.d, jP = JP.d, AP = JP.e, IP = PP.e, wP = wP.slice(), SP = IP - AP) {
+           for ((gP = SP < 0) ? (RP = wP, SP = -SP, lP = jP.length) : (RP = jP, AP = IP, lP = wP.length), SP > (fP = Math.max(Math.ceil(zP / 7), lP) + 2) && (SP = fP, RP.length = 1), RP.reverse(), fP = SP; fP--;) RP.push(0);
+           RP.reverse()
+         } else {
+           for ((gP = (fP = wP.length) < (lP = jP.length)) && (lP = fP), fP = 0; fP < lP; fP++)
+             if (wP[fP] != jP[fP]) {
+               gP = wP[fP] < jP[fP];
+               break
+             } SP = 0
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L414-L423` → after: `L361-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L361-L365) · [Before (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L414-L423)

```diff
-         add(xx, px) {
-           let gx = this._keyIndices,
-             Zx = String(xx);
-           if (!(Zx in gx)) {
-             let xx = this._arr,
-               Px = xx.length;
-             return gx[Zx] = Px, xx.push({
-               key: Zx,
-               priority: px
-             }), this._decrease(Px), !0
+         for (gP && (RP = wP, wP = jP, jP = RP, JP.s = -JP.s), lP = wP.length, fP = jP.length - lP; fP > 0; --fP) wP[lP++] = 0;
+         for (fP = jP.length; fP > SP;) {
+           if (wP[--fP] < jP[fP]) {
+             for (sP = fP; sP && 0 === wP[--sP];) wP[sP] = yP - 1;
+             --wP[sP], wP[fP] += yP
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L425-L450` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L367) · [Before (L425-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L425-L450)

```diff
-           return !1
-         }
-         removeMin() {
-           if (0 === this.size()) throw new Error("Queue underflow");
-           this._swap(0, this._arr.length - 1);
-           let xx = this._arr.pop();
-           return delete this._keyIndices[xx.key], this._heapify(0), xx.key
-         }
-         decrease(xx, px) {
-           let gx = this._keyIndices[xx];
-           if (void 0 === gx) throw new Error(`Key not found: ${xx}`);
-           let Zx = this._arr[gx].priority;
-           if (px > Zx) throw new Error(`New priority is greater than current priority. Key: ${xx} Old: ${Zx} New: ${px}`);
-           this._arr[gx].priority = px, this._decrease(gx)
-         }
-         _heapify(xx) {
- ... (10 more removed lines; see GitHub link above)
+           wP[fP] -= jP[fP]
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L452-L492` → after: `L369-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L369-L372) · [Before (L452-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L452-L492)

```diff
-         _swap(xx, px) {
-           let gx = this._arr,
-             Zx = this._keyIndices,
-             Px = gx[xx],
-             Ux = gx[px];
-           gx[xx] = Ux, gx[px] = Px, Zx[Ux.key] = xx, Zx[Px.key] = px
-         }
-       },
-       hx = () => 1;
- 
-     function nx(xx, px, gx, Zx) {
-       return function(xx, px, gx, Zx) {
-         let Px, Ux, bx = {},
-           Fx = new qx,
-           fx = function(xx) {
-             let px = xx.v !== Px ? xx.v : xx.w,
- ... (25 more removed lines; see GitHub link above)
+         for (; 0 === wP[--lP];) wP.pop();
+         for (; 0 === wP[0]; wP.shift()) --AP;
+         return wP[0] ? (JP.d = wP, JP.e = AP, GP ? WP(JP, zP) : JP) : new vP(0)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L494-L498` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L374-L379) · [Before (L494-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L494-L498)

```diff
-     function ox(xx, px, gx) {
-       return xx.nodes().reduce((function(Zx, Px) {
-         return Zx[Px] = nx(xx, Px, px, gx), Zx
-       }), {})
-     }
+       function OP(PP, JP, RP) {
+         var AP, fP = TP(PP),
+           sP = ZP(PP.d),
+           SP = sP.length;
+         return JP ? (RP && (AP = RP - SP) > 0 ? sP = sP.charAt(0) + "." + sP.slice(1) + aP(AP) : SP > 1 && (sP = sP.charAt(0) + "." + sP.slice(1)), sP = sP + (fP < 0 ? "e" : "e+") + fP) : fP < 0 ? (sP = "0." + aP(-fP - 1) + sP, RP && (AP = RP - SP) > 0 && (sP += aP(AP))) : fP >=  … [truncated]
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L500-L504` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L381-L383) · [Before (L500-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L500-L504)

```diff
-     function Lx(xx) {
-       let px = 0,
-         gx = [],
-         Zx = {},
-         Px = [];
+       function rP(PP, JP) {
+         if (PP.length > JP) return PP.length = JP, !0
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L507-L520` → after: `L386-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L386-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L386-L410) · [Before (L507-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L507-L520)

```diff
-         var Fx;
-         let fx = Zx[bx] = {
-           onStack: !0,
-           lowlink: px,
-           index: px++
-         };
-         if (gx.push(bx), null == (Fx = xx.successors(bx)) || Fx.forEach((function(xx) {
-             if (xx in Zx) {
-               let px = Zx[xx];
-               null != px && px.onStack && (fx.lowlink = Math.min(fx.lowlink, px.index))
-             } else {
-               Ux(xx);
-               let px = Zx[xx];
-               px && (fx.lowlink = Math.min(fx.lowlink, px.lowlink))
+         if (!PP || "object" !== typeof PP) throw Error(lP + "Object expected");
+         var JP, RP, AP, fP = ["precision", 1, sP, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
+         for (JP = 0; JP < fP.length; JP += 3)
+           if (void 0 !== (AP = PP[RP = fP[JP]])) {
+             if (!(gP(AP) === AP && AP >= fP[JP + 1] && AP <= fP[JP + 2])) throw Error(wP + RP + ": " + AP);
+             this[RP] = AP
+           } if (void 0 !== (AP = PP[RP = "LN10"])) {
+           if (AP != Math.LN10) throw Error(wP + RP + ": " + AP);
+           this[RP] = new this(AP)
+         }
+         return this
+       }
+       SP = function PP(JP) {
+         var RP, AP, fP;
+ 
+         function sP(PP) {
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L522-L529` → after: `L412-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L412-L416) · [Before (L522-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L522-L529)

```diff
-           })), fx.lowlink === fx.index) {
-           let xx, px = [];
-           do {
-             xx = gx.pop();
-             let Px = Zx[xx];
-             Px && (Px.onStack = !1), px.push(xx)
-           } while (bx !== xx);
-           Px.push(px)
+             return PP === ~~PP && PP < 1e7 ? (JP.e = 0, void(JP.d = [PP])) : iP(JP, PP.toString())
+           }
+           if ("string" !== typeof PP) throw Error(wP + PP);
+           if (45 === PP.charCodeAt(0) ? (PP = PP.slice(1), JP.s = -1) : JP.s = 1, !vP.test(PP)) throw Error(wP + PP);
+           iP(JP, PP)
```

#### 29. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L538-L542` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L455-L460) · [Before (L538-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L538-L542)

```diff
-       return Lx(xx).filter((function(px) {
-         var gx;
-         let Zx = px[0];
-         return !!Zx && (px.length > 1 || 1 === px.length && (null != (gx = xx.outEdges(Zx, Zx)) ? gx : []).length > 0)
-       }))
+       var JP = -1,
+         RP = null == PP ? 0 : PP.length;
+       for (this.clear(); ++JP < RP;) {
+         var AP = PP[JP];
+         this.set(AP[0], AP[1])
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L544` → after: `L462-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L462-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L462-L473) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L544)

```diff
-     var Cx = () => 1;
+     lP.prototype.clear = AP, lP.prototype.delete = fP, lP.prototype.get = sP, lP.prototype.has = SP, lP.prototype.set = GP, PP.exports = lP
+   },
+   7420: (PP, JP, RP) => {
+     var AP = RP(7325)(RP(7196), "Map");
+     PP.exports = AP
+   },
+   7305: (PP, JP, RP) => {
+     var AP = RP(7308),
+       fP = RP(7428),
+       sP = RP(7449),
+       SP = RP(7456),
+       GP = RP(7459);
```

#### 31. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L546-L590` → after: `L475-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L475-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L475-L480) · [Before (L546-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L546-L590)

```diff
-     function Hx(xx, px, gx) {
-       return function(xx, px, gx) {
-         let Zx = {},
-           Px = xx.nodes();
-         return Px.forEach((function(xx) {
-           let Ux = {};
-           Zx[xx] = Ux, Ux[xx] = {
-             distance: 0,
-             predecessor: ""
-           }, Px.forEach((function(px) {
-             xx !== px && (Ux[px] = {
-               distance: Number.POSITIVE_INFINITY,
-               predecessor: ""
-             })
-           })), gx(xx).forEach((function(gx) {
-             let Zx = gx.v === xx ? gx.w : gx.v,
- ... (29 more removed lines; see GitHub link above)
+     function lP(PP) {
+       var JP = -1,
+         RP = null == PP ? 0 : PP.length;
+       for (this.clear(); ++JP < RP;) {
+         var AP = PP[JP];
+         this.set(AP[0], AP[1])
```

#### 32. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L592` → after: `L482-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L482-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L482-L496) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L592)

```diff
-     };
+     }
+     lP.prototype.clear = AP, lP.prototype.delete = fP, lP.prototype.get = sP, lP.prototype.has = SP, lP.prototype.set = GP, PP.exports = lP
+   },
+   7861: (PP, JP, RP) => {
+     var AP = RP(7325)(RP(7196), "Promise");
+     PP.exports = AP
+   },
+   7863: (PP, JP, RP) => {
+     var AP = RP(7325)(RP(7196), "Set");
+     PP.exports = AP
+   },
+   7695: (PP, JP, RP) => {
+     var AP = RP(7305),
+       fP = RP(7698),
+       sP = RP(7700);
```

#### 33. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L595-L603` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L499-L501) · [Before (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L595-L603)

```diff
-       let px = {},
-         gx = {},
-         Zx = [];
-       if (xx.sinks().forEach((function Px(Ux) {
-           var bx;
-           if (Ux in gx) throw new Bx;
-           Ux in px || (gx[Ux] = !0, px[Ux] = !0, null == (bx = xx.predecessors(Ux)) || bx.forEach(Px), delete gx[Ux], Zx.push(Ux))
-         })), Object.keys(px).length !== xx.nodeCount()) throw new Bx;
-       return Zx
+       var JP = -1,
+         RP = null == PP ? 0 : PP.length;
+       for (this.__data__ = new AP; ++JP < RP;) this.add(PP[JP])
```

#### 34. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L607-L611` → after: `L514-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L514-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L514-L541) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L607-L611)

```diff
-       try {
-         ex(xx)
-       } catch (px) {
-         if (px instanceof Bx) return !1;
-         throw px
+       var JP = this.__data__ = new AP(PP);
+       this.size = JP.size
+     }
+     wP.prototype.clear = fP, wP.prototype.delete = sP, wP.prototype.get = SP, wP.prototype.has = GP, wP.prototype.set = lP, PP.exports = wP
+   },
+   7225: (PP, JP, RP) => {
+     var AP = RP(7196).Symbol;
+     PP.exports = AP
+   },
+   7723: (PP, JP, RP) => {
+     var AP = RP(7196).Uint8Array;
+     PP.exports = AP
+   },
+   7872: (PP, JP, RP) => {
+     var AP = RP(7325)(RP(7196), "WeakMap");
+     PP.exports = AP
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L615-L626` → after: `L552-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L552-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L552-L559) · [Before (L615-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L615-L626)

```diff
- 
-     function yx(xx, px, gx, Zx, Px) {
-       Array.isArray(px) || (px = [px]);
-       let Ux = px => {
-           var gx;
-           return null != (gx = xx.isDirected() ? xx.successors(px) : xx.neighbors(px)) ? gx : []
-         },
-         bx = {};
-       return px.forEach((function(px) {
-         if (!xx.hasNode(px)) throw new Error("Graph does not have node: " + px);
-         Px = Dx(xx, px, "post" === gx, bx, Ux, Zx, Px)
-       })), Px
+   },
+   7770: PP => {
+     PP.exports = function(PP, JP) {
+       for (var RP = -1, AP = null == PP ? 0 : PP.length, fP = 0, sP = []; ++RP < AP;) {
+         var SP = PP[RP];
+         JP(SP, RP, PP) && (sP[fP++] = SP)
+       }
+       return sP
```

#### 36. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L628-L632` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L561-L565) · [Before (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L628-L632)

```diff
- 
-     function Dx(xx, px, gx, Zx, Px, Ux, bx) {
-       return px in Zx || (Zx[px] = !0, gx || (bx = Ux(bx, px)), Px(px).forEach((function(px) {
-         bx = Dx(xx, px, gx, Zx, Px, Ux, bx)
-       })), gx && (bx = Ux(bx, px))), bx
+   },
+   8093: (PP, JP, RP) => {
+     var AP = RP(8099);
+     PP.exports = function(PP, JP) {
+       return !!(null == PP ? 0 : PP.length) && AP(PP, JP, 0) > -1
```

#### 37. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L634-L638` → after: `L567-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L567-L572) · [Before (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L634-L638)

```diff
- 
-     function Jx(xx, px, gx) {
-       return yx(xx, px, gx, (function(xx, px) {
-         return xx.push(px), xx
-       }), [])
+   },
+   8118: PP => {
+     PP.exports = function(PP, JP, RP) {
+       for (var AP = -1, fP = null == PP ? 0 : PP.length; ++AP < fP;)
+         if (RP(JP, PP[AP])) return !0;
+       return !1
```

#### 38. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L640-L642` → after: `L574-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L574-L592) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L640-L642)

```diff
- 
-     function Qx(xx, px) {
-       return Jx(xx, px, "post")
+   },
+   7784: (PP, JP, RP) => {
+     var AP = RP(7791),
+       fP = RP(7605),
+       sP = RP(7259),
+       SP = RP(7797),
+       GP = RP(7577),
+       lP = RP(7814),
+       wP = Object.prototype.hasOwnProperty;
+     PP.exports = function(PP, JP) {
+       var RP = sP(PP),
+         IP = !RP && fP(PP),
+         gP = !RP && !IP && SP(PP),
+         jP = !RP && !IP && !gP && lP(PP),
+         vP = RP || IP || gP || jP,
+         yP = vP ? AP(PP.length, String) : [],
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L644-L646` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L594-L598) · [Before (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L644-L646)

```diff
- 
-     function Kx(xx, px) {
-       return Jx(xx, px, "pre")
+   },
+   7476: PP => {
+     PP.exports = function(PP, JP) {
+       for (var RP = -1, AP = null == PP ? 0 : PP.length, fP = Array(AP); ++RP < AP;) fP[RP] = JP(PP[RP], RP, PP);
+       return fP
```

#### 40. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L648-L677` → after: `L600-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L600-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L600-L603) · [Before (L648-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L648-L677)

```diff
- 
-     function Wx(xx, px) {
-       var gx;
-       let Zx, Px = new fx,
-         Ux = {},
-         bx = new qx;
- 
-       function Fx(xx) {
-         let gx = xx.v === Zx ? xx.w : xx.v,
-           Px = bx.priority(gx);
-         if (void 0 !== Px) {
-           let Fx = px(xx);
-           Fx < Px && (Ux[gx] = Zx, bx.decrease(gx, Fx))
-         }
-       }
-       if (0 === xx.nodeCount()) return Px;
- ... (14 more removed lines; see GitHub link above)
+   },
+   7594: PP => {
+     PP.exports = function(PP, JP) {
+       for (var RP = -1, AP = JP.length, fP = PP.length; ++RP < AP;) PP[fP + RP] = JP[RP];
```

#### 41. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L680-L705` → after: `L606-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L606-L611) · [Before (L680-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L680-L705)

```diff
- 
-     function tx(xx, px, gx, Zx) {
-       return function(xx, px, gx, Zx) {
-         if (void 0 === gx) return nx(xx, px, gx, Zx);
-         let Px = !1,
-           Ux = xx.nodes();
-         for (let bx = 0; bx < Ux.length; bx++) {
-           let Fx = Ux[bx];
-           if (void 0 === Fx) continue;
-           let fx = Zx(Fx);
-           for (let xx = 0; xx < fx.length; xx++) {
-             let px = fx[xx];
-             if (!px) continue;
-             let Zx = px.v === Fx ? px.v : px.w;
-             gx({
-               v: Zx,
- ... (10 more removed lines; see GitHub link above)
+   },
+   7704: PP => {
+     PP.exports = function(PP, JP) {
+       for (var RP = -1, AP = null == PP ? 0 : PP.length; ++RP < AP;)
+         if (JP(PP[RP], RP, PP)) return !0;
+       return !1
```

#### 42. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L707-L712` → after: `L613-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L613-L616) · [Before (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L707-L712)

```diff
-     var Ox = fx;
- 
-     function Vx(xx, px, gx, Zx) {
-       let Px = Zx;
-       for (; xx.hasNode(Px);) Px = Ax(Zx);
-       return gx.dummy = px, xx.setNode(Px, gx), Px
+   },
+   8177: PP => {
+     PP.exports = function(PP) {
+       return PP.split("")
```

#### 43. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L714-L722` → after: `L618-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L618-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L618-L648) · [Before (L714-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L714-L722)

```diff
- 
-     function Mx(xx) {
-       let px = new Ox({
-         multigraph: xx.isMultigraph()
-       }).setGraph(xx.graph());
-       return xx.nodes().forEach((gx => {
-         xx.children(gx).length || px.setNode(gx, xx.node(gx))
-       })), xx.edges().forEach((gx => {
-         px.setEdge(gx, xx.edge(gx))
+   },
+   7393: (PP, JP, RP) => {
+     var AP = RP(7397);
+     PP.exports = function(PP, JP) {
+       for (var RP = PP.length; RP--;)
+         if (AP(PP[RP][0], JP)) return RP;
+       return -1
+     }
+   },
+   8336: (PP, JP, RP) => {
+     var AP = RP(8031);
+     PP.exports = function(PP, JP, RP) {
+       "__proto__" == JP && AP ? AP(PP, JP, {
+         configurable: !0,
+         enumerable: !0,
+         value: RP,
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L725-L736` → after: `L651-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L651-L659) · [Before (L725-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L725-L736)

```diff
- 
-     function Gx(xx, px) {
-       let gx, Zx, Px = xx.x,
-         Ux = xx.y,
-         bx = px.x - Px,
-         Fx = px.y - Ux,
-         fx = xx.width / 2,
-         zx = xx.height / 2;
-       if (!bx && !Fx) throw new Error("Not possible to find intersection inside of the rectangle");
-       return Math.abs(Fx) * fx > Math.abs(bx) * zx ? (Fx < 0 && (zx = -zx), gx = zx * bx / Fx, Zx = zx) : (bx < 0 && (fx = -fx), gx = fx, Zx = fx * Fx / bx), {
-         x: Px + gx,
-         y: Ux + Zx
+   },
+   8258: (PP, JP, RP) => {
+     var AP = RP(7215);
+     PP.exports = function(PP, JP, RP) {
+       for (var fP = -1, sP = PP.length; ++fP < sP;) {
+         var SP = PP[fP],
+           GP = JP(SP);
+         if (null != GP && (void 0 === lP ? GP === GP && !AP(GP) : RP(GP, lP))) var lP = GP,
+           wP = SP
```

#### 45. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L739-L754` → after: `L663-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L663-L668) · [Before (L739-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L739-L754)

```diff
- 
-     function Sx(xx) {
-       let px = xp(mx(xx) + 1).map((() => []));
-       return xx.nodes().forEach((gx => {
-         let Zx = xx.node(gx),
-           Px = Zx.rank;
-         void 0 !== Px && (px[Px] || (px[Px] = []), px[Px][Zx.order] = gx)
-       })), px
-     }
- 
-     function ux(xx, px, gx, Zx) {
-       let Px = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (Px.rank = gx, Px.order = Zx), Vx(xx, "border", Px, px)
+   },
+   8103: PP => {
+     PP.exports = function(PP, JP, RP, AP) {
+       for (var fP = PP.length, sP = RP + (AP ? 1 : -1); AP ? sP-- : ++sP < fP;)
+         if (JP(PP[sP], sP, PP)) return sP;
+       return -1
```

#### 46. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L756-L769` → after: `L670-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L670-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L670-L679) · [Before (L756-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L756-L769)

```diff
-     var ix = 65535;
- 
-     function rx(xx, px) {
-       if (px.length > ix) {
-         let gx = function(xx) {
-           let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ix,
-             gx = [];
-           for (let Zx = 0; Zx < xx.length; Zx += px) {
-             let Px = xx.slice(Zx, Zx + px);
-             gx.push(Px)
-           }
-           return gx
-         }(px);
-         return xx(...gx.map((px => xx(...px))))
+   },
+   7592: (PP, JP, RP) => {
+     var AP = RP(7594),
+       fP = RP(7599);
+     PP.exports = function PP(JP, RP, sP, SP, GP) {
+       var lP = -1,
+         wP = JP.length;
+       for (sP || (sP = fP), GP || (GP = []); ++lP < wP;) {
+         var IP = JP[lP];
+         RP > 0 && sP(IP) ? RP > 1 ? PP(IP, RP - 1, sP, SP, GP) : AP(GP, IP) : SP || (GP[GP.length] = IP)
```

#### 47. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L771-L779` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L681) · [Before (L771-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L771-L779)

```diff
-       return xx(...px)
-     }
- 
-     function mx(xx) {
-       let px = xx.nodes().map((px => {
-         let gx = xx.node(px).rank;
-         return void 0 === gx ? Number.MIN_VALUE : gx
-       }));
-       return rx(Math.max, px)
+       return GP
```

#### 48. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L781-L788` → after: `L683-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L683-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L683-L692) · [Before (L781-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L781-L788)

```diff
- 
-     function Ex(xx, px) {
-       let gx = Date.now();
-       try {
-         return px()
-       } finally {
-         console.log(xx + " time: " + (Date.now() - gx) + "ms")
-       }
+   },
+   7958: (PP, JP, RP) => {
+     var AP = RP(7961)();
+     PP.exports = AP
+   },
+   7953: (PP, JP, RP) => {
+     var AP = RP(7958),
+       fP = RP(7780);
+     PP.exports = function(PP, JP) {
+       return PP && AP(PP, JP, fP)
```

#### 49. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L790-L792` → after: `L694-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L694-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L694-L700) · [Before (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L790-L792)

```diff
- 
-     function jx(xx, px) {
-       return px()
+   },
+   7285: (PP, JP, RP) => {
+     var AP = RP(7287),
+       fP = RP(7480);
+     PP.exports = function(PP, JP) {
+       for (var RP = 0, sP = (JP = AP(JP, PP)).length; null != PP && RP < sP;) PP = PP[fP(JP[RP++])];
+       return RP && RP == sP ? PP : void 0
```

#### 50. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L794-L797` → after: `L702-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L702-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L702-L708) · [Before (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L794-L797)

```diff
-     var Rx = 0;
- 
-     function Ax(xx) {
-       return xx + "" + ++Rx
+   },
+   7758: (PP, JP, RP) => {
+     var AP = RP(7594),
+       fP = RP(7259);
+     PP.exports = function(PP, JP, RP) {
+       var sP = JP(PP);
+       return fP(PP) ? sP : AP(sP, RP(PP))
```

#### 51. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L799-L807` → after: `L710-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L710-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L710-L717) · [Before (L799-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L799-L807)

```diff
- 
-     function xp(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == px && (px = xx, xx = 0);
-       let Zx = xx => xx < px;
-       gx < 0 && (Zx = xx => px < xx);
-       let Px = [];
-       for (let Ux = xx; Zx(Ux); Ux += gx) Px.push(Ux);
-       return Px
+   },
+   7222: (PP, JP, RP) => {
+     var AP = RP(7225),
+       fP = RP(7233),
+       sP = RP(7238),
+       SP = AP ? AP.toStringTag : void 0;
+     PP.exports = function(PP) {
+       return null == PP ? void 0 === PP ? "[object Undefined]" : "[object Null]" : SP && SP in Object(PP) ? fP(PP) : sP(PP)
```

#### 52. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L809-L813` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L719-L722) · [Before (L809-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L809-L813)

```diff
- 
-     function pp(xx, px) {
-       let gx = {};
-       for (let Zx of px) void 0 !== xx[Zx] && (gx[Zx] = xx[Zx]);
-       return gx
+   },
+   8262: PP => {
+     PP.exports = function(PP, JP) {
+       return PP > JP
```

#### 53. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L815-L821` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L724-L727) · [Before (L815-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L815-L821)

```diff
- 
-     function gp(xx, px) {
-       let gx;
-       return gx = "string" == typeof px ? xx => xx[px] : px, Object.entries(xx).reduce(((xx, px) => {
-         let [Zx, Px] = px;
-         return xx[Zx] = gx(Px, Zx), xx
-       }), {})
+   },
+   7899: PP => {
+     PP.exports = function(PP, JP) {
+       return null != PP && JP in Object(PP)
```

#### 54. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L823-L842` → after: `L729-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L729-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L729-L735) · [Before (L823-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L823-L842)

```diff
-     var Zp = "\0";
- 
-     function Pp(xx, px, gx) {
-       var Zx, Px, Ux, bx, Fx, fx;
-       if (!(xx && px && gx && "edge" === px.dummy && "edge" === gx.dummy && px.edgeObj && gx.edgeObj && xx[px.edgeObj.v] && xx[gx.edgeObj.v] && xx[px.edgeObj.w] && xx[gx.edgeObj.w])) return 0;
-       let zx = !0;
-       px.edgeObj.w === gx.edgeObj.w && (zx = !1);
-       let kx = zx ? null != (Px = null == (Zx = xx[px.edgeObj.v]) ? void 0 : Zx.rank) ? Px : NaN : null != (bx = null == (Ux = xx[px.edgeObj.w]) ? void 0 : Ux.rank) ? bx : NaN,
-         sx = Object.entries(xx).find((xx => {
-           var gx, Zx;
-           return (null == (gx = xx[1].edgeObj) ? void 0 : gx.v) === px.edgeObj.v && (null == (Zx = xx[1].edgeObj) ? void 0 : Zx.w) === px.edgeObj.w && xx[1].rank === kx
-         })),
-         ax = Object.entries(xx).find((xx => {
-           var px, Zx;
-           return (null == (px = xx[1].edgeObj) ? void 0 : px.v) === gx.edgeObj.v && (null == (Zx = xx[1].edgeObj) ? void 0 : Zx.w) === gx.edgeObj.w && xx[1].rank === kx
-         }));
- ... (4 more removed lines; see GitHub link above)
+   },
+   8099: (PP, JP, RP) => {
+     var AP = RP(8103),
+       fP = RP(8107),
+       sP = RP(8109);
+     PP.exports = function(PP, JP, RP) {
+       return JP === JP ? sP(PP, JP, RP) : AP(PP, fP, RP)
```

#### 55. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L844-L847` → after: `L737-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L737-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L737-L742) · [Before (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L844-L847)

```diff
-     var Up = "3.1.1";
- 
-     function bp(xx) {
-       xx._prev._next = xx._next, xx._next._prev = xx._prev, delete xx._next, delete xx._prev
+   },
+   7607: (PP, JP, RP) => {
+     var AP = RP(7222),
+       fP = RP(7243);
+     PP.exports = function(PP) {
+       return fP(PP) && "[object Arguments]" == AP(PP)
```

#### 56. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L849-L851` → after: `L744-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L744-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L744-L749) · [Before (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L849-L851)

```diff
- 
-     function Fp(xx, px) {
-       if ("_next" !== xx && "_prev" !== xx) return px
+   },
+   7676: (PP, JP, RP) => {
+     var AP = RP(7684),
+       fP = RP(7243);
+     PP.exports = function PP(JP, RP, sP, SP, GP) {
+       return JP === RP || (null == JP || null == RP || !fP(JP) && !fP(RP) ? JP !== JP && RP !== RP : AP(JP, RP, sP, SP, PP, GP))
```

#### 57. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L853-L873` → after: `L751-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L751-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L751-L784) · [Before (L853-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L853-L873)

```diff
-     var fp = class {
-         constructor() {
-           Px(this, "_sentinel");
-           let xx = {};
-           xx._next = xx._prev = xx, this._sentinel = xx
-         }
-         dequeue() {
-           let xx = this._sentinel,
-             px = xx._prev;
-           if (px !== xx) return bp(px), px
-         }
-         enqueue(xx) {
-           let px = this._sentinel;
-           xx._prev && xx._next && bp(xx), xx._next = px._next, px._next._prev = xx, px._next = xx, xx._prev = px
-         }
-         toString() {
- ... (5 more removed lines; see GitHub link above)
+   },
+   7684: (PP, JP, RP) => {
+     var AP = RP(7639),
+       fP = RP(7687),
+       sP = RP(7720),
+       SP = RP(7745),
+       GP = RP(7854),
+       lP = RP(7259),
+       wP = RP(7797),
+       IP = RP(7814),
+       gP = "[object Arguments]",
+       jP = "[object Array]",
+       vP = "[object Object]",
+       yP = Object.prototype.hasOwnProperty;
+     PP.exports = function(PP, JP, RP, zP, pP, xP) {
+       var LP = lP(PP),
+ ... (18 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L875-L926` → after: `L786-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L786-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L786-L811) · [Before (L875-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L875-L926)

```diff
-       },
-       zp = () => 1;
- 
-     function kp(xx, px) {
-       if (xx.nodeCount() <= 1) return [];
-       let gx = function(xx, px) {
-         let gx = new Ox,
-           Zx = 0,
-           Px = 0;
-         xx.nodes().forEach((xx => {
-           gx.setNode(xx, {
-             v: xx,
-             in: 0,
-             out: 0
-           })
-         })), xx.edges().forEach((xx => {
- ... (36 more removed lines; see GitHub link above)
+       }
+       return !!hP && (xP || (xP = new AP), SP(PP, JP, RP, zP, pP, xP))
+     }
+   },
+   7633: (PP, JP, RP) => {
+     var AP = RP(7639),
+       fP = RP(7676);
+     PP.exports = function(PP, JP, RP, sP) {
+       var SP = RP.length,
+         GP = SP,
+         lP = !sP;
+       if (null == PP) return !GP;
+       for (PP = Object(PP); SP--;) {
+         var wP = RP[SP];
+         if (lP && wP[2] ? wP[1] !== PP[wP[0]] : !(wP[0] in PP)) return !1
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L928-L929` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L813-L814) · [Before (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L928-L929)

```diff
-         return Ux
-       }(gx.graph, gx.buckets, gx.zeroIdx).flatMap((px => xx.outEdges(px.v, px.w) || []))
+       }
+       return !0
```

#### 60. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L931-L947` → after: `L816-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L816-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L816-L819) · [Before (L931-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L931-L947)

```diff
- 
-     function sp(xx, px, gx, Zx, Px) {
-       let Ux = [],
-         bx = Px ? Ux : void 0;
-       return (xx.inEdges(Zx.v) || []).forEach((Zx => {
-         let bx = xx.edge(Zx),
-           Fx = xx.node(Zx.v);
-         Px && Ux.push({
-           v: Zx.v,
-           w: Zx.w
-         }), Fx.out -= bx, ap(px, gx, Fx)
-       })), (xx.outEdges(Zx.v) || []).forEach((Zx => {
-         let Px = xx.edge(Zx),
-           Ux = Zx.w,
-           bx = xx.node(Ux);
-         bx.in -= Px, ap(px, gx, bx)
- ... (1 more removed lines; see GitHub link above)
+   },
+   8107: PP => {
+     PP.exports = function(PP) {
+       return PP !== PP
```

#### 61. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L949-L952` → after: `L821-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L821-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L821-L834) · [Before (L949-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L949-L952)

```diff
- 
-     function ap(xx, px, gx) {
-       var Zx, Px, Ux;
-       gx.out ? gx.in ? null == (Ux = xx[gx.out - gx.in + px]) || Ux.enqueue(gx) : null == (Px = xx[xx.length - 1]) || Px.enqueue(gx) : null == (Zx = xx[0]) || Zx.enqueue(gx)
+   },
+   7327: (PP, JP, RP) => {
+     var AP = RP(7331),
+       fP = RP(7337),
+       sP = RP(7181),
+       SP = RP(7345),
+       GP = /^\[object .+?Constructor\]$/,
+       lP = Function.prototype,
+       wP = Object.prototype,
+       IP = lP.toString,
+       gP = wP.hasOwnProperty,
+       jP = RegExp("^" + IP.call(gP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
+     PP.exports = function(PP) {
+       return !(!sP(PP) || fP(PP)) && (AP(PP) ? jP : GP).test(SP(PP))
```

#### 62. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L954-L965` → after: `L836-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L836-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L836-L933) · [Before (L954-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L954-L965)

```diff
- 
-     function wp(xx, px) {
-       var gx;
-       ("greedy" === xx.graph().acyclicer ? kp(xx, (gx = xx, xx => gx.edge(xx).weight)) : function(xx, px) {
-         let gx = [],
-           Zx = {},
-           Px = {};
- 
-         function Ux(px) {
-           Object.hasOwn(Px, px) || (Px[px] = !0, Zx[px] = !0, xx.outEdges(px).forEach((xx => {
-             Object.hasOwn(Zx, xx.w) ? gx.push(xx) : Ux(xx.w)
-           })), delete Zx[px])
+   },
+   7819: (PP, JP, RP) => {
+     var AP = RP(7222),
+       fP = RP(7569),
+       sP = RP(7243),
+       SP = {};
+     SP["[object Float32Array]"] = SP["[object Float64Array]"] = SP["[object Int8Array]"] = SP["[object Int16Array]"] = SP["[object Int32Array]"] = SP["[object Uint8Array]"] = SP["[object Uint8ClampedArray]"] = SP["[object Uint16Array]"] = SP["[object Uint32Array]"] = !0, SP["[obj … [truncated]
+       return sP(PP) && fP(PP.length) && !!SP[AP(PP)]
+     }
+   },
+   7618: (PP, JP, RP) => {
+     var AP = RP(7624),
+       fP = RP(7890),
+       sP = RP(7911),
+       SP = RP(7259),
+       GP = RP(7919);
+ ... (82 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L967-L991` → after: `L935-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L935-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L935-L937) · [Before (L967-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L967-L991)

```diff
- 
-         function bx(Ux) {
-           var Fx;
-           Object.hasOwn(Px, Ux) || (Px[Ux] = !0, Zx[Ux] = !0, null == (Fx = xx.outEdges(Ux)) || Fx.forEach((Px => {
-             var Fx, fx;
-             Object.hasOwn(Zx, Px.w) || (null == (Fx = px.node(Ux)) ? void 0 : Fx.rank) > (null == (fx = px.node(Px.w)) ? void 0 : fx.rank) && function(xx, px, gx) {
-               let Zx = new Set;
- 
-               function Px(px) {
-                 var Ux;
-                 if (xx.sources().includes(px)) return !0;
-                 Zx.add(px);
-                 for (let bx of null != (Ux = xx.inEdges(px)) ? Ux : [])
-                   if ((bx.v !== gx.v || bx.w !== gx.w) && !Zx.has(bx.v) && Px(bx.v)) return !0;
-                 return !1
-               }
- ... (9 more removed lines; see GitHub link above)
+       }));
+       return GP(vP, (function(PP, JP) {
+         return wP(PP, JP, RP)
```

#### 64. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L994-L1017` → after: `L940-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L940-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L940-L945) · [Before (L994-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L994-L1017)

```diff
- 
-     function Np(xx) {
-       xx.graph().dummyChains = [], xx.edges().forEach((px => function(xx, px) {
-         let gx, Zx, Px, Ux = px.v,
-           bx = xx.node(Ux).rank,
-           Fx = px.w,
-           fx = xx.node(Fx).rank,
-           zx = px.name,
-           kx = xx.edge(px),
-           sx = kx.labelRank;
-         if (fx === bx + 1) return;
-         for (xx.removeEdge(px), Px = 0, ++bx; bx < fx; ++Px, ++bx) kx.points = [], Zx = {
-           width: 0,
-           height: 0,
-           edgeLabel: kx,
-           edgeObj: px,
- ... (8 more removed lines; see GitHub link above)
+   },
+   7925: PP => {
+     PP.exports = function(PP) {
+       return function(JP) {
+         return null == JP ? void 0 : JP[PP]
+       }
```

#### 65. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1019-L1030` → after: `L947-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L947-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L947-L953) · [Before (L1019-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1019-L1030)

```diff
- 
-     function lp(xx) {
-       let px = {};
-       xx.sources().forEach((function gx(Zx) {
-         let Px = xx.node(Zx);
-         if (Object.hasOwn(px, Zx)) return Px.rank;
-         px[Zx] = !0;
-         let Ux = xx.outEdges(Zx),
-           bx = Ux ? Ux.map((px => null == px ? Number.POSITIVE_INFINITY : gx(px.w) - xx.edge(px).minlen)) : [],
-           Fx = rx(Math.min, bx);
-         return Fx === Number.POSITIVE_INFINITY && (Fx = 0), Px.rank = Fx
-       }))
+   },
+   7929: (PP, JP, RP) => {
+     var AP = RP(7285);
+     PP.exports = function(PP) {
+       return function(JP) {
+         return AP(JP, PP)
+       }
```

#### 66. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1032-L1034` → after: `L955-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L955-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L955-L961) · [Before (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1032-L1034)

```diff
- 
-     function Ip(xx, px) {
-       return xx.node(px.w).rank - xx.node(px.v).rank - xx.edge(px).minlen
+   },
+   7548: PP => {
+     var JP = Math.ceil,
+       RP = Math.max;
+     PP.exports = function(PP, AP, fP, sP) {
+       for (var SP = -1, GP = RP(JP((AP - PP) / (fP || 1)), 0), lP = Array(GP); GP--;) lP[sP ? GP : ++SP] = PP, PP += fP;
+       return lP
```

#### 67. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1036-L1044` → after: `L963-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L963-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L963-L991) · [Before (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1036-L1044)

```diff
-     var cp = function(xx) {
-       let px = new Ox({
-           directed: !1
-         }),
-         gx = xx.nodes();
-       if (0 === gx.length) throw new Error("Graph must have at least one node");
-       let Zx, Px, Ux = gx[0],
-         bx = xx.nodeCount();
-       for (px.setNode(Ux, {}); vp(px, xx) < bx && (Zx = dp(px, xx), Zx);) Px = px.hasNode(Zx.v) ? Ip(xx, Zx) : -Ip(xx, Zx), Yp(px, xx, Px);
+   },
+   7993: (PP, JP, RP) => {
+     var AP = RP(7911),
+       fP = RP(8002),
+       sP = RP(8018);
+     PP.exports = function(PP, JP) {
+       return sP(fP(PP, JP, AP), PP + "")
+     }
+   },
+   8022: (PP, JP, RP) => {
+     var AP = RP(8026),
+       fP = RP(8031),
+       sP = RP(7911),
+       SP = fP ? function(PP, JP) {
+         return fP(PP, "toString", {
+           configurable: !0,
+ ... (13 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1058-L1063` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L994-L1001) · [Before (L1058-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1058-L1063)

```diff
- 
-     function dp(xx, px) {
-       return px.edges().reduce(((gx, Zx) => {
-         let Px = Number.POSITIVE_INFINITY;
-         return xx.hasNode(Zx.v) !== xx.hasNode(Zx.w) && (Px = Ip(px, Zx)), Px < gx[0] ? [Px, Zx] : gx
-       }), [Number.POSITIVE_INFINITY, null])[1]
+   },
+   8404: (PP, JP, RP) => {
+     var AP = RP(7944);
+     PP.exports = function(PP, JP) {
+       var RP;
+       return AP(PP, (function(PP, AP, fP) {
+         return !(RP = JP(PP, AP, fP))
+       })), !!RP
```

#### 69. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1065-L1067` → after: `L1003-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1003-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1003-L1008) · [Before (L1065-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1065-L1067)

```diff
- 
-     function Yp(xx, px, gx) {
-       xx.nodes().forEach((xx => px.node(xx).rank += gx))
+   },
+   7971: PP => {
+     PP.exports = function(PP, JP) {
+       var RP = PP.length;
+       for (PP.sort(JP); RP--;) PP[RP] = PP[RP].value;
+       return PP
```

#### 70. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1069-L1090` → after: `L1010-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1010-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1010-L1014) · [Before (L1069-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1069-L1090)

```diff
-     var {
-       preorder: qp,
-       postorder: hp
-     } = cx, np = op;
- 
-     function op(xx) {
-       xx = function(xx) {
-         let px = (new Ox).setGraph(xx.graph());
-         return xx.nodes().forEach((gx => px.setNode(gx, xx.node(gx)))), xx.edges().forEach((gx => {
-           let Zx = px.edge(gx.v, gx.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             Px = xx.edge(gx);
-           px.setEdge(gx.v, gx.w, {
-             weight: Zx.weight + Px.weight,
- ... (6 more removed lines; see GitHub link above)
+   },
+   7791: PP => {
+     PP.exports = function(PP, JP) {
+       for (var RP = -1, AP = Array(PP); ++RP < PP;) AP[RP] = JP(RP);
+       return AP
```

#### 71. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1092-L1099` → after: `L1016-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1016-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1016-L1029) · [Before (L1092-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1092-L1099)

```diff
- 
-     function Lp(xx, px) {
-       let gx = hp(xx, xx.nodes());
-       gx = gx.slice(0, gx.length - 1), gx.forEach((gx => function(xx, px, gx) {
-         let Zx = xx.node(gx).parent,
-           Px = xx.edge(gx, Zx);
-         Px.cutvalue = Tp(xx, px, gx)
-       }(xx, px, gx)))
+   },
+   7467: (PP, JP, RP) => {
+     var AP = RP(7225),
+       fP = RP(7476),
+       sP = RP(7259),
+       SP = RP(7215),
+       GP = AP ? AP.prototype : void 0,
+       lP = GP ? GP.toString : void 0;
+     PP.exports = function PP(JP) {
+       if ("string" == typeof JP) return JP;
+       if (sP(JP)) return fP(JP, PP) + "";
+       if (SP(JP)) return lP ? lP.call(JP) : "";
+       var RP = JP + "";
+       return "0" == RP && 1 / JP == -1 / 0 ? "-0" : RP
```

#### 72. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1101-L1103` → after: `L1031-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1031-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1031-L1056) · [Before (L1101-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1101-L1103)

```diff
- 
-     function Tp(xx, px, gx) {
-       let Zx = xx.node(gx).parent,
+   },
+   7211: (PP, JP, RP) => {
+     var AP = RP(7213),
+       fP = /^\s+/;
+     PP.exports = function(PP) {
+       return PP ? PP.slice(0, AP(PP) + 1).replace(fP, "") : PP
+     }
+   },
+   7827: PP => {
+     PP.exports = function(PP) {
+       return function(JP) {
+         return PP(JP)
+       }
+     }
+   },
+   8084: (PP, JP, RP) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1105-L1122` → after: `L1058-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1058-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1058-L1075) · [Before (L1105-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1105-L1122)

```diff
-         Ux = px.edge(gx, Zx),
-         bx = 0;
-       Ux || (Px = !1, Ux = px.edge(Zx, gx)), bx = Ux.weight;
-       let Fx = px.nodeEdges(gx);
-       return Fx && Fx.forEach((Ux => {
-         let Fx = Ux.v === gx,
-           fx = Fx ? Ux.w : Ux.v;
-         if (fx !== Zx) {
-           let Zx = Fx === Px,
-             zx = px.edge(Ux).weight;
-           if (bx += Zx ? zx : -zx, function(xx, px, gx) {
-               return xx.hasEdge(px, gx)
-             }(xx, gx, fx)) {
-             let px = xx.edge(gx, fx).cutvalue;
-             bx += Zx ? -px : px
-           }
- ... (2 more removed lines; see GitHub link above)
+         vP = [],
+         yP = vP;
+       if (RP) jP = !1, IP = sP;
+       else if (gP >= 200) {
+         var zP = JP ? null : GP(PP);
+         if (zP) return lP(zP);
+         jP = !1, IP = SP, yP = new AP
+       } else yP = JP ? [] : vP;
+       PP: for (; ++wP < gP;) {
+         var pP = PP[wP],
+           xP = JP ? JP(pP) : pP;
+         if (pP = RP || 0 !== pP ? pP : 0, jP && xP === xP) {
+           for (var LP = yP.length; LP--;)
+             if (yP[LP] === xP) continue PP;
+           JP && yP.push(xP), vP.push(pP)
+         } else IP(yP, xP, RP) || (yP !== vP && yP.push(xP), vP.push(pP))
+ ... (2 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1124-L1126` → after: `L1077-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1077-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1077-L1080) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1124-L1126)

```diff
- 
-     function Cp(xx, px) {
-       arguments.length < 2 && (px = xx.nodes()[0]), Hp(xx, {}, 1, px)
+   },
+   7712: PP => {
+     PP.exports = function(PP, JP) {
+       return PP.has(JP)
```

#### 75. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1128-L1136` → after: `L1082-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1082-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1082-L1089) · [Before (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1128-L1136)

```diff
- 
-     function Hp(xx, px, gx, Zx, Px) {
-       let Ux = gx,
-         bx = xx.node(Zx);
-       px[Zx] = !0;
-       let Fx = xx.neighbors(Zx);
-       return Fx && Fx.forEach((Px => {
-         Object.hasOwn(px, Px) || (gx = Hp(xx, px, gx, Px, Zx))
-       })), bx.low = Ux, bx.lim = gx++, Px ? bx.parent = Px : delete bx.parent, gx
+   },
+   7287: (PP, JP, RP) => {
+     var AP = RP(7259),
+       fP = RP(7290),
+       sP = RP(7293),
+       SP = RP(7461);
+     PP.exports = function(PP, JP) {
+       return AP(PP) ? PP : fP(PP, JP) ? [PP] : sP(SP(PP))
```

#### 76. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1138-L1140` → after: `L1091-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1091-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1091-L1096) · [Before (L1138-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1138-L1140)

```diff
- 
-     function Bp(xx) {
-       return xx.edges().find((px => xx.edge(px).cutvalue < 0))
+   },
+   8160: (PP, JP, RP) => {
+     var AP = RP(8162);
+     PP.exports = function(PP, JP, RP) {
+       var fP = PP.length;
+       return RP = void 0 === RP ? fP : RP, !JP && RP >= fP ? PP : AP(PP, JP, RP)
```

#### 77. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1142-L1151` → after: `L1098-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1098-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1098-L1114) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1142-L1151)

```diff
- 
-     function ep(xx, px, gx) {
-       let Zx = gx.v,
-         Px = gx.w;
-       px.hasEdge(Zx, Px) || (Zx = gx.w, Px = gx.v);
-       let Ux = xx.node(Zx),
-         bx = xx.node(Px),
-         Fx = Ux,
-         fx = !1;
-       return Ux.lim > bx.lim && (Fx = bx, fx = !0), px.edges().filter((px => fx === yp(xx, xx.node(px.v), Fx) && fx !== yp(xx, xx.node(px.w), Fx))).reduce(((xx, gx) => Ip(px, gx) < Ip(px, xx) ? gx : xx))
+   },
+   7984: (PP, JP, RP) => {
+     var AP = RP(7215);
+     PP.exports = function(PP, JP) {
+       if (PP !== JP) {
+         var RP = void 0 !== PP,
+           fP = null === PP,
+           sP = PP === PP,
+           SP = AP(PP),
+           GP = void 0 !== JP,
+           lP = null === JP,
+           wP = JP === JP,
+           IP = AP(JP);
+         if (!lP && !IP && !SP && PP > JP || SP && GP && wP && !lP && !IP || fP && GP && wP || !RP && wP || !sP) return 1;
+         if (!fP && !SP && !IP && PP < JP || IP && RP && sP && !fP && !SP || lP && RP && sP || !GP && sP || !wP) return -1
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1153-L1168` → after: `L1116-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1116-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1116-L1124) · [Before (L1153-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1153-L1168)

```diff
- 
-     function Xp(xx, px, gx, Zx) {
-       let Px = gx.v,
-         Ux = gx.w;
-       xx.removeEdge(Px, Ux), xx.setEdge(Zx.v, Zx.w, {}), Cp(xx), Lp(xx, px),
-         function(xx, px) {
-           let gx = xx.nodes().find((px => !xx.node(px).parent));
-           if (!gx) return;
-           let Zx = qp(xx, [gx]);
-           Zx = Zx.slice(1), Zx.forEach((gx => {
-             let Zx = xx.node(gx).parent,
-               Px = px.edge(gx, Zx),
-               Ux = !1;
-             Px || (Px = px.edge(Zx, gx), Ux = !0), px.node(gx).rank = px.node(Zx).rank + (Ux ? Px.minlen : -Px.minlen)
-           }))
-         }(xx, px)
+   },
+   7978: (PP, JP, RP) => {
+     var AP = RP(7984);
+     PP.exports = function(PP, JP, RP) {
+       for (var fP = -1, sP = PP.criteria, SP = JP.criteria, GP = sP.length, lP = RP.length; ++fP < GP;) {
+         var wP = AP(sP[fP], SP[fP]);
+         if (wP) return fP >= lP ? wP : wP * ("desc" == RP[fP] ? -1 : 1)
+       }
+       return PP.index - JP.index
```

#### 79. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1170-L1172` → after: `L1126-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1126-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1126-L1140) · [Before (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1170-L1172)

```diff
- 
-     function yp(xx, px, gx) {
-       return gx.low <= px.lim && px.lim <= gx.lim
+   },
+   7340: (PP, JP, RP) => {
+     var AP = RP(7196)["__core-js_shared__"];
+     PP.exports = AP
+   },
+   7966: (PP, JP, RP) => {
+     var AP = RP(7564);
+     PP.exports = function(PP, JP) {
+       return function(RP, fP) {
+         if (null == RP) return RP;
+         if (!AP(RP)) return PP(RP, fP);
+         for (var sP = RP.length, SP = JP ? sP : -1, GP = Object(RP);
+           (JP ? SP-- : ++SP < sP) && !1 !== fP(GP[SP], SP, GP););
+         return RP
+       }
```

#### 80. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1174-L1190` → after: `L1142-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1142-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1142-L1150) · [Before (L1174-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1174-L1190)

```diff
-     op.initLowLimValues = Cp, op.initCutValues = Lp, op.calcCutValue = Tp, op.leaveEdge = Bp, op.enterEdge = ep, op.exchangeEdges = Xp;
-     var Dp = function(xx) {
-       let px = xx.graph().ranker;
-       if ("function" == typeof px) return px(xx);
-       switch (px) {
-         case "network-simplex":
-         default:
-           Qp(xx);
-           break;
-         case "tight-tree":
-           ! function(xx) {
-             lp(xx), cp(xx)
-           }(xx);
-           break;
-         case "longest-path":
-           Jp(xx);
- ... (1 more removed lines; see GitHub link above)
+   },
+   7961: PP => {
+     PP.exports = function(PP) {
+       return function(JP, RP, AP) {
+         for (var fP = -1, sP = Object(JP), SP = AP(JP), GP = SP.length; GP--;) {
+           var lP = SP[PP ? GP : ++fP];
+           if (!1 === RP(sP[lP], lP, sP)) break
+         }
+         return JP
```

#### 81. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1198-L1244` → after: `L1153-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1153-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1153-L1179) · [Before (L1198-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1198-L1244)

```diff
-     var Kp = function(xx) {
-       let px = function(xx) {
-           let px = {},
-             gx = 0;
- 
-           function Zx(Px) {
-             let Ux = gx;
-             xx.children(Px).forEach(Zx), px[Px] = {
-               low: Ux,
-               lim: gx++
-             }
-           }
-           return xx.children(Zp).forEach(Zx), px
-         }(xx),
-         gx = xx.graph();
-       if (!Array.isArray(gx.dummyChains)) return;
- ... (31 more removed lines; see GitHub link above)
+   },
+   8153: (PP, JP, RP) => {
+     var AP = RP(8160),
+       fP = RP(8167),
+       sP = RP(8172),
+       SP = RP(7461);
+     PP.exports = function(PP) {
+       return function(JP) {
+         JP = SP(JP);
+         var RP = fP(JP) ? sP(JP) : void 0,
+           GP = RP ? RP[0] : JP.charAt(0),
+           lP = RP ? AP(RP, 1).join("") : JP.slice(1);
+         return GP[PP]() + lP
+       }
+     }
+   },
+ ... (11 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1246-L1248` → after: `L1181-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1181-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1181-L1245) · [Before (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1246-L1248)

```diff
-           if (!kx) {
-             for (; fx < bx.length - 1 && xx.node(bx[fx + 1]).minRank <= Zx.rank;) fx++;
-             zx = bx[fx]
+         }
+         var wP = PP(JP, RP, SP);
+         return wP > -1 ? GP[lP ? JP[wP] : wP] : void 0
+       }
+     }
+   },
+   7542: (PP, JP, RP) => {
+     var AP = RP(7548),
+       fP = RP(7556),
+       sP = RP(7586);
+     PP.exports = function(PP) {
+       return function(JP, RP, SP) {
+         return SP && "number" != typeof SP && fP(JP, RP, SP) && (RP = SP = void 0), JP = sP(JP), void 0 === RP ? (RP = JP, JP = 0) : RP = sP(RP), SP = void 0 === SP ? JP < RP ? 1 : -1 : sP(SP), AP(JP, RP, SP, PP)
+       }
+     }
+   },
+ ... (49 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1250` → after: `L1247-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1247-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1247-L1249) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1250)

```diff
-           void 0 !== zx && xx.setParent(gx, zx), gx = xx.successors(gx)[0]
+         } else if (xP !== LP && !GP(xP, LP, RP, SP, lP)) {
+           zP = !1;
+           break
```

#### 84. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1252-L1308` → after: `L1251-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1251-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1251-L1252) · [Before (L1252-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1252-L1308)

```diff
-       }))
-     };
- 
-     function Wp(xx) {
-       let px = Vx(xx, "root", {}, "_root"),
-         gx = function(xx) {
-           let px = {};
- 
-           function gx(Zx, Px) {
-             let Ux = xx.children(Zx);
-             Ux && Ux.length && Ux.forEach((xx => gx(xx, Px + 1))), px[Zx] = Px
-           }
-           return xx.children(Zp).forEach((xx => gx(xx, 1))), px
-         }(xx),
-         Zx = Object.values(gx),
-         Px = rx(Math.max, Zx) - 1,
- ... (41 more removed lines; see GitHub link above)
+       }
+       return lP.delete(PP), lP.delete(JP), zP
```

#### 85. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1310-L1316` → after: `L1254-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1254-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1254-L1319) · [Before (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1310-L1316)

```diff
-     var Op = function(xx) {
-       xx.children(Zp).forEach((function px(gx) {
-         let Zx = xx.children(gx),
-           Px = xx.node(gx);
-         if (Zx.length && Zx.forEach(px), Px && Object.hasOwn(Px, "minRank")) {
-           Px.borderLeft = [], Px.borderRight = [];
-           for (let px = Px.minRank, Zx = Px.maxRank + 1; px < Zx; ++px) Vp(xx, "borderLeft", "_bl", gx, Px, px), Vp(xx, "borderRight", "_br", gx, Px, px)
+   },
+   7720: (PP, JP, RP) => {
+     var AP = RP(7225),
+       fP = RP(7723),
+       sP = RP(7397),
+       SP = RP(7687),
+       GP = RP(7732),
+       lP = RP(7738),
+       wP = AP ? AP.prototype : void 0,
+       IP = wP ? wP.valueOf : void 0;
+     PP.exports = function(PP, JP, RP, AP, wP, gP, jP) {
+       switch (RP) {
+         case "[object DataView]":
+           if (PP.byteLength != JP.byteLength || PP.byteOffset != JP.byteOffset) return !1;
+           PP = PP.buffer, JP = JP.buffer;
+         case "[object ArrayBuffer]":
+ ... (50 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1318-L1332` → after: `L1321-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1321-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1321-L1328) · [Before (L1318-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1318-L1332)

```diff
-       }))
-     };
- 
-     function Vp(xx, px, gx, Zx, Px, Ux) {
-       let bx = {
-           width: 0,
-           height: 0,
-           rank: Ux,
-           borderType: px
-         },
-         Fx = Px[px][Ux - 1],
-         fx = Vx(xx, "border", bx, gx);
-       Px[px][Ux] = fx, xx.setParent(fx, Zx), Fx && xx.setEdge(Fx, fx, {
-         weight: 1
-       })
+         pP || (pP = "constructor" == jP)
+       }
+       if (zP && !pP) {
+         var ZP = PP.constructor,
+           nP = JP.constructor;
+         ZP == nP || !("constructor" in PP) || !("constructor" in JP) || "function" == typeof ZP && ZP instanceof ZP && "function" == typeof nP && nP instanceof nP || (zP = !1)
+       }
+       return GP.delete(PP), GP.delete(JP), zP
```

#### 87. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1334-L1350` → after: `L1330-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1330-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1330-L1340) · [Before (L1334-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1334-L1350)

```diff
- 
-     function Mp(xx) {
-       var px;
-       let gx = null == (px = xx.graph().rankdir) ? void 0 : px.toLowerCase();
-       ("bt" === gx || "rl" === gx) && function(xx) {
-         xx.nodes().forEach((px => ip(xx.node(px)))), xx.edges().forEach((px => {
-           var gx;
-           let Zx = xx.edge(px);
-           null == (gx = Zx.points) || gx.forEach(ip), Object.hasOwn(Zx, "y") && ip(Zx)
-         }))
-       }(xx), ("lr" === gx || "rl" === gx) && (function(xx) {
-         xx.nodes().forEach((px => rp(xx.node(px)))), xx.edges().forEach((px => {
-           var gx;
-           let Zx = xx.edge(px);
-           null == (gx = Zx.points) || gx.forEach(rp), Object.hasOwn(Zx, "x") && rp(Zx)
-         }))
- ... (1 more removed lines; see GitHub link above)
+   },
+   7204: (PP, JP, RP) => {
+     var AP = "object" == typeof RP.g && RP.g && RP.g.Object === Object && RP.g;
+     PP.exports = AP
+   },
+   7750: (PP, JP, RP) => {
+     var AP = RP(7758),
+       fP = RP(7766),
+       sP = RP(7780);
+     PP.exports = function(PP) {
+       return AP(PP, sP, fP)
```

#### 88. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1352-L1354` → after: `L1342-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1342-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1342-L1347) · [Before (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1352-L1354)

```diff
- 
-     function Gp(xx) {
-       xx.nodes().forEach((px => Sp(xx.node(px)))), xx.edges().forEach((px => Sp(xx.edge(px))))
+   },
+   7436: (PP, JP, RP) => {
+     var AP = RP(7441);
+     PP.exports = function(PP, JP) {
+       var RP = PP.__data__;
+       return AP(JP) ? RP["string" == typeof JP ? "string" : "hash"] : RP.map
```

#### 89. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1356-L1359` → after: `L1349-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1349-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1349-L1359) · [Before (L1356-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1356-L1359)

```diff
- 
-     function Sp(xx) {
-       let px = xx.width;
-       xx.width = xx.height, xx.height = px
+   },
+   7876: (PP, JP, RP) => {
+     var AP = RP(7883),
+       fP = RP(7780);
+     PP.exports = function(PP) {
+       for (var JP = fP(PP), RP = JP.length; RP--;) {
+         var sP = JP[RP],
+           SP = PP[sP];
+         JP[RP] = [sP, SP, AP(SP)]
+       }
+       return JP
```

#### 90. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1361-L1363` → after: `L1361-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1361-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1361-L1367) · [Before (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1361-L1363)

```diff
- 
-     function ip(xx) {
-       xx.y = -xx.y
+   },
+   7325: (PP, JP, RP) => {
+     var AP = RP(7327),
+       fP = RP(7351);
+     PP.exports = function(PP, JP) {
+       var RP = fP(PP, JP);
+       return AP(RP) ? RP : void 0
```

#### 91. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1365-L1368` → after: `L1369-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1369-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1369-L1388) · [Before (L1365-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1365-L1368)

```diff
- 
-     function rp(xx) {
-       let px = xx.x;
-       xx.x = xx.y, xx.y = px
+   },
+   8390: (PP, JP, RP) => {
+     var AP = RP(7845)(Object.getPrototypeOf, Object);
+     PP.exports = AP
+   },
+   7233: (PP, JP, RP) => {
+     var AP = RP(7225),
+       fP = Object.prototype,
+       sP = fP.hasOwnProperty,
+       SP = fP.toString,
+       GP = AP ? AP.toStringTag : void 0;
+     PP.exports = function(PP) {
+       var JP = sP.call(PP, GP),
+         RP = PP[GP];
+       try {
+         PP[GP] = void 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1370-L1387` → after: `L1390-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1390-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1390-L1654) · [Before (L1370-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1370-L1387)

```diff
- 
-     function mp(xx) {
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         gx = {},
-         Zx = xx.nodes().filter((px => !xx.children(px).length)),
-         Px = Zx.map((px => xx.node(px).rank)),
-         Ux = xp(rx(Math.max, Px) + 1).map((() => []));
-       return Zx.sort(((px, gx) => xx.node(px).rank - xx.node(gx).rank)).forEach((function Zx(Px) {
-         if (gx[Px]) return;
-         gx[Px] = !0;
-         let bx = xx.node(Px);
-         Ux[bx.rank].push(Px);
-         let Fx = xx.successors(Px);
-         Fx && [...Fx].sort(((gx, Zx) => function(gx, Zx) {
-           let Px = xx.node(gx),
-             Ux = xx.node(Zx);
- ... (2 more removed lines; see GitHub link above)
+   },
+   7766: (PP, JP, RP) => {
+     var AP = RP(7770),
+       fP = RP(7775),
+       sP = Object.prototype.propertyIsEnumerable,
+       SP = Object.getOwnPropertySymbols,
+       GP = SP ? function(PP) {
+         return null == PP ? [] : (PP = Object(PP), AP(SP(PP), (function(JP) {
+           return sP.call(PP, JP)
+         })))
+       } : fP;
+     PP.exports = GP
+   },
+   7854: (PP, JP, RP) => {
+     var AP = RP(7857),
+       fP = RP(7420),
+ ... (249 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1390-L1394` → after: `L1657-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1657-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1657-L1662) · [Before (L1390-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1390-L1394)

```diff
- 
-     function Ep(xx, px) {
-       let gx = 0;
-       for (let Zx = 1; Zx < px.length; ++Zx) gx += jp(xx, px[Zx - 1], px[Zx]);
-       return gx
+   },
+   7887: PP => {
+     PP.exports = function(PP, JP) {
+       return function(RP) {
+         return null != RP && (RP[PP] === JP && (void 0 !== JP || PP in Object(RP)))
+       }
```

#### 94. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1396-L1406` → after: `L1664-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1664-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1664-L1669) · [Before (L1396-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1396-L1406)

```diff
- 
-     function jp(xx, px, gx) {
-       let Zx = function(xx, px) {
-           return xx.reduce(((xx, gx, Zx) => (xx[gx] = px[Zx], xx)), {})
-         }(gx, gx.map(((xx, px) => px))),
-         Px = px.flatMap((px => {
-           let gx = xx.outEdges(px);
-           return gx ? gx.map((px => ({
-             pos: Zx[px.w],
-             weight: xx.edge(px).weight
-           }))).sort(((xx, px) => xx.pos - px.pos)) : []
+   },
+   7301: (PP, JP, RP) => {
+     var AP = RP(7303);
+     PP.exports = function(PP) {
+       var JP = AP(PP, (function(PP) {
+           return 500 === RP.size && RP.clear(), PP
```

#### 95. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1408-L1419` → after: `L1671-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1671-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1671-L1744) · [Before (L1408-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1408-L1419)

```diff
-         Ux = 1;
-       for (; Ux < gx.length;) Ux <<= 1;
-       let bx = 2 * Ux - 1;
-       Ux -= 1;
-       let Fx = new Array(bx).fill(0),
-         fx = 0;
-       return Px.forEach((xx => {
-         let px = xx.pos + Ux;
-         Fx[px] += xx.weight;
-         let gx = 0;
-         for (; px > 0;) px % 2 && (gx += Fx[px + 1]), px = px - 1 >> 1, Fx[px] += xx.weight;
-         fx += xx.weight * gx
+         RP = JP.cache;
+       return JP
+     }
+   },
+   7323: (PP, JP, RP) => {
+     var AP = RP(7325)(Object, "create");
+     PP.exports = AP
+   },
+   7843: (PP, JP, RP) => {
+     var AP = RP(7845)(Object.keys, Object);
+     PP.exports = AP
+   },
+   7829: (PP, JP, RP) => {
+     PP = RP.nmd(PP);
+     var AP = RP(7204),
+       fP = JP && !JP.nodeType && JP,
+ ... (58 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1423-L1440` → after: `L1898-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1898-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1898-L1902) · [Before (L1423-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1423-L1440)

```diff
-     function Rp(xx, px) {
-       let gx = {};
-       return xx.forEach(((xx, px) => {
-           let Zx = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [xx.v],
-             i: px
-           };
-           void 0 !== xx.barycenter && (Zx.barycenter = xx.barycenter, Zx.weight = xx.weight), gx[xx.v] = Zx
-         })), px.edges().forEach((xx => {
-           let px = gx[xx.v],
-             Zx = gx[xx.w];
-           void 0 !== px && void 0 !== Zx && (Zx.indegree++, px.out.push(Zx))
-         })),
- ... (2 more removed lines; see GitHub link above)
+       function LP(JP) {
+         var RP = lP,
+           AP = wP;
+         return lP = wP = void 0, yP = JP, gP = PP.apply(AP, RP)
+       }
```

#### 97. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1442-L1450` → after: `L1904-L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1904-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1904-L1907) · [Before (L1442-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1442-L1450)

```diff
-           function gx(xx) {
-             return px => {
-               px.merged || (void 0 === px.barycenter || void 0 === xx.barycenter || px.barycenter >= xx.barycenter) && function(xx, px) {
-                 let gx = 0,
-                   Zx = 0;
-                 xx.weight && (gx += xx.barycenter * xx.weight, Zx += xx.weight), px.weight && (gx += px.barycenter * px.weight, Zx += px.weight), xx.vs = px.vs.concat(xx.vs), xx.barycenter = gx / Zx, xx.weight = Zx, xx.i = Math.min(px.i, xx.i), px.merged = !0
-               }(xx, px)
-             }
-           }
+       function HP(PP) {
+         var RP = PP - vP;
+         return void 0 === vP || RP >= JP || RP < 0 || pP && PP - yP >= IP
+       }
```

#### 98. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1452-L1463` → after: `L1909-L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1909-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1909-L1916) · [Before (L1452-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1452-L1463)

```diff
-           function Zx(px) {
-             return gx => {
-               gx.in.push(px), 0 === --gx.indegree && xx.push(gx)
-             }
-           }
-           for (; xx.length;) {
-             let Px = xx.pop();
-             px.push(Px), Px.in.reverse().forEach(gx(Px)), Px.out.forEach(Zx(Px))
-           }
-           return px.filter((xx => !xx.merged)).map((xx => pp(xx, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(gx).filter((xx => !xx.indegree)))
-     }
+       function ZP() {
+         var PP = fP();
+         if (HP(PP)) return nP(PP);
+         jP = setTimeout(ZP, function(PP) {
+           var RP = JP - (PP - vP);
+           return pP ? GP(RP, IP - (PP - yP)) : RP
+         }(PP))
+       }
```

#### 99. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1465-L1510` → after: `L1918-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1918-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1918-L1920) · [Before (L1465-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1465-L1510)

```diff
-     function Ap(xx, px, gx, Zx, Px) {
-       let Ux = {},
-         bx = null,
-         Fx = null,
-         fx = Px;
-       "boolean" == typeof px ? (fx = px, Ux = {}) : px && (Ux = px, bx = null != gx ? gx : null, Fx = null != Zx ? Zx : null);
-       let zx = function(xx, px) {
-           let gx = {
-             lhs: [],
-             rhs: []
-           };
-           return xx.forEach((xx => {
-             px(xx) ? gx.lhs.push(xx) : gx.rhs.push(xx)
-           })), gx
-         }(xx, (xx => Object.hasOwn(xx, "barycenter"))),
-         kx = zx.lhs,
- ... (30 more removed lines; see GitHub link above)
+       function nP(PP) {
+         return jP = void 0, xP && lP ? LP(PP) : (lP = wP = void 0, gP)
+       }
```

#### 100. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1512-L1514` → after: `L1922-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L1922-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L1922-L1994) · [Before (L1512-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1512-L1514)

```diff
-     function xg(xx, px, gx) {
-       let Zx;
-       for (; px.length && (Zx = px[px.length - 1]).i <= gx;) px.pop(), xx.push(Zx.vs), gx++;
+       function DP() {
+         var PP = fP(),
+           RP = HP(PP);
+         if (lP = arguments, wP = this, vP = PP, RP) {
+           if (void 0 === jP) return function(PP) {
+             return yP = PP, jP = setTimeout(ZP, JP), zP ? LP(PP) : gP
+           }(vP);
+           if (pP) return clearTimeout(jP), jP = setTimeout(ZP, JP), LP(vP)
+         }
+         return void 0 === jP && (jP = setTimeout(ZP, JP)), gP
+       }
+       return JP = sP(JP) || 0, AP(RP) && (zP = !!RP.leading, IP = (pP = "maxWait" in RP) ? SP(sP(RP.maxWait) || 0, JP) : IP, xP = "trailing" in RP ? !!RP.trailing : xP), DP.cancel = function() {
+         void 0 !== jP && clearTimeout(jP), yP = 0, lP = vP = wP = jP = void 0
+       }, DP.flush = function() {
+         return void 0 === jP ? gP : nP(fP())
+       }, DP
+ ... (57 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1518-L1563` → after: `L2173-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2173-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2173-L2236) · [Before (L1518-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1518-L1563)

```diff
-     function pg(xx, px, gx, Zx, Px) {
-       var Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx;
-       let Ix = null,
-         cx = Px;
-       "boolean" == typeof Zx ? (cx = Zx, Ix = null) : void 0 !== Zx && (Ix = Zx);
-       let vx = xx.children(px),
-         dx = xx.node(px),
-         Yx = dx ? dx.borderLeft : void 0,
-         qx = dx ? dx.borderRight : void 0,
-         hx = {};
-       Yx && (vx = vx.filter((xx => xx !== Yx && xx !== qx)));
-       let nx = function(xx) {
-         return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((px => {
-           let gx = xx.inEdges(px);
-           if (!gx || !gx.length) return {
-             v: px
- ... (30 more removed lines; see GitHub link above)
+     function fP(PP, JP) {
+       if ("function" != typeof PP || null != JP && "function" != typeof JP) throw new TypeError("Expected a function");
+       var RP = function() {
+         var AP = arguments,
+           fP = JP ? JP.apply(this, AP) : AP[0],
+           sP = RP.cache;
+         if (sP.has(fP)) return sP.get(fP);
+         var SP = PP.apply(this, AP);
+         return RP.cache = sP.set(fP, SP) || sP, SP
+       };
+       return RP.cache = new(fP.Cache || AP), RP
+     }
+     fP.Cache = AP, PP.exports = fP
+   },
+   8267: (PP, JP, RP) => {
+     var AP = RP(8258),
+ ... (48 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1565-L1596` → after: `L2238-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2238-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2238-L2292) · [Before (L1565-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1565-L1596)

```diff
-       let ox = Rp(nx, gx);
-       ! function(xx, px) {
-         xx.forEach((xx => {
-           xx.vs = xx.vs.flatMap((xx => px[xx] ? px[xx].vs : xx))
-         }))
-       }(ox, hx);
-       let Lx = {},
-         Tx = !1;
-       for (let Hx = 0; Hx < ox.length; Hx++)
-         for (let px = Hx + 1; px < ox.length; px++)
-           if (ox[Hx] && ox[px] && null != (Ux = ox[Hx]) && Ux.barycenter && null != (bx = ox[px]) && bx.barycenter && (null == (Fx = ox[Hx]) ? void 0 : Fx.barycenter) === ox[px].barycenter) {
-             let gx = null != (zx = null == (fx = ox[Hx]) ? void 0 : fx.vs[0]) ? zx : "",
-               Zx = null != (sx = null == (kx = ox[px]) ? void 0 : kx.vs[0]) ? sx : "",
-               Px = xx.node(gx),
-               Ux = xx.node(Zx);
-             if ("edge" === Px.dummy && "edge" === Ux.dummy && (null == (ax = Px.edgeObj) ? void 0 : ax.v) === (null == (wx = Ux.edgeObj) ? void 0 : wx.v) && (null == (Nx = Px.edgeObj) ? void 0 : Nx.w) === (null == (lx = Ux.edgeObj) ? void 0 : lx.w)) {
- ... (16 more removed lines; see GitHub link above)
+     PP.exports = GP
+   },
+   7775: PP => {
+     PP.exports = function() {
+       return []
+     }
+   },
+   7805: PP => {
+     PP.exports = function() {
+       return !1
+     }
+   },
+   7165: (PP, JP, RP) => {
+     var AP = RP(7174),
+       fP = RP(7181);
+     PP.exports = function(PP, JP, RP) {
+ ... (39 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1598-L1608` → after: `L2294-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2294-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2294-L2303) · [Before (L1598-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1598-L1608)

```diff
-       return Object.defineProperty(Cx, "result", {
-         value: Cx,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Object.defineProperty(Cx, "usedBias", {
-         value: Tx,
-         enumerable: !1,
-         configurable: !0,
-         writable: !0
-       }), Cx
+       if ("string" != typeof PP) return 0 === PP ? PP : +PP;
+       PP = AP(PP);
+       var RP = GP.test(PP);
+       return RP || lP.test(PP) ? wP(PP.slice(2), RP ? 2 : 8) : SP.test(PP) ? NaN : +PP
+     }
+   },
+   7461: (PP, JP, RP) => {
+     var AP = RP(7467);
+     PP.exports = function(PP) {
+       return null == PP ? "" : AP(PP)
```

#### 104. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1611-L1641` → after: `L2331-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2331-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2331-L2334) · [Before (L1611-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1611-L1641)

```diff
-     function gg(xx, px, gx, Zx) {
-       Zx || (Zx = xx.nodes());
-       let Px = function(xx) {
-           let px;
-           for (; xx.hasNode(px = Ax("_root")););
-           return px
-         }(xx),
-         Ux = new Ox({
-           compound: !0
-         }).setGraph({
-           root: Px
-         }).setDefaultNodeLabel((px => xx.node(px)));
-       return Zx.forEach((Zx => {
-         let bx = xx.node(Zx),
-           Fx = xx.parent(Zx);
-         if (bx.rank === px || bx.minRank <= px && px <= bx.maxRank) {
- ... (15 more removed lines; see GitHub link above)
+     function wP(PP, JP) {
+       return function(RP, AP, fP) {
+         return PP(RP, AP, fP) && JP(RP, AP, fP)
+       }
```

#### 105. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1645-L1658` → after: `L2338-L2346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2338-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2338-L2346) · [Before (L1645-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1645-L1658)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof px.customOrder) return void px.customOrder(xx, Zg);
-       let Zx = mx(xx),
-         Px = Pg(xx, xp(1, Zx + 1), "inEdges"),
-         Ux = Pg(xx, xp(Zx - 1, -1, -1), "outEdges"),
-         bx = mp(xx, gx);
-       if (bg(xx, bx), px.disableOptimalOrderHeuristic) return;
-       let Fx, fx = Number.POSITIVE_INFINITY,
-         zx = px.constraints || [];
-       for (let kx = 0, sx = 0; sx < 4; ++kx, ++sx) {
-         Ug(kx % 2 ? Px : Ux, kx % 4 >= 2, zx, gx), bx = Sx(xx);
-         let px = Ep(xx, bx);
-         px < fx ? (sx = 0, Fx = Object.assign({}, bx), fx = px) : px === fx && (Fx = structuredClone(bx))
+       return function(JP, RP, AP) {
+         if (!JP || !RP || "object" !== typeof JP || "object" !== typeof RP) return PP(JP, RP, AP);
+         const {
+           cache: fP
+         } = AP, sP = fP.get(JP), SP = fP.get(RP);
+         if (sP && SP) return sP === RP && SP === JP;
+         fP.set(JP, RP), fP.set(RP, JP);
+         const GP = PP(JP, RP, AP);
+         return fP.delete(JP), fP.delete(RP), GP
```

#### 106. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1660` → after: `L2348-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2348-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2348-L2364) · [Before (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1660)

```diff
-       bg(xx, Fx)
+     }
+ 
+     function gP(PP) {
+       return SP(PP).concat(GP(PP))
+     }
+     const jP = Object.hasOwn || ((PP, JP) => lP.call(PP, JP));
+ 
+     function vP(PP, JP) {
+       return PP === JP || !PP && !JP && PP !== PP && JP !== JP
+     }
+     const {
+       getOwnPropertyDescriptor: yP,
+       keys: zP
+     } = Object;
+ 
+     function pP(PP, JP) {
+ ... (1 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1664-L1675` → after: `L2368-L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2368-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2368-L2372) · [Before (L1664-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1664-L1675)

```diff
-       let Zx = new Map,
-         Px = (xx, px) => {
-           Zx.has(xx) || Zx.set(xx, []), Zx.get(xx).push(px)
-         };
-       for (let Ux of xx.nodes()) {
-         let px = xx.node(Ux);
-         if ("number" == typeof px.rank && Px(px.rank, Ux), "number" == typeof px.minRank && "number" == typeof px.maxRank)
-           for (let xx = px.minRank; xx <= px.maxRank; xx++) xx !== px.rank && Px(xx, Ux)
-       }
-       return px.map((function(px) {
-         return gg(xx, px, gx, Zx.get(px) || [])
-       }))
+       let AP = PP.length;
+       if (JP.length !== AP) return !1;
+       for (; AP-- > 0;)
+         if (!RP.equals(PP[AP], JP[AP], AP, AP, PP, JP, RP)) return !1;
+       return !0
```

#### 108. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1678-L1699` → after: `L2375-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2375-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2375-L2380) · [Before (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1678-L1699)

```diff
-     function Ug(xx, px, gx, Zx) {
-       let Px = !0,
-         Ux = new Ox;
-       xx.forEach((function(xx) {
-         gx.forEach((xx => Ux.setEdge(xx.left, xx.right)));
-         let bx = xx.graph().root,
-           {
-             result: Fx,
-             usedBias: fx
-           } = pg(xx, bx, Ux, Zx, Px);
-         px && fx && (Px = !Px), Fx.vs.forEach(((px, gx) => xx.node(px).order = gx)),
-           function(xx, px, gx) {
-             let Zx, Px = {};
-             gx.forEach((gx => {
-               let Ux, bx, Fx = xx.parent(gx);
-               for (; Fx;) {
- ... (6 more removed lines; see GitHub link above)
+     function LP(PP, JP) {
+       return PP.byteLength === JP.byteLength && mP(new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength), new Uint8Array(JP.buffer, JP.byteOffset, JP.byteLength))
+     }
+ 
+     function HP(PP, JP) {
+       return vP(PP.getTime(), JP.getTime())
```

#### 109. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1703` → after: `L2384-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2384-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2384-L2388) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1703)

```diff
-       Object.values(px).forEach((px => px.forEach(((px, gx) => xx.node(px).order = gx))))
+       return PP.name === JP.name && PP.message === JP.message && PP.cause === JP.cause && PP.stack === JP.stack
+     }
+ 
+     function nP(PP, JP) {
+       return PP === JP
```

#### 110. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1707-L1709` → after: `L2392-L2418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2392-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2392-L2418) · [Before (L1707-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1707-L1709)

```diff
-       if (px > gx) {
-         let xx = px;
-         px = gx, gx = xx
+       const AP = PP.size;
+       if (AP !== JP.size) return !1;
+       if (!AP) return !0;
+       const fP = new Array(AP),
+         sP = PP.entries();
+       let SP, GP, lP = 0;
+       for (;
+         (SP = sP.next()) && !SP.done;) {
+         const AP = JP.entries();
+         let sP = !1,
+           wP = 0;
+         for (;
+           (GP = AP.next()) && !GP.done;) {
+           if (fP[wP]) {
+             wP++;
+             continue
+ ... (11 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1711-L1712` → after: `L2420-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2420-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2420-L2430) · [Before (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1711-L1712)

```diff
-       let Zx = xx[px];
-       Zx || (xx[px] = Zx = {}), Zx[gx] = !0
+       return !0
+     }
+     const TP = vP;
+ 
+     function hP(PP, JP, RP) {
+       const AP = zP(PP);
+       let fP = AP.length;
+       if (zP(JP).length !== fP) return !1;
+       for (; fP-- > 0;)
+         if (!rP(PP, JP, RP, AP[fP])) return !1;
+       return !0
```

#### 112. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1716-L1718` → after: `L2434-L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2434-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2434-L2439) · [Before (L1716-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1716-L1718)

```diff
-       if (px > gx) {
-         let xx = px;
-         px = gx, gx = xx
+       const AP = gP(PP);
+       let fP, sP, SP, GP = AP.length;
+       if (gP(JP).length !== GP) return !1;
+       for (; GP-- > 0;) {
+         if (fP = AP[GP], !rP(PP, JP, RP, fP)) return !1;
+         if (sP = yP(PP, fP), SP = yP(JP, fP), (sP || SP) && (!sP || !SP || sP.configurable !== SP.configurable || sP.enumerable !== SP.enumerable || sP.writable !== SP.writable)) return !1
```

#### 113. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1720-L1721` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2441) · [Before (L1720-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1720-L1721)

```diff
-       let Zx = xx[px];
-       return void 0 !== Zx && Object.hasOwn(Zx, gx)
+       return !0
```

#### 114. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1724-L1769` → after: `L2444-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2444-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2444-L2446) · [Before (L1724-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1724-L1769)

```diff
-     function zg(xx, px, gx, Zx) {
-       let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Ux = {},
-         bx = function(xx, px, gx, Zx) {
-           let Px = new Ox,
-             Ux = xx.graph(),
-             bx = function(xx, px, gx) {
-               return (Zx, Px, Ux) => {
-                 let bx, Fx = Zx.node(Px),
-                   fx = Zx.node(Ux),
-                   zx = 0;
-                 if (zx += Fx.width / 2, Object.hasOwn(Fx, "labelpos")) switch (Fx.labelpos.toLowerCase()) {
-                   case "l":
-                     bx = -Fx.width / 2;
-                     break;
-                   case "r":
- ... (30 more removed lines; see GitHub link above)
+     function YP(PP, JP) {
+       return vP(PP.valueOf(), JP.valueOf())
+     }
```

#### 115. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1771-L1779` → after: `L2448-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2448-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2448-L2468) · [Before (L1771-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1771-L1779)

```diff
-       function fx(xx, px) {
-         let gx = bx.nodes().slice(),
-           Zx = {},
-           Px = gx.pop();
-         for (; Px;) {
-           if (Zx[Px]) xx(Px);
-           else {
-             Zx[Px] = !0, gx.push(Px);
-             for (let xx of px(Px)) gx.push(xx)
+     function iP(PP, JP) {
+       return PP.source === JP.source && PP.flags === JP.flags
+     }
+ 
+     function WP(PP, JP, RP) {
+       const AP = PP.size;
+       if (AP !== JP.size) return !1;
+       if (!AP) return !0;
+       const fP = new Array(AP),
+         sP = PP.values();
+       let SP, GP;
+       for (;
+         (SP = sP.next()) && !SP.done;) {
+         const AP = JP.values();
+         let sP = !1,
+           lP = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1781` → after: `L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2470) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1781)

```diff
-           Px = gx.pop()
+           lP++
```

#### 117. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1784-L1810` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2474) · [Before (L1784-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1784-L1810)

```diff
-       return fx((function(xx) {
-         let px = bx.inEdges(xx);
-         Ux[xx] = px ? px.reduce(((xx, px) => {
-           var gx;
-           let Zx = null != (gx = Ux[px.v]) ? gx : 0,
-             Px = bx.edge(px);
-           return Math.max(xx, Zx + (void 0 !== Px ? Px : 0))
-         }), 0) : 0
-       }), (function(xx) {
-         return bx.predecessors(xx) || []
-       })), fx((function(px) {
-         let gx = bx.outEdges(px),
-           Zx = Number.POSITIVE_INFINITY;
-         gx && (Zx = gx.reduce(((xx, px) => {
-           let gx = Ux[px.w],
-             Zx = bx.edge(px);
- ... (11 more removed lines; see GitHub link above)
+       return !0
```

#### 118. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1814-L1977` → after: `L2478-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2478-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2478-L2482) · [Before (L1814-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1814-L1977)

```diff
-       let gx, Zx = Sx(xx),
-         Px = Object.assign(function(xx, px) {
-           let gx = {};
-           return px.length && px.reduce((function(px, Zx) {
-             let Px = 0,
-               Ux = 0,
-               bx = px.length,
-               Fx = Zx[Zx.length - 1];
-             return Zx.forEach(((px, fx) => {
-               let zx = function(xx, px) {
-                   if (xx.node(px).dummy) {
-                     let gx = xx.predecessors(px);
-                     if (gx) return gx.find((px => xx.node(px).dummy))
-                   }
-                 }(xx, px),
-                 kx = zx ? xx.node(zx).order : bx;
- ... (148 more removed lines; see GitHub link above)
+       let RP = PP.byteLength;
+       if (JP.byteLength !== RP || PP.byteOffset !== JP.byteOffset) return !1;
+       for (; RP-- > 0;)
+         if (PP[RP] !== JP[RP]) return !1;
+       return !0
```

#### 119. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L1981-L2001` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2486) · [Before (L1981-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L1981-L2001)

```diff
-       (function(xx) {
-         let px = Sx(xx),
-           gx = xx.graph(),
-           Zx = gx.ranksep,
-           Px = gx.rankalign,
-           Ux = 0;
-         px.forEach((px => {
-           let gx = px.reduce(((px, gx) => {
-             var Zx;
-             let Px = null != (Zx = xx.node(gx).height) ? Zx : 0;
-             return px > Px ? px : Px
-           }), 0);
-           px.forEach((px => {
-             let Zx = xx.node(px);
-             Zx.y = "top" === Px ? Ux + Zx.height / 2 : "bottom" === Px ? Ux + gx - Zx.height / 2 : Ux + gx / 2
-           })), Ux += gx + Zx
- ... (5 more removed lines; see GitHub link above)
+       return PP.hostname === JP.hostname && PP.pathname === JP.pathname && PP.protocol === JP.protocol && PP.port === JP.port && PP.hash === JP.hash && PP.username === JP.username && PP.password === JP.password
```

#### 120. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2005-L2006` → after: `L2489-L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2489-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2489-L2490) · [Before (L2005-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2005-L2006)

```diff
-     function Ng(xx) {
-       return Ig(xx, jx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), xx
+     function rP(PP, JP, RP, AP) {
+       return !("_owner" !== AP && "__o" !== AP && "__v" !== AP || !PP.$$typeof && !JP.$$typeof) || jP(JP, AP) && RP.equals(PP[AP], JP[AP], AP, AP, PP, JP, RP)
```

#### 121. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2009-L2014` → after: `L2508-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2508-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2508-L2562) · [Before (L2009-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2009-L2014)

```diff
-     function lg(xx, px, gx) {
-       let Zx = px;
-       for (; void 0 !== Zx;) {
-         let px = xx.parent(Zx);
-         if (px === gx) return Zx;
-         Zx = px
+     function NP(PP) {
+       let {
+         areArrayBuffersEqual: JP,
+         areArraysEqual: RP,
+         areDataViewsEqual: AP,
+         areDatesEqual: fP,
+         areErrorsEqual: sP,
+         areFunctionsEqual: SP,
+         areMapsEqual: GP,
+         areNumbersEqual: lP,
+         areObjectsEqual: wP,
+         arePrimitiveWrappersEqual: IP,
+         areRegExpsEqual: gP,
+         areSetsEqual: jP,
+         areTypedArraysEqual: vP,
+         areUrlsEqual: yP,
+ ... (39 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2018-L2141` → after: `L2587-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2587-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2587-L2594) · [Before (L2018-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2018-L2141)

```diff
-     function Ig(xx, px, gx) {
-       var Zx;
-       let Px = xx.nodes().filter((px => xx.children(px).length)),
-         Ux = {};
-       Px.forEach((Zx => {
-         let Px = xx.node(Zx);
-         if (Px && Px.rankdir) {
-           let bx = new Ox({
-             multigraph: !0,
-             compound: !0
-           });
-           bx.setGraph({
-             rankdir: Px.rankdir
-           });
-           let Fx = xx.children(Zx);
-           Fx.forEach((px => {
- ... (108 more removed lines; see GitHub link above)
+     function FP() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       const {
+         circular: JP = !1,
+         createInternalComparator: RP,
+         createState: AP,
+         strict: fP = !1
+       } = PP, sP = function(PP) {
```

#### 123. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2143-L2152` → after: `L2596-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2596-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2596-L2626) · [Before (L2143-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2143-L2152)

```diff
-           edge: gx,
-           label: Zx
-         } = px, Px = sx(gx.v), Ux = sx(gx.w);
-         if (Px !== Ux && xx.hasNode(Px) && xx.hasNode(Ux)) {
-           let px = `${Px}\0${Ux}`;
-           Nx.has(px) || (Nx.add(px), xx.setEdge(Px, Ux, {
-             ...Zx,
-             width: 0,
-             height: 0
-           }))
+           circular: JP,
+           createCustomConfig: RP,
+           strict: AP
+         } = PP, fP = {
+           areArrayBuffersEqual: pP,
+           areArraysEqual: AP ? aP : xP,
+           areDataViewsEqual: LP,
+           areDatesEqual: HP,
+           areErrorsEqual: ZP,
+           areFunctionsEqual: nP,
+           areMapsEqual: AP ? wP(DP, aP) : DP,
+           areNumbersEqual: TP,
+           areObjectsEqual: AP ? aP : hP,
+           arePrimitiveWrappersEqual: YP,
+           areRegExpsEqual: iP,
+           areSetsEqual: AP ? wP(WP, aP) : WP,
+ ... (15 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2154-L2162` → after: `L2628-L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2628-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2628-L2631) · [Before (L2154-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2154-L2162)

```diff
-       }));
-       let lx = Cg(xx),
-         Ix = cg(lx, px, gx, null != (Zx = wg.get(xx)) ? Zx : null);
-       wg.set(xx, Ix), vg(xx, lx), Nx.forEach((px => {
-         let gx = px.indexOf("\0"),
-           Zx = px.slice(0, gx),
-           Px = px.slice(gx + 1);
-         xx.hasEdge(Zx, Px) && xx.removeEdge(Zx, Px)
-       })), bx.forEach((px => {
+         return fP
+       }(PP), SP = NP(sP);
+       var GP;
+       return function(PP) {
```

#### 125. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2164-L2168` → after: `L2633-L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2633-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2633-L2637) · [Before (L2164-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2164-L2168)

```diff
-           clusterId: gx,
-           subgraph: Zx,
-           bounds: Px,
-           removedNodes: Ux,
-           removedEdges: bx
+           circular: JP,
+           comparator: RP,
+           createState: AP,
+           equals: fP,
+           strict: sP
```

#### 126. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2170-L2214` → after: `L2639-L2666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2639-L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2639-L2666) · [Before (L2170-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2170-L2214)

```diff
-         var Fx, fx;
-         let zx = xx.node(gx),
-           kx = null != (Fx = null == zx ? void 0 : zx.x) ? Fx : 0,
-           sx = null != (fx = null == zx ? void 0 : zx.y) ? fx : 0,
-           ax = (Px.minX + Px.maxX) / 2,
-           wx = (Px.Rg + Px.Ag) / 2;
-         Ux.forEach((px => {
-           let {
-             id: gx,
-             node: Zx,
-             parent: Px
-           } = px;
-           xx.setNode(gx, Zx), void 0 !== Px && xx.setParent(gx, Px)
-         })), bx.forEach((px => {
-           let {
-             edge: gx,
- ... (29 more removed lines; see GitHub link above)
+         if (AP) return function(PP, SP) {
+           const {
+             cache: GP = (JP ? new WeakMap : void 0),
+             meta: lP
+           } = AP();
+           return RP(PP, SP, {
+             cache: GP,
+             equals: fP,
+             meta: lP,
+             strict: sP
+           })
+         };
+         if (JP) return function(PP, JP) {
+           return RP(PP, JP, {
+             cache: new WeakMap,
+             equals: fP,
+ ... (12 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2219-L2402` → after: `L2689-L2732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2689-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2689-L2732) · [Before (L2219-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2219-L2402)

```diff
-     function cg(xx, px, gx) {
-       let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var Px, Ux;
-       let bx = !1 !== (null == gx ? void 0 : gx.useDynamic),
-         Fx = bx && null != (Px = null == Zx ? void 0 : Zx.graph) ? Px : null,
-         fx = bx && null != (Ux = null == Zx ? void 0 : Zx.rawNodes) ? Ux : null;
-       px("    makeSpaceForEdgeLabels", (() => function(xx) {
-         let px = xx.graph();
-         px.ranksep /= 2, xx.edges().forEach((gx => {
-           var Zx;
-           let Px = xx.edge(gx);
-           Px.minlen *= 2, "c" !== (null != (Zx = Px.labelpos) ? Zx : "r").toLowerCase() && ("TB" === px.rankdir || "BT" === px.rankdir ? Px.width += Px.labeloffset : Px.height += Px.labeloffset)
-         }))
-       }(xx))), px("    removeSelfEdges", (() => function(xx) {
-         xx.edges().forEach((px => {
-           if (px.v === px.w) {
- ... (168 more removed lines; see GitHub link above)
+     function qP(PP) {
+       return qP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
+         return typeof PP
+       } : function(PP) {
+         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
+       }, qP(PP)
+     }
+ 
+     function eP(PP) {
+       return function(PP) {
+         if (Array.isArray(PP)) return PP
+       }(PP) || function(PP) {
+         if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
+       }(PP) || function(PP, JP) {
+         if (!PP) return;
+         if ("string" === typeof PP) return dP(PP, JP);
+ ... (28 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2404-L2438` → after: `L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2734) · [Before (L2404-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2404-L2438)

```diff
-           }))
-         }))
-       }(xx)));
-       let zx = JSON.parse(JSON.stringify(xx._nodes));
-       return px("    removeBorderNodes", (() => function(xx) {
-         xx.nodes().forEach((px => {
-           if (xx.children(px).length) {
-             let gx = xx.node(px),
-               Zx = xx.node(gx.borderTop),
-               Px = xx.node(gx.borderBottom),
-               Ux = xx.node(gx.borderLeft[gx.borderLeft.length - 1]),
-               bx = xx.node(gx.borderRight[gx.borderRight.length - 1]);
-             gx.width = Math.abs(bx.x - Ux.x), gx.height = Math.abs(Px.y - Zx.y), gx.x = Ux.x + gx.width / 2, gx.y = Zx.y + gx.height / 2
-           }
-         })), xx.nodes().forEach((px => {
-           "border" === xx.node(px).dummy && xx.removeNode(px)
- ... (19 more removed lines; see GitHub link above)
+             "object" === qP(AP) && PP(AP), "function" === typeof AP && AP()
```

#### 129. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2440-L2448` → after: `L2736-L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2736-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2736-L2753) · [Before (L2440-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2440-L2448)

```diff
-         }))
-       }(xx))), px("    undoCoordinateSystem", (() => Mp(xx))), px("    translateGraph", (() => function(xx) {
-         let px = Number.POSITIVE_INFINITY,
-           gx = 0,
-           Zx = Number.POSITIVE_INFINITY,
-           Px = 0,
-           Ux = xx.graph(),
-           bx = Ux.marginx || 0,
-           Fx = Ux.marginy || 0;
+         };
+       return {
+         stop: function() {
+           JP = !0
+         },
+         start: function(PP) {
+           JP = !1, RP(PP)
+         },
+         subscribe: function(JP) {
+           return PP = JP,
+             function() {
+               PP = function() {
+                 return null
+               }
+             }
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2450-L2489` → after: `L2755-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2755-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2755-L2780) · [Before (L2450-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2450-L2489)

```diff
-         function fx(xx) {
-           let Ux = xx.x,
-             bx = xx.y,
-             Fx = xx.width,
-             fx = xx.height;
-           px = Math.min(px, Ux - Fx / 2), gx = Math.max(gx, Ux + Fx / 2), Zx = Math.min(Zx, bx - fx / 2), Px = Math.max(Px, bx + fx / 2)
-         }
-         xx.nodes().forEach((px => fx(xx.node(px)))), xx.edges().forEach((px => {
-           let gx = xx.edge(px);
-           Object.hasOwn(gx, "x") && fx(gx)
-         })), px -= bx, Zx -= Fx, xx.nodes().forEach((gx => {
-           let Px = xx.node(gx);
-           Px.x -= px, Px.y -= Zx
-         })), xx.edges().forEach((gx => {
-           let Px = xx.edge(gx);
-           Px.points.forEach((xx => {
- ... (24 more removed lines; see GitHub link above)
+     function BP(PP) {
+       return BP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
+         return typeof PP
+       } : function(PP) {
+         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
+       }, BP(PP)
+     }
+ 
+     function QP(PP, JP) {
+       var RP = Object.keys(PP);
+       if (Object.getOwnPropertySymbols) {
+         var AP = Object.getOwnPropertySymbols(PP);
+         JP && (AP = AP.filter((function(JP) {
+           return Object.getOwnPropertyDescriptor(PP, JP).enumerable
+         }))), RP.push.apply(RP, AP)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2497-L2506` → after: `L2786-L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2786-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2786-L2804) · [Before (L2497-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2497-L2506)

```diff
-     function vg(xx, px) {
-       xx.nodes().forEach((gx => {
-         let Zx = xx.node(gx),
-           Px = px.node(gx);
-         Zx && (Zx.x = Px.x, Zx.y = Px.y, Zx.order = Px.order, Zx.rank = Px.rank, px.children(gx).length && (Zx.width = Px.width, Zx.height = Px.height))
-       })), xx.edges().forEach((gx => {
-         let Zx = xx.edge(gx),
-           Px = px.edge(gx);
-         Zx.points = Px.points, Object.hasOwn(Px, "x") && (Zx.x = Px.x, Zx.y = Px.y)
-       })), xx.graph().width = px.graph().width, xx.graph().height = px.graph().height
+     function MP(PP, JP, RP) {
+       return (JP = function(PP) {
+         var JP = function(PP, JP) {
+           if ("object" !== BP(PP) || null === PP) return PP;
+           var RP = PP[Symbol.toPrimitive];
+           if (void 0 !== RP) {
+             var AP = RP.call(PP, JP || "default");
+             if ("object" !== BP(AP)) return AP;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === JP ? String : Number)(PP)
+         }(PP, "string");
+         return "symbol" === BP(JP) ? JP : String(JP)
+       }(JP)) in PP ? Object.defineProperty(PP, JP, {
+         value: RP,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2508-L2520` → after: `L2806-L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2806-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2806-L2807) · [Before (L2508-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2508-L2520)

```diff
-     var dg = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
-       Yg = {
-         ranksep: 50,
-         edgesep: 20,
-         nodesep: 50,
-         rankdir: "TB",
-         rankalign: "center"
-       },
-       qg = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
-       hg = ["width", "height", "rank"],
-       ng = {
-         width: 0,
-         height: 0
+     var UP = function(PP) {
+         return PP
```

#### 133. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2522-L2529` → after: `L2809-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2809-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2809-L2812) · [Before (L2522-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2522-L2529)

```diff
-       og = ["minlen", "weight", "width", "height", "labeloffset"],
-       Lg = {
-         minlen: 1,
-         weight: 1,
-         width: 0,
-         height: 0,
-         labeloffset: 10,
-         labelpos: "r"
+       tP = function(PP, JP) {
+         return Object.keys(JP).reduce((function(RP, AP) {
+           return CP(CP({}, RP), {}, MP({}, AP, PP(AP, JP[AP])))
+         }), {})
```

#### 134. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2531` → after: `L2814-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2814-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2814-L2852) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2531)

```diff
-       Tg = ["labelpos"];
+       bP = function(PP, JP, RP) {
+         return PP.map((function(PP) {
+           return "".concat((AP = PP, AP.replace(/([A-Z])/g, (function(PP) {
+             return "-".concat(PP.toLowerCase())
+           }))), " ").concat(JP, "ms ").concat(RP);
+           var AP
+         })).join(",")
+       };
+ 
+     function VP(PP, JP) {
+       return function(PP) {
+         if (Array.isArray(PP)) return PP
+       }(PP) || function(PP, JP) {
+         var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
+         if (null != RP) {
+           var AP, fP, sP, SP, GP = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2534-L2549` → after: `L2855-L2869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2855-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2855-L2869) · [Before (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2534-L2549)

```diff
-       let px = new Ox({
-           multigraph: !0,
-           compound: !0
-         }),
-         gx = Bg(xx.graph());
-       return px.setGraph(Object.assign({}, Yg, Hg(gx, dg), pp(gx, qg))), xx.nodes().forEach((gx => {
-         let Zx = Hg(Bg(xx.node(gx)), hg);
-         Object.keys(ng).forEach((xx => {
-           void 0 === Zx[xx] && (Zx[xx] = ng[xx])
-         })), px.setNode(gx, Zx);
-         let Px = xx.parent(gx);
-         void 0 !== Px && px.setParent(gx, Px)
-       })), xx.edges().forEach((gx => {
-         let Zx = Bg(xx.edge(gx));
-         px.setEdge(gx, Object.assign({}, Lg, Hg(Zx, og), pp(Zx, Tg)))
-       })), px
+       return function(PP) {
+         if (Array.isArray(PP)) return PJ(PP)
+       }(PP) || function(PP) {
+         if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
+       }(PP) || uP(PP) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function uP(PP, JP) {
+       if (PP) {
+         if ("string" === typeof PP) return PJ(PP, JP);
+         var RP = Object.prototype.toString.call(PP).slice(8, -1);
+         return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? PJ(PP, JP) : void 0
+       }
```

#### 136. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2553` → after: `L2873-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2873-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2873-L2875) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2553)

```diff
-       return gp(pp(xx, px), Number)
+       (null == JP || JP > PP.length) && (JP = PP.length);
+       for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
+       return AP
```

#### 137. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2557-L2561` → after: `L2980-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2980-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2980-L2984) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2557-L2561)

```diff
-       let px = {};
-       return xx && Object.entries(xx).forEach((xx => {
-         let [gx, Zx] = xx;
-         "string" == typeof gx && (gx = gx.toLowerCase()), px[gx] = Zx
-       })), px
+       return GJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
+         return typeof PP
+       } : function(PP) {
+         return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
+       }, GJ(PP)
```

#### 138. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2565-L2581` → after: `L2988-L19637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2988-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L2988-L19637) · [Before (L2565-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2565-L2581)

```diff
-       let px = Sx(xx),
-         gx = new Ox({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return xx.nodes().forEach((px => {
-         gx.setNode(px, {
-           label: px
-         }), gx.setParent(px, "layer" + xx.node(px).rank)
-       })), xx.edges().forEach((xx => gx.setEdge(xx.v, xx.w, {}, xx.name))), px.forEach(((xx, px) => {
-         let Zx = "layer" + px;
-         gx.setNode(Zx, {
-           rank: "same"
-         }), xx.reduce(((xx, px) => (gx.setEdge(xx, px, {
-           style: "invis"
-         }), px)))
- ... (1 more removed lines; see GitHub link above)
+       return function(PP) {
+         if (Array.isArray(PP)) return yJ(PP)
+       }(PP) || function(PP) {
+         if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
+       }(PP) || vJ(PP) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function wJ(PP, JP) {
+       var RP = Object.keys(PP);
+       if (Object.getOwnPropertySymbols) {
+         var AP = Object.getOwnPropertySymbols(PP);
+         JP && (AP = AP.filter((function(JP) {
+           return Object.getOwnPropertyDescriptor(PP, JP).enumerable
+         }))), RP.push.apply(RP, AP)
+ ... (16634 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2584-L2585` → after: `L19640-L19653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R19640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L19640-L19653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L19640-L19653) · [Before (L2584-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2584-L2585)

```diff
-         time: Ex,
-         notime: jx
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+         touchend: "onTouchEnd",
+         touchmove: "onTouchMove",
+         touchstart: "onTouchStart",
+         contextmenu: "onContextMenu",
+         dblclick: "onDoubleClick"
```

#### 140. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2588-L2594` → after: `L19910-L20319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R19910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L19910-L20319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/143.js#L19910-L20319) · [Before (L2588-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/143.js#L2588-L2594)

```diff
-         graphlib: Ux,
-         version: Up,
-         layout: Ng,
-         debug: eg,
-         util: {
-           time: Ex,
-           notime: jx
+         svg: ["viewBox", "children"],
+         polygon: lP,
+         polyline: lP
+       },
+       IP = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       gP = function(PP, JP) {
+         if (!PP || "function" === typeof PP || "boolean" === typeof PP) return null;
+         var RP = PP;
+         if ((0, AP.isValidElement)(PP) && (RP = PP.props), !sP()(RP)) return null;
+         var fP = {};
+         return Object.keys(RP).forEach((function(PP) {
+           IP.includes(PP) && (fP[PP] = JP || function(JP) {
+             return RP[PP](RP, JP)
+           })
+         })), fP
+       },
+ ... (394 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   44632: (xx, px, gx) => {
+   8505: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L6` → after: `L7-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L7-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L6)

```diff
-       startWasmPadGameplay: () => tx
+       Graph: () => eP,
+       debug: () => mR,
+       default: () => rR,
+       graphlib: () => sP,
+       layout: () => vR,
+       util: () => OR,
+       version: () => sJ
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L40` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L15-L32) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L8-L40)

```diff
-     gx(44640);
-     var Zx = gx(44644),
-       Px = gx(44662),
-       Ux = gx(2431),
-       bx = gx(44670),
-       Fx = gx(6830),
-       fx = gx(6814),
-       zx = gx(44674),
-       kx = gx(39550),
-       sx = gx(6839),
-       ax = gx(44731),
-       wx = gx(3851),
-       Nx = gx(11196),
-       lx = gx(44653),
-       Ix = gx(11182),
-       cx = gx(42828);
- ... (17 more removed lines; see GitHub link above)
+     var AP = Object.defineProperty,
+       fP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? AP(PP, JP, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: RP
+       }) : PP[JP] = RP)(PP, "symbol" != typeof JP ? JP + "" : JP, RP),
+       sP = {};
+     ((PP, JP) => {
+       for (var RP in JP) AP(PP, RP, {
+         get: JP[RP],
+         enumerable: !0
+       })
+     })(sP, {
+       Graph: () => eP,
+       alg: () => xP
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L42-L51` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L34-L37) · [Before (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L42-L51)

```diff
-         (0, wx.x)(Fx.J.PadAction, xx, 0, 0, (0, wx.t)(px, performance.now()))
-       },
-       Bx = xx => {
-         Hx(xx, bx.bd.Down)
-       },
-       ex = xx => {
-         Hx(xx, 0)
-       },
-       Xx = xx => {
-         Bx(xx), ex(xx)
+         for (var RP in JP) SP(PP, RP, {
+           get: JP[RP],
+           enumerable: !0
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L53-L64` → after: `L39-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L39-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L39-L271) · [Before (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L53-L64)

```diff
-       yx = () => {
-         const xx = (0, kx.f)();
-         return null !== xx && void 0 !== xx && xx.isCoreRunning ? xx : null
-       },
-       Dx = xx => bx.s.playerFlags(xx.api.apiView, 0),
-       Jx = xx => null !== xx && bx.s.targetBlockId(xx.api.apiView, 0) !== bx.Gc,
-       Qx = () => {
-         const xx = (0, Nx.e)(),
-           px = new lx.c;
-         let gx = !1;
-         const Zx = (xx, px) => {
-             (0, wx.x)(Fx.J.PadLook, bx.hd.Rate, xx, px, 0)
+       lP = class {
+         constructor(PP) {
+           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
+         }
+         isDirected() {
+           return this._isDirected
+         }
+         isMultigraph() {
+           return this._isMultigraph
+         }
+         isCompound() {
+           return this._isCompound
+         }
+         setGraph(PP) {
+           return this._label = PP, this
+         }
+ ... (217 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L66-L67` → after: `L273-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L273-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L273-L296) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L66-L67)

```diff
-           Px = () => {
-             gx = !1, px.reset(), Zx(0, 0)
+           nodes: yP(PP),
+           edges: zP(PP)
+         },
+         RP = PP.graph();
+       return void 0 !== RP && (JP.value = structuredClone(RP)), JP
+     }
+ 
+     function yP(PP) {
+       return PP.nodes().map((JP => {
+         let RP = PP.node(JP),
+           AP = PP.parent(JP),
+           fP = {
+             v: JP
+           };
+         return void 0 !== RP && (fP.value = RP), void 0 !== AP && (fP.parent = AP), fP
+       }))
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L69-L75` → after: `L298-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L298-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L298-L350) · [Before (L69-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L69-L75)

```diff
-         return {
-           update: (Px, Ux, fx) => {
-             gx || (xx.discardPending(), gx = !0);
-             const zx = (0, lx.q)(px, Px, Ux, fx, performance.now());
-             Zx(zx.yawRadPerSec, zx.pitchRadPerSec);
-             const kx = xx.drainLookDelta();
-             0 === kx.dW && 0 === kx.DW || (0, wx.x)(Fx.J.PadLook, bx.hd.Gyro, kx.dW, kx.DW, 0)
+         return void 0 !== JP.name && (AP.name = JP.name), void 0 !== RP && (AP.value = RP), AP
+       }))
+     }
+ 
+     function pP(PP) {
+       let JP = new lP(PP.options);
+       return void 0 !== PP.value && JP.setGraph(PP.value), PP.nodes.forEach((PP => {
+         JP.setNode(PP.v, PP.value), PP.parent && JP.setParent(PP.v, PP.parent)
+       })), PP.edges.forEach((PP => {
+         JP.setEdge({
+           v: PP.v,
+           w: PP.w,
+           name: PP.name
+         }, PP.value)
+       })), JP
+     }
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L77-L78` → after: `L352-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L352-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L352-L457) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L77-L78)

```diff
-           release: Px,
-           uninstall: Px
+           wP = function() {
+             GP.forEach((function(PP) {
+               AP(PP).forEach((function(JP) {
+                 let RP = JP.v === PP ? JP.v : JP.w,
+                   AP = RP === JP.v ? JP.w : JP.v;
+                 lP({
+                   v: RP,
+                   w: AP
+                 })
+               }))
+             }))
+           };
+         GP.forEach((function(PP) {
+           let RP = PP === JP ? 0 : Number.POSITIVE_INFINITY;
+           sP[PP] = {
+             distance: RP,
+ ... (90 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L81-L88` → after: `L460-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L460-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L460-L473) · [Before (L81-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L81-L88)

```diff
-       Kx = () => {
-         const xx = yx();
-         return null !== xx && 0 !== (Dx(xx) & bx.kd.PadSneakToggled)
-       },
-       Wx = () => {
-         const xx = (xx => {
-           const px = xx => function() {
-             return (0, ax.d)(), xx(...arguments)
+       DP = () => 1;
+ 
+     function TP(PP, JP, RP, AP) {
+       return function(PP, JP, RP, AP) {
+         let fP, sP, SP = {},
+           GP = new nP,
+           lP = function(PP) {
+             let JP = PP.v !== fP ? PP.v : PP.w,
+               AP = SP[JP];
+             if (!AP) return;
+             let lP = RP(PP),
+               wP = sP.distance + lP;
+             if (lP < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + PP + " Weight: " + lP);
+             wP < AP.distance && (AP.distance = wP, AP.predecessor = fP, GP.decrease(JP, wP))
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L90-L122` → after: `L475-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L475-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L475-L683) · [Before (L90-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L90-L122)

```diff
-           return {
-             primaryFireDown: px((xx => (Hx(dx, bx.bd.Down | (xx ? bx.bd.Repeat : 0)), 0))),
-             primaryFireUp: px((() => {
-               ex(dx)
-             })),
-             altFireDown: px((() => (Bx(Yx), 0))),
-             altFireUp: px((() => {
-               ex(Yx)
-             })),
-             jumpDown: px((() => {
-               Xx(hx)
-             })),
-             specialActionDown: px((xx => {
-               Bx(Cx[xx])
-             })),
-             specialActionUp: px((xx => {
- ... (17 more removed lines; see GitHub link above)
+         for (PP.nodes().forEach((function(PP) {
+             let RP = PP === JP ? 0 : Number.POSITIVE_INFINITY;
+             SP[PP] = {
+               distance: RP,
+               predecessor: ""
+             }, GP.add(PP, RP)
+           })); GP.size() > 0;) {
+           fP = GP.removeMin();
+           let PP = SP[fP];
+           if (!PP || PP.distance === Number.POSITIVE_INFINITY) break;
+           sP = PP, AP(fP).forEach(lP)
+         }
+         return SP
+       }(PP, String(JP), RP || DP, AP || function(JP) {
+         var RP;
+         return null != (RP = PP.outEdges(JP)) ? RP : []
+ ... (193 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L124-L125` → after: `L685-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L685-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L685-L968) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L124-L125)

```diff
-           gx = null;
-         const Zx = () => {
+           sP = PP.nodes();
+         for (let SP = 0; SP < sP.length; SP++) {
+           let GP = sP[SP];
+           if (void 0 === GP) continue;
+           let lP = AP(GP);
+           for (let PP = 0; PP < lP.length; PP++) {
+             let JP = lP[PP];
+             if (!JP) continue;
+             let AP = JP.v === GP ? JP.v : JP.w;
+             RP({
+               v: AP,
+               w: AP === JP.v ? JP.w : JP.v
+             }) < 0 && (fP = !0)
+           }
+           if (fP) return HP(PP, JP, RP, AP)
+         }
+ ... (268 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L127-L149` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L970-L981) · [Before (L127-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L127-L149)

```diff
-           null === (xx = gx) || void 0 === xx || xx(), gx = null
-         };
-         return {
-           bodies: () => xx,
-           look: Qx(),
-           move: (xx, gx) => {
-             var Px;
-             Zx();
-             const {
-               bits: Ux,
-               flips: Fx
-             } = (xx => {
-               if (null === xx) return {
-                 bits: bx.gd.Peek,
-                 flips: 0
-               };
- ... (7 more removed lines; see GitHub link above)
+           Object.hasOwn(fP, sP) || (fP[sP] = !0, AP[sP] = !0, null == (GP = PP.outEdges(sP)) || GP.forEach((fP => {
+             var GP, lP;
+             Object.hasOwn(AP, fP.w) || (null == (GP = JP.node(sP)) ? void 0 : GP.rank) > (null == (lP = JP.node(fP.w)) ? void 0 : lP.rank) && function(PP, JP, RP) {
+               let AP = new Set;
+ 
+               function fP(JP) {
+                 var sP;
+                 if (PP.sources().includes(JP)) return !0;
+                 AP.add(JP);
+                 for (let SP of null != (sP = PP.inEdges(JP)) ? sP : [])
+                   if ((SP.v !== RP.v || SP.w !== RP.w) && !AP.has(SP.v) && fP(SP.v)) return !0;
+                 return !1
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L151-L195` → after: `L983-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L983-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L983-L1229) · [Before (L151-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L151-L195)

```diff
-             })(gx);
-             null !== (Px = yx()) && void 0 !== Px && Px.padMove(xx.x, xx.y, xx.magnitude, xx.headingOffset, (xx => bx.gd.Active | (xx.jumpHeld ? bx.gd.JumpHeld : 0) | (xx.jumpPressed ? bx.gd.JumpPressed : 0) | (xx.running ? bx.gd.Running : 0) | (xx.sprintHeld ? bx.gd.SprintHeld : … [truncated]
-           },
-           stopMoving: () => {
-             var xx;
-             px && (px = !(null !== (xx = yx()) && void 0 !== xx && xx.padMove(0, 0, 0, 0, 0, 0)), Zx(), gx = (0, fx.A)((() => {
-               Zx(), (0, Ix.g)(Kx())
-             })))
-           },
-           uninstall: Zx,
-           deviceChanged: xx => {
-             var gx;
-             "touch" === xx ? ((0, Ix.g)(!1), null !== (gx = yx()) && void 0 !== gx && gx.padMove(0, 0, 0, 0, bx.gd.EndToggle, 0) && (px = !1)) : "gamepad" === xx && (0, Ix.g)(Kx())
-           },
-           hasPlayer: () => null !== yx(),
-           isPlayerDead: () => {
- ... (29 more removed lines; see GitHub link above)
+               return fP(JP)
+             }(PP, fP.w, fP) ? RP.push(fP) : SP(fP.w)
+           })), delete AP[sP])
+         }
+         let GP = sP;
+         return JP && "function" == typeof JP.node && (GP = SP), PP.sources().forEach(GP), PP.nodes().forEach(GP), RP
+       }(PP, null != JP ? JP : null)).forEach((JP => {
+         let RP = PP.edge(JP);
+         PP.removeEdge(JP), RP.forwardName = JP.name, RP.reversed = !0, PP.setEdge(JP.w, JP.v, RP, uP("rev"))
+       }))
+     }
+ 
+     function yJ(PP) {
+       PP.graph().dummyChains = [], PP.edges().forEach((JP => function(PP, JP) {
+         let RP, AP, fP, sP = JP.v,
+           SP = PP.node(sP).rank,
+ ... (231 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L197-L199` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1231-L1232) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L197-L199)

```diff
-               holdingGun: !1 !== (null === Px || void 0 === Px ? void 0 : Px.localPlayerAlive()) && "Gun" === (null === Px || void 0 === Px || null === (xx = Px.items.vk()) || void 0 === xx || null === (px = xx.typeObj) || void 0 === px ? void 0 : px.type),
-               customButtons: null !== (gx = Ux.d.get("customButtons")) && void 0 !== gx ? gx : null,
-               touchscreenActionButton: null !== (Zx = Ux.d.get("touchscreenActionButton")) && void 0 !== Zx ? Zx : null
+               path: sP.concat(SP.reverse()),
+               lca: wP
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L201-L203` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1234-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1234-L1244) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L201-L203)

```diff
-           },
-           pressTouchButton: xx => {
-             xx ? Bx(Tx) : ex(Tx)
+           }(PP, JP, fP.v, fP.w),
+           SP = sP.path,
+           GP = sP.lca,
+           lP = 0,
+           wP = SP[lP],
+           IP = !0;
+         for (; RP !== fP.w;) {
+           if (AP = PP.node(RP), IP) {
+             for (;
+               (wP = SP[lP]) !== GP && PP.node(wP).maxRank < AP.rank;) lP++;
+             wP === GP && (IP = !1)
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L206-L212` → after: `L1252-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1252-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1252-L1316) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L206-L212)

```diff
-       },
-       tx = () => {
-         const xx = (0, Px.d)(Wx()),
-           px = (0, Zx.c)(),
-           gx = null;
-         return () => {
-           xx(), px(), null === gx || void 0 === gx || gx()
+       }))
+     };
+ 
+     function kJ(PP) {
+       let JP = dP(PP, "root", {}, "_root"),
+         RP = function(PP) {
+           let JP = {};
+ 
+           function RP(AP, fP) {
+             let sP = PP.children(AP);
+             sP && sP.length && sP.forEach((PP => RP(PP, fP + 1))), JP[AP] = fP
+           }
+           return PP.children(AJ).forEach((PP => RP(PP, 1))), JP
+         }(PP),
+         AP = Object.values(RP),
+         fP = UP(Math.max, AP) - 1,
+ ... (49 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L215-L225` → after: `L1503-L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1503-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1503-L1700) · [Before (L215-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L215-L225)

```diff
-   },
-   44682: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => zx,
-       d: () => fx,
-       g: () => Fx
-     });
-     var Zx = gx(1498),
-       Px = gx(44670);
-     const Ux = new TextDecoder,
-       bx = new TextEncoder;
+       zP = uJ(jP, gP, zP), IP.forEach((PP => {
+         zP += PP.vs.length, jP.push(PP.vs), vP += PP.barycenter * PP.weight, yP += PP.weight, zP = uJ(jP, gP, zP)
+       }));
+       let pP = {
+         vs: jP.flat(1)
+       };
+       return yP && (pP.barycenter = vP / yP, pP.weight = yP), pP
+     }
+ 
+     function uJ(PP, JP, RP) {
+       let AP;
+       for (; JP.length && (AP = JP[JP.length - 1]).i <= RP;) JP.pop(), PP.push(AP.vs), RP++;
+       return RP
+     }
+ 
+     function PR(PP, JP, RP, AP, fP) {
+ ... (182 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L228-L234` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1703) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L228-L234)

```diff
-       const gx = xx.queries.entityName(px);
-       if (gx === Px.oc) return;
-       const bx = xx.memoryData(xx.scratch(), 4 + gx, 4, "entity_name's answer");
-       if (!bx) return;
-       const Fx = bx.getUint32(0, !0),
-         fx = Ux.decode(new Uint8Array(bx.buffer, bx.byteOffset + 4, gx));
-       return (0, Zx.b)(fx, !1, Fx === Px.Ad ? null : Fx)
+       Object.values(JP).forEach((JP => JP.forEach(((JP, RP) => PP.node(JP).order = RP))))
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L238-L241` → after: `L1707-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1707-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1707-L1721) · [Before (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L238-L241)

```diff
-       const Zx = bx.encode(gx);
-       if (Zx.length > Px.rb) return !1;
-       const Ux = xx.memoryView(Uint8Array, xx.scratch(), Zx.length, "has_effect's name");
-       return !!Ux && (Ux.set(Zx), 1 === xx.queries.hasEffect(px, Zx.length))
+       if (JP > RP) {
+         let PP = JP;
+         JP = RP, RP = PP
+       }
+       let AP = PP[JP];
+       AP || (PP[JP] = AP = {}), AP[RP] = !0
+     }
+ 
+     function GR(PP, JP, RP) {
+       if (JP > RP) {
+         let PP = JP;
+         JP = RP, RP = PP
+       }
+       let AP = PP[JP];
+       return void 0 !== AP && Object.hasOwn(AP, RP)
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L245-L260` → after: `L1725-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L1725-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L1725-L2004) · [Before (L245-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L245-L260)

```diff
-       const bx = xx.queries.blockData(px, gx, Zx);
-       if (bx === Px.oc) return;
-       const Fx = xx.memoryView(Uint8Array, xx.scratch(), bx, "block_data's answer");
-       return Fx ? JSON.parse(Ux.decode(Fx)) : void 0
-     }
-   },
-   11772: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Px,
-       g: () => Ux
-     });
-     var Zx = gx(11705);
-     const Px = "Air",
-       Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   40496: (xx, px, gx) => {
+       let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         sP = {},
+         SP = function(PP, JP, RP, AP) {
+           let fP = new eP,
+             sP = PP.graph(),
+             SP = function(PP, JP, RP) {
+               return (AP, fP, sP) => {
+                 let SP, GP = AP.node(fP),
+                   lP = AP.node(sP),
+                   wP = 0;
+                 if (wP += GP.width / 2, Object.hasOwn(GP, "labelpos")) switch (GP.labelpos.toLowerCase()) {
+                   case "l":
+                     SP = -GP.width / 2;
+                     break;
+                   case "r":
+                     SP = GP.width / 2
+ ... (264 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L262` → after: `L2006-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2006-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L2006-L2494) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L262)

```diff
-       return xx.includes("Leaf Bed")
+       return zR(PP, VP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), PP
+     }
+ 
+     function yR(PP, JP, RP) {
+       let AP = JP;
+       for (; void 0 !== AP;) {
+         let JP = PP.parent(AP);
+         if (JP === RP) return AP;
+         AP = JP
+       }
+     }
+ 
+     function zR(PP, JP, RP) {
+       var AP;
+       let fP = PP.nodes().filter((JP => PP.children(JP).length)),
+         sP = {};
+ ... (473 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L266` → after: `L2534-L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2534-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L2534-L2553) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L266)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(xx) && !Zx(xx)
+       let JP = new eP({
+           multigraph: !0,
+           compound: !0
+         }),
+         RP = WR(PP.graph());
+       return JP.setGraph(Object.assign({}, HR, iR(RP, LR), JJ(RP, ZR))), PP.nodes().forEach((RP => {
+         let AP = iR(WR(PP.node(RP)), nR);
+         Object.keys(DR).forEach((PP => {
+           void 0 === AP[PP] && (AP[PP] = DR[PP])
+         })), JP.setNode(RP, AP);
+         let fP = PP.parent(RP);
+         void 0 !== fP && JP.setParent(RP, fP)
+       })), PP.edges().forEach((RP => {
+         let AP = WR(PP.edge(RP));
+         JP.setEdge(RP, Object.assign({}, hR, iR(AP, TR), JJ(AP, aR)))
+       })), JP
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L270` → after: `L2557-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L2557-L2561) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L270)

```diff
-       return xx.includes(" Strongbed")
+       let JP = {};
+       return PP && Object.entries(PP).forEach((PP => {
+         let [RP, AP] = PP;
+         "string" == typeof RP && (RP = RP.toLowerCase()), JP[RP] = AP
+       })), JP
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L274-L334` → after: `L2565-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L2565-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/144.js#L2565-L2596) · [Before (L274-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/144.js#L274-L334)

```diff
-       return Zx(xx) || Px(xx) || Ux(xx)
-     }
-     gx.d(px, {
-       c: () => bx,
-       g: () => Zx,
-       j: () => Ux,
-       m: () => Px
-     })
-   },
-   40490: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => zx
-     });
-     var Zx = gx(40496),
-       Px = gx(11659);
-     const Ux = [],
- ... (45 more removed lines; see GitHub link above)
+       let JP = QP(PP),
+         RP = new eP({
+           compound: !0,
+           multigraph: !0
+         }).setGraph({});
+       return PP.nodes().forEach((JP => {
+         RP.setNode(JP, {
+           label: JP
+         }), RP.setParent(JP, "layer" + PP.node(JP).rank)
+       })), PP.edges().forEach((PP => RP.setEdge(PP.v, PP.w, {}, PP.name))), JP.forEach(((PP, JP) => {
+         let AP = "layer" + JP;
+         RP.setNode(AP, {
+           rank: "same"
+         }), PP.reduce(((PP, JP) => (RP.setEdge(PP, JP, {
+           style: "invis"
+         }), JP)))
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L4106` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4-L4106)

```diff
-   40229: (xx, px, gx) => {
-     function Zx(xx, px, gx, Zx) {
-       return !(gx && !xx.aimable) && (!px || xx.gun && "head" !== Zx)
-     }
- 
-     function Px(xx) {
-       return Math.max(.1 * xx, 1)
-     }
- 
-     function Ux(xx, px) {
-       return !xx && px
-     }
-     gx.d(px, {
-       d: () => Ux,
-       e: () => Px,
-       h: () => Zx
- ... (4087 more removed lines; see GitHub link above)
+   45084: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       startWasmPadGameplay: () => qP
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4108-L4168` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L8-L27) · [Before (L4108-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4108-L4168)

```diff
-     var Zx = gx(8539),
-       Px = gx(41266),
-       Ux = gx(488);
-     const bx = {
-         Qb: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
-         jumpMultiplier: 0,
-         canAutoStep: !1,
-         canAutoStepByBlock: Object.fromEntries(Ux.Hc.map((xx => [xx, !0]))),
-         pose: "sitting",
- ... (45 more removed lines; see GitHub link above)
+     RP(45090);
+     var AP = RP(45095),
+       fP = RP(45110),
+       sP = RP(2437),
+       SP = RP(45122),
+       GP = RP(6854),
+       lP = RP(6833),
+       wP = RP(45126),
+       IP = RP(39781),
+       gP = RP(6864),
+       jP = RP(45190),
+       vP = RP(3833),
+       yP = RP(11203),
+       zP = RP(45103),
+       pP = RP(11181),
+       xP = RP(43161);
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4171-L4194` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L38-L39) · [Before (L4171-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4171-L4194)

```diff
-         Qb: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
-         canRun: !1,
-         jumpMultiplier: 2.25,
-         canAutoStep: !0,
-         riderOffset: [0, .25, -.5],
-         pose: "driving",
-         effect: {
-           name: "Driving",
-           icon: "Red Kart"
-         },
- ... (8 more removed lines; see GitHub link above)
+         SpecialAction1: LP("SpecialAction1"),
+         SpecialAction2: LP("SpecialAction2")
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4196-L4199` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L41-L42) · [Before (L4196-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4196-L4199)

```diff
-       kx = {
-         ...fx,
-         gripStrength: 5,
-         turnRate: 2.2
+       WP = (PP, JP) => {
+         (0, vP.u)(GP.N.PadAction, PP, 0, 0, (0, vP.q)(JP, performance.now()))
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4201-L4267` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L44-L45) · [Before (L4201-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4201-L4267)

```diff
-       sx = {
-         Qb: 3,
-         gravityMultiplier: 4,
-         jumpMultiplier: 3,
-         speedMultiplier: 10,
-         fluidSpeedMultiplier: .04,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Off Roader"
-         },
-         horizontalBounciness: .3,
-         verticalBounciness: .4,
-         steering: kx,
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
- ... (51 more removed lines; see GitHub link above)
+       mP = PP => {
+         WP(PP, SP.qd.Down)
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4269-L4331` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L47-L48) · [Before (L4269-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4269-L4331)

```diff
-       [Zx.j.GOLD_MINING_DRILL]: ax("Gold Mining Drill", 5),
-       [Zx.j.IRON_MINING_DRILL]: ax("Iron Mining Drill", 4),
-       [Zx.j.DIAMOND_MINING_DRILL]: ax("Diamond Mining Drill", 6),
-       [Zx.j.MOONSTONE_MINING_DRILL]: ax("Moonstone Mining Drill", 7),
-       [Zx.j.ARMORED_CAR]: {
-         Qb: 4.5,
-         gravityMultiplier: 4,
-         jumpMultiplier: 2.5,
-         speedMultiplier: 9,
-         fluidSpeedMultiplier: .4 / 9,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Armored Car"
-         },
-         standingFriction: 1.6,
- ... (47 more removed lines; see GitHub link above)
+       OP = PP => {
+         WP(PP, 0)
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4333-L4343` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L50-L51) · [Before (L4333-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4333-L4343)

```diff
-       Ix = {
-         [Zx.n.WOOD]: {},
-         [Zx.n.IRON]: {
-           airborneMovement: Nx(17)
-         },
-         [Zx.n.GOLD]: {
-           airborneMovement: Nx(21)
-         },
-         [Zx.n.DIAMOND]: {
-           airborneMovement: Nx(25)
-         }
+       rP = PP => {
+         mP(PP), OP(PP)
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4345-L4361` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L53-L55) · [Before (L4345-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4345-L4361)

```diff
-       cx = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...dx("Red"),
-         airborneMode: {
-           activeMovementType: Zx.q.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
-         },
-         airborneMovement: {
-           model: "heading"
-         },
-         airborneFallSpeedLimit: {
-           maxFallSpeed: 3,
-           slowDownSeconds: .15,
-           compensateGravity: !0
- ... (1 more removed lines; see GitHub link above)
+       XP = () => {
+         const PP = (0, IP.h)();
+         return null !== PP && void 0 !== PP && PP.isCoreRunning ? PP : null
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4363-L4387` → after: `L57-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L57-L78) · [Before (L4363-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4363-L4387)

```diff
-       vx = {
-         [Zx.e.YELLOW]: dx("Yellow"),
-         [Zx.e.WHITE]: dx("White"),
-         [Zx.e.RED]: dx("Red"),
-         [Zx.e.PURPLE]: dx("Purple"),
-         [Zx.e.PINK]: dx("Pink"),
-         [Zx.e.ORANGE]: dx("Orange"),
-         [Zx.e.MAGENTA]: dx("Magenta"),
-         [Zx.e.LIME]: dx("Lime"),
-         [Zx.e.LIGHT_GRAY]: dx("Light Gray"),
-         [Zx.e.LIGHT_BLUE]: dx("Light Blue"),
-         [Zx.e.GREEN]: dx("Green"),
-         [Zx.e.GRAY]: dx("Gray"),
-         [Zx.e.CYAN]: dx("Cyan"),
-         [Zx.e.BROWN]: dx("Brown"),
-         [Zx.e.BLUE]: dx("Blue"),
- ... (9 more removed lines; see GitHub link above)
+       oP = PP => SP.t.playerFlags(PP.api.apiView, 0),
+       NP = PP => null !== PP && SP.t.targetBlockId(PP.api.apiView, 0) !== SP._c,
+       cP = () => {
+         const PP = (0, yP.d)(),
+           JP = new zP.d;
+         let RP = !1;
+         const AP = (PP, JP) => {
+             (0, vP.u)(GP.N.PadLook, SP.Ad.Rate, PP, JP, 0)
+           },
+           fP = () => {
+             RP = !1, JP.reset(), AP(0, 0)
+           };
+         return {
+           update: (fP, sP, lP) => {
+             RP || (PP.discardPending(), RP = !0);
+             const wP = (0, zP.m)(JP, fP, sP, lP, performance.now());
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4398-L4399` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L81-L83) · [Before (L4398-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4398-L4399)

```diff
-       [Zx.t.ROTATION_3]: {
-         fixedHeading: Math.PI
+       FP = () => {
+         const PP = XP();
+         return null !== PP && 0 !== (oP(PP) & SP.Gd.PadSneakToggled)
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4401-L4448` → after: `L85-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L85-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L85-L127) · [Before (L4401-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4401-L4448)

```diff
-       [Zx.t.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
-       }
-     };
-     var qx = gx(11659),
-       hx = function(xx) {
-         return xx[xx.Unset = 0] = "Unset", xx[xx.Off = 1] = "Off", xx[xx.On = 2] = "On", xx
-       }(hx || {});
-     class nx {
-       constructor(xx, px) {
-         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
-           ...Px.f,
-           ...xx
-         };
-         const gx = {};
-         for (const Px in px) {
- ... (32 more removed lines; see GitHub link above)
+       kP = () => {
+         const PP = (PP => {
+           const JP = PP => function() {
+             return (0, jP.e)(), PP(...arguments)
+           };
+           return {
+             primaryFireDown: JP((PP => (WP(HP, SP.qd.Down | (PP ? SP.qd.Repeat : 0)), 0))),
+             primaryFireUp: JP((() => {
+               OP(HP)
+             })),
+             altFireDown: JP((() => (mP(ZP), 0))),
+             altFireUp: JP((() => {
+               OP(ZP)
+             })),
+             jumpDown: JP((() => {
+               rP(DP)
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4482-L4780` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L130-L132) · [Before (L4482-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4482-L4780)

```diff
-           base: Zx,
-           tiers: Px
-         }
-       }
-     }
- 
-     function ox(xx) {
-       return (0, Ux.Pc)(xx) ? null : (0, Ux.Z)(qx.k, (px => {
-         var gx;
-         return null !== (gx = xx[(0, qx.h)(px)]) && void 0 !== gx ? gx : 1
-       }), Float64Array)
-     }
- 
-     function Lx(xx) {
-       return (0, Ux.Pc)(xx) ? null : (0, Ux.Z)(qx.k, (px => {
-         const gx = xx[(0, qx.h)(px)];
- ... (283 more removed lines; see GitHub link above)
+           bodies: () => PP,
+           look: cP(),
+           move: (PP, RP) => {
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4782-L5023` → after: `L134-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L134-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L134-L152) · [Before (L4782-L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L4782-L5023)

```diff
-             return Hx(xx[Ix[12]] = Ix[2], px = this.map[xx[Ix[1]]]), px ? (this.remove(px), this.insert(px.key, px.val), px.val) : -Ix[2]
-           }, xx.prototype.put = function(...xx) {
-             Hx(xx[Ix[12]] = Ix[0], this.map[xx[Ix[1]]] ? (this.remove(this.map[xx[Ix[1]]]), this.insert(xx[Ix[1]], xx[Ix[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(xx[Ix[1]], xx[Ix[2]])) : (this.insert(xx[Ix[1]], xx[Ix[2]]), this.length++))
-           }, xx.prototype.remove = function(...xx) {
-             Hx(xx[Ix[12]] = Ix[2], xx[-Ix[43]] = xx[Ix[1]].prev, xx[Ix[33]] = xx[Ix[1]].next), xx[Ix[33]] && (xx[Ix[33]].prev = xx[-Ix[43]]), xx[-Ix[43]] && (xx[-Ix[43]].next = xx[Ix[33]]), this.head === xx[Ix[1]] && (this.head = xx[Ix[33]]), this.tail === xx[Ix[1]] && (this.tail … [truncated]
-           }, xx.prototype.insert = function(...xx) {
-             Hx(xx[Ix[12]] = Ix[0], xx[Ix[5]] = new List(xx[Ix[1]], xx[Ix[2]]), this.tail ? (this.tail.next = xx[Ix[5]], xx[Ix[5]].prev = this.tail, this.tail = xx[Ix[5]]) : (this.tail = xx[Ix[5]], this.head = xx[Ix[5]]), this.map[xx[Ix[1]]] = xx[Ix[5]])
-           }, console.log(xx))
-         }
-         px(177) in dx && Jx(), xx[Ix[46]] *= xx[Ix[36]]
-       }
-       const sx = xx[Ix[18]][px(Ix[64]) + px(179) + px(180)],
-         ax = sx ? Math[px(181)](sx, xx[Ix[46]]) : xx[Ix[46]];
-       Px()[px(182) + px(183)](kx, kx);
-       const wx = xx[Ix[20]] !== Ix[84] && void 0 !== xx[Ix[20]] ? xx[Ix[20]] : xx[Ix[18]][px(184) + px(Ix[105]) + px(186)];
-       if (ax > Ix[1]) {
- ... (226 more removed lines; see GitHub link above)
+             AP();
+             const {
+               bits: sP,
+               flips: GP
+             } = (PP => {
+               if (null === PP) return {
+                 bits: SP.yd.Peek,
+                 flips: 0
+               };
+               const JP = PP.sneakHeld ? SP.yd.SneakHeld : 0;
+               return "hold" === PP.mode ? {
+                 bits: JP | SP.yd.SneakHoldMode,
+                 flips: PP.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: JP,
+                 flips: PP.sneakPressed || PP.sneakTogglePressed ? 1 : 0
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5025-L5034` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L154-L158) · [Before (L5025-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5025-L5034)

```diff
-           ...gx
-         }
-       }
-     }
-     const wx = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: Zx.s.BOAT,
-             tier: Zx.g.WOOD
+           stopMoving: () => {
+             var PP;
+             JP && (JP = !(null !== (PP = XP()) && void 0 !== PP && PP.padMove(0, 0, 0, 0, 0, 0)), AP(), RP = (0, lP.u)((() => {
+               AP(), (0, pP.h)(FP())
+             })))
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5036-L5044` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L160-L163) · [Before (L5036-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5036-L5044)

```diff
-           validBlockIds: [Fx, fx],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
-             type: Zx.s.BOAT,
-             tier: Zx.g.OBSIDIAN
+           uninstall: AP,
+           deviceChanged: PP => {
+             var RP;
+             "touch" === PP ? ((0, pP.h)(!1), null !== (RP = XP()) && void 0 !== RP && RP.padMove(0, 0, 0, 0, SP.yd.EndToggle, 0) && (JP = !1)) : "gamepad" === PP && (0, pP.h)(FP())
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5046-L5054` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L165-L168) · [Before (L5046-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5046-L5054)

```diff
-           validBlockIds: [Fx, fx],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         Speedboat: {
-           meshItemName: "INTERNAL_MESH_Speedboat",
-           physicsState: {
-             type: Zx.s.BOAT,
-             tier: Zx.g.SPEED
+           hasPlayer: () => null !== XP(),
+           isPlayerDead: () => {
+             var PP;
+             return !1 === (null === (PP = XP()) || void 0 === PP ? void 0 : PP.localPlayerAlive())
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5056-L5064` → after: `L170-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L170-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L170-L172) · [Before (L5056-L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5056-L5064)

```diff
-           validBlockIds: [Fx],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         Hovercraft: {
-           meshItemName: "INTERNAL_MESH_Hovercraft",
-           physicsState: {
-             type: Zx.s.HOVERCRAFT,
-             tier: null
+           isReplayMode: () => {
+             const PP = XP();
+             return null !== PP && 0 !== (oP(PP) & SP.Gd.Replay)
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5066-L5138` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L174-L176) · [Before (L5066-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5066-L5138)

```diff
-           validBlockIds: "solidBlocksOrFluid",
-           meshSize: 4,
-           placeSound: null
-         },
-         "Yellow Kart": {
-           ...kx,
-           meshItemName: "INTERNAL_MESH_Yellow Kart"
-         },
-         "White Kart": {
-           ...kx,
-           meshItemName: "INTERNAL_MESH_White Kart"
-         },
-         "Red Kart": {
-           ...kx,
-           meshItemName: "INTERNAL_MESH_Red Kart"
-         },
- ... (57 more removed lines; see GitHub link above)
+           isFreeCameraOn: () => {
+             const PP = XP();
+             return null !== PP && 0 !== (oP(PP) & SP.Gd.FreeCam)
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5140-L5187` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L178-L181) · [Before (L5140-L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5140-L5187)

```diff
-           validBlockIds: "solidBlocks",
-           meshSize: 4,
-           placeSound: null,
-           seats: [{
-             role: "driver",
-             localOffset: [0, .25, -.2]
-           }, {
-             role: "passenger",
-             localOffset: [0, .25, -1.2]
-           }]
-         },
-         "Gold Mining Drill": {
-           ...sx,
-           meshItemName: "INTERNAL_MESH_Gold Mining Drill",
-           physicsState: {
-             type: Zx.s.CAR,
- ... (32 more removed lines; see GitHub link above)
+           targetsBlock: () => NP(XP()),
+           selectedSlotEmpty: () => {
+             var PP;
+             return !(null !== (PP = XP()) && void 0 !== PP && PP.items.held())
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5189-L5204` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L183-L186) · [Before (L5189-L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5189-L5204)

```diff
-           validBlockIds: "solidBlocks",
-           meshSize: 4,
-           placeSound: null,
-           seats: [{
-             role: "driver",
-             localOffset: [0, .25, -.2]
-           }, {
-             role: "passenger",
-             localOffset: [0, .25, -1.2]
-           }]
-         },
-         "Light Blue Car": {
-           meshItemName: "INTERNAL_MESH_Car",
-           physicsState: {
-             type: Zx.s.CAR,
-             tier: Zx.j.CAR
+           pickBlockAllowed: () => !!sP.b.get("creative") && !!sP.b.get("canPickBlocks"),
+           zoomAllowed: () => !!sP.b.get("canUseZoomKey"),
+           scrollHotbar: PP => {
+             WP(SP.ud.Hotbar, SP.qd.Down | (PP > 0 ? SP.qd.Next : 0))
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5206-L5225` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L188-L191) · [Before (L5206-L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5206-L5225)

```diff
-           validBlockIds: "solidBlocks",
-           meshSize: 4,
-           placeSound: null
-         },
-         "City Mini": ax("City Mini", Zx.j.CAR),
-         "Muscle Car": ax("Muscle Car", Zx.j.CAR),
-         "Police Car": ax("Police Car", Zx.j.CAR),
-         "F1 Racer": ax("F1 Racer", Zx.j.KART),
-         Truck: ax("Truck", Zx.j.ARMORED_CAR),
-         "Monster Truck": ax("Monster Truck", Zx.j.OFF_ROADER),
-         "Amphibious Buggy": {
-           ...ax("Amphibious Buggy", Zx.j.OFF_ROADER, {
-             Qb: .5,
-             fluidDragVertical: 2,
-             fluidDragHorizontal: .5,
-             fluidSpeedMultiplier: .6,
- ... (4 more removed lines; see GitHub link above)
+           hasFullInventory: wP.j,
+           hasLobbyTab: () => (0, xP.d)({
+             lobbyLeaderboardInfo: sP.b.get("lobbyLeaderboardInfo"),
+             lobbyManage: sP.b.get("lobbyManage")
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5227-L5368` → after: `L193-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L193-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L193-L203) · [Before (L5227-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5227-L5368)

```diff
-           validBlockIds: "solidBlocksOrFluid",
-           parkedBodySize: {
-             width: .5,
-             height: 1.2
-           }
-         },
-         Motorcycle: ax("Motorcycle", Zx.j.KART)
-       },
-       Nx = Object.values(wx).map((xx => xx.meshItemName));
- 
-     function lx(xx) {
-       for (const px of Px.c)
-         if (wx[px].meshItemName === xx) return px;
-       return null
-     }
- 
- ... (126 more removed lines; see GitHub link above)
+           contextActionInputs: () => {
+             var PP, JP, RP, AP;
+             const fP = XP();
+             return {
+               holdingGun: !1 !== (null === fP || void 0 === fP ? void 0 : fP.localPlayerAlive()) && "Gun" === (null === fP || void 0 === fP || null === (PP = fP.items.held()) || void 0 === PP || null === (JP = PP.typeObj) || void 0 === JP ? void 0 : JP.type),
+               customButtons: null !== (RP = sP.b.get("customButtons")) && void 0 !== RP ? RP : null,
+               touchscreenActionButton: null !== (AP = sP.b.get("touchscreenActionButton")) && void 0 !== AP ? AP : null
+             }
+           },
+           pressTouchButton: PP => {
+             PP ? mP(YP) : OP(YP)
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5384-L5411` → after: `L207-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L207-L212) · [Before (L5384-L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5384-L5411)

```diff
-       qx = {
-         "Wood Hang Glider": {
-           ...Yx,
-           physicsState: {
-             type: Zx.s.GLIDER,
-             tier: Zx.n.WOOD
-           }
-         },
-         "Iron Hang Glider": {
-           ...Yx,
-           physicsState: {
-             type: Zx.s.GLIDER,
-             tier: Zx.n.IRON
-           }
-         },
-         "Gold Hang Glider": {
- ... (12 more removed lines; see GitHub link above)
+       qP = () => {
+         const PP = (0, fP.d)(kP()),
+           JP = (0, AP.d)(),
+           RP = null;
+         return () => {
+           PP(), JP(), null === RP || void 0 === RP || RP()
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5413` → after: `L214-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L214-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L214-L225) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5413)

```diff
-       };
+       }
+   },
+   45144: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => wP,
+       h: () => lP,
+       l: () => GP
+     });
+     var AP = RP(1509),
+       fP = RP(45122);
+     const sP = new TextDecoder,
+       SP = new TextEncoder;
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5416` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L228-L234) · [Before (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5416)

```diff
-       return null === xx ? `none:${px}` : `${xx.physicsState.type}:${xx.physicsState.tier}:${px}`
+       const RP = PP.queries.entityName(JP);
+       if (RP === fP.Gc) return;
+       const SP = PP.memoryData(PP.scratch(), 4 + RP, 4, "entity_name's answer");
+       if (!SP) return;
+       const GP = SP.getUint32(0, !0),
+         lP = sP.decode(new Uint8Array(SP.buffer, SP.byteOffset + 4, RP));
+       return (0, AP.c)(lP, !1, GP === fP.Sd ? null : GP)
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5419-L5421` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L237-L241) · [Before (L5419-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5419-L5421)

```diff
-     function nx(xx) {
-       var px;
-       return null === xx || void 0 === xx ? null : null !== (px = qx[xx]) && void 0 !== px ? px : null
+     function lP(PP, JP, RP) {
+       const AP = SP.encode(RP);
+       if (AP.length > fP.yb) return !1;
+       const sP = PP.memoryView(Uint8Array, PP.scratch(), AP.length, "has_effect's name");
+       return !!sP && (sP.set(AP), 1 === PP.queries.hasEffect(JP, AP.length))
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5427` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L262) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5427)

```diff
-       return ox.has(xx)
+       return PP.includes("Leaf Bed")
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5431` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L266) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5431)

```diff
-       return Lx.has(xx)
+       return / Bed(?: Head)?(?:\||$)/.test(PP) && !AP(PP)
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5435-L5437` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L270) · [Before (L5435-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5435-L5437)

```diff
-       return xx === Zx.s.DEFAULT || function(xx) {
-         return ox.has(xx) || Lx.has(xx)
-       }(xx)
+       return PP.includes(" Strongbed")
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5441` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L274) · [Before (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5441)

```diff
-       return !Hx(xx) && xx !== Zx.s.SLEEPING
+       return AP(PP) || fP(PP) || sP(PP)
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5446` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L277) · [Before (L5446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5446)

```diff
-       e: () => bx,
+       d: () => SP,
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5448-L5450` → after: `L279-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L279-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L279-L309) · [Before (L5448-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5448-L5450)

```diff
-       j: () => fx,
-       n: () => Ux,
-       q: () => zx,
+       h: () => sP,
+       j: () => fP
+     })
+   },
+   40810: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => wP
+     });
+     var AP = RP(40815),
+       fP = RP(11649);
+     const sP = [],
+       SP = [],
+       GP = [],
+       lP = [];
+     for (const IP of Object.keys(fP.k))(0, AP.g)(IP) ? sP.push(IP) : (0, AP.j)(IP) && SP.push(IP), (0, AP.h)(IP) && GP.push(IP), (IP.includes(" Bed Head") || IP.includes(" Strongbed Head")) && lP.push(IP);
+     const wP = {
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L5452` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/145.js#L311) · [Before (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/145.js#L5452)

```diff
-       t: () => Fx
+       w: () => GP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4-L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/146.js#L4-L3951) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   8548: (xx, px, gx) => {
+   40528: (PP, JP, RP) => {
+     function AP(PP, JP, RP, AP) {
+       return !(RP && !PP.aimable) && (!JP || PP.gun && "head" !== AP)
+     }
+ 
+     function fP(PP) {
+       return Math.max(.1 * PP, 1)
+     }
+ 
+     function sP(PP, JP) {
+       return !PP && JP
+     }
+     RP.d(JP, {
+       c: () => sP,
+       d: () => fP,
+       h: () => AP
+ ... (3932 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L6` → after: `L3953-L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L3953-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/146.js#L3953-L3957) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/146.js#L6)

```diff
-       b: () => Zx
+       b: () => TP,
+       e: () => xP,
+       g: () => lP,
+       h: () => gP,
+       k: () => hP
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L9-L177` → after: `L5388-L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L5388-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/146.js#L5388-L5506) · [Before (L9-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/146.js#L9-L177)

```diff
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
-       musicVolumeLevel: .6,
- ... (153 more removed lines; see GitHub link above)
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
+       },
+       nP = {
+         "Wood Hang Glider": {
+           ...ZP,
+           physicsState: {
+             type: AP.s.GLIDER,
+             tier: AP.l.WOOD
+           }
+         },
+         "Iron Hang Glider": {
+           ...ZP,
+ ... (103 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/147.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/147.js#L4)

```diff
-   8568: (xx, px, gx) => {
+   8531: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/147.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/147.js#L6-L8)

```diff
-       d: () => bx,
-       f: () => Px,
-       i: () => Ux
+       b: () => AP
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L10-L390` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/147.js#L8-L47) · [Before (L10-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/147.js#L10-L390)

```diff
-     var Zx = gx(1233);
-     class Px extends Error {
-       constructor(xx) {
-         super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const Ux = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
- ... (365 more removed lines; see GitHub link above)
+     const AP = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L470-L700` → after: `L50-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L50-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/147.js#L50-L177) · [Before (L470-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/147.js#L470-L700)

```diff
-       Yx = {
-         targetBytes: Fx,
-         leastBytes: fx
-       };
- 
-     function qx(xx) {
-       return {
-         targetBytes: xx,
-         leastBytes: 0
-       }
-     }
- 
-     function hx(xx) {
-       return xx >= Px.c ? dx : Yx
-     }
-     const nx = 2 * Ux;
- ... (215 more removed lines; see GitHub link above)
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (112 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148, 756];
+ export const ids = [148];
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L4-L6)

```diff
-   39639: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => tp
+   8550: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP,
+       e: () => fP,
+       f: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L85` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L10-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L10-L36) · [Before (L8-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L8-L85)

```diff
-     var Zx = gx(475),
-       Px = gx(4595),
-       Ux = gx(4559),
-       bx = gx(4607),
-       Fx = gx(5610),
-       fx = gx(1429),
-       zx = gx(47),
-       kx = gx(2157),
-       sx = gx(1662),
-       ax = gx(1770),
-       wx = gx(1352),
-       Nx = gx.n(wx),
-       lx = gx(2074),
-       Ix = gx(74),
-       cx = gx(92),
-       vx = gx(3826),
- ... (62 more removed lines; see GitHub link above)
+     var AP = RP(1205);
+     class fP extends Error {
+       constructor(PP) {
+         super("The game server didn't answer in time"), this.leg = PP, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const sP = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L87-L251` → after: `L38-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L38-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L38-L64) · [Before (L87-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L87-L251)

```diff
-           return fx(), () => {
-             Fx = !0, clearTimeout(Ux)
-           }
-         }), [xx, px, Px, gx, Zx]), Ux.requestKey === Px ? Ux.leaderboard : {
-           status: "loading"
-         }
-       }(gx, zx), ax = function(xx) {
-         const px = (0, Ix.useRef)(null),
-           gx = (0, Ix.useRef)(0),
-           Zx = (0, Ix.useRef)(),
-           [Px, Ux] = (0, Ix.useState)({});
-         return (0, Ix.useEffect)((() => {
-           const Px = null === xx || void 0 === xx ? void 0 : xx.entries;
-           if (!Px) return;
-           const bx = new Map(Px.map((xx => [xx.player.name, xx.value]))),
-             Fx = px.current;
- ... (149 more removed lines; see GitHub link above)
+           this.waiting.add(RP), PP.addEventListener("abort", RP, {
+             once: !0
+           })
+         }))
+       }
+     };
+     class SP {
+       constructor(PP) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new AP.d(45e3, PP), this.slow = new AP.d(8e3, (() => {
+           this.countedSlow = !0, sP.add()
+         }))
+       }
+       restart() {
+         sP.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L255-L299` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L78) · [Before (L255-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L255-L299)

```diff
-       let {
-         event: px,
-         progress: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, fx.D)(), Px = null !== gx && px.prizeGoals.some(((xx, px) => gx[px] >= xx.target));
-       let Ux = 1 === px.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return Px && (Ux = "gameEvents:prizeEarned"), (0, Jx.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, Jx.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: Zx(Ux)
-         }), (0, Jx.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: px.prizeGoals.map(((xx, px) => {
- ... (29 more removed lines; see GitHub link above)
+       return 2 ** Math.floor(Math.log2(Math.max(1, PP / fP)))
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L308-L401` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L82) · [Before (L308-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L308-L401)

```diff
-       let {
-         gameNameWithVariation: px
-       } = xx;
-       const gx = (0, Ox.D)(px),
-         [Zx, Px] = (0, Ix.useState)(null);
-       if ((0, Ix.useEffect)((() => {
-           if (!gx) return;
-           let xx = !0;
-           return (0, Vx.g)(gx).then((px => {
-             xx && Px(px)
-           })).catch((xx => {
-             console.error(`Failed to load the page copy for ${gx.name}`, xx)
-           })), () => {
-             xx = !1
-           }
-         }), [gx]), !gx || !Zx || Zx.name !== gx.name) return null;
- ... (78 more removed lines; see GitHub link above)
+       return (PP / fP).toFixed(1)
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L403-L426` → after: `L84-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L84-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L84-L105) · [Before (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L403-L426)

```diff
-     var ix = gx(1693),
-       rx = gx(110),
-       mx = gx(1376),
-       Ex = gx(37024),
-       jx = gx(2021),
-       Rx = gx(1855),
-       Ax = gx(1844),
-       xp = gx(1946),
-       pp = gx(1794),
-       gp = gx(1648),
-       Zp = gx(39644),
-       Pp = gx(787),
-       Up = gx(775),
-       bp = gx(488),
-       Fp = gx(1333),
-       fp = gx(1867),
- ... (8 more removed lines; see GitHub link above)
+   },
+   39699: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => sP,
+       f: () => lP,
+       j: () => GP,
+       m: () => SP,
+       p: () => wP,
+       r: () => IP,
+       u: () => jP
+     });
+     var AP = RP(898);
+     const fP = 32 * RP(39411).h,
+       sP = 6144,
+       SP = 4608,
+       GP = 512,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L429-L450` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L108) · [Before (L429-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L429-L450)

```diff
-       let {
-         preview: px,
-         isBroken: gx
-       } = xx;
-       const Zx = null === px ? null : (0, Ux.e)(px, "small"),
-         bx = (0, Px.g)(null !== Zx && void 0 !== Zx ? Zx : Ux.l);
-       return null === px ? (0, Jx.jsx)("div", {
-         className: Nx()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: gx
-         }),
-         children: (0, Jx.jsx)(ix.b, {
-           name: gx ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Jx.jsx)("div", {
-         className: Nx()("FeaturedGamesPopupSlotThumbnail", Fx.j),
-         style: (0, Fx.f)(bx),
- ... (6 more removed lines; see GitHub link above)
+       return Math.floor(fP * PP / sP)
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L454-L559` → after: `L112-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L112-L120) · [Before (L454-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L454-L559)

```diff
-       let {
-         schematicId: px,
-         gameName: gx
-       } = xx;
-       const {
-         userContext: Px
-       } = (0, qx.c)(), Ux = (0, Ip.c)(), [bx, Fx] = (0, Ix.useState)(null), [fx, zx] = (0, Ix.useState)(null), [kx, sx] = (0, Ix.useState)(!1), wx = (0, Ix.useCallback)((() => {
-         zx(null), Hx.e.getFeaturedGames(Px).then((xx => {
-           Ux.current && Fx(xx.slots)
-         })).catch((xx => {
-           console.error("Failed to get featured games", xx), Ux.current && zx("Failed to load featured games")
-         }))
-       }), [Px, Ux]);
-       (0, Ix.useEffect)((() => {
-         wx()
-       }), [wx]);
- ... (90 more removed lines; see GitHub link above)
+       const JP = gP(PP);
+       let RP = AP.d.maxChunkHorizAddDistance,
+         fP = AP.d.maxChunkVertAddDistance;
+       if (jP(RP + 1, fP + 1) <= JP) return null;
+       for (; jP(RP + 1, fP + 1) > JP && (RP > 0 || fP > 0);) RP > fP ? RP-- : fP--;
+       return {
+         horizontal: RP,
+         vertical: fP
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L568-L590` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L124) · [Before (L568-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L568-L590)

```diff
-       let {
-         customLobbies: px,
-         favouriteLobbies: gx,
-         toggleLikeLobby: Zx,
-         showReport: Px
-       } = xx;
-       const [Ux, bx] = (0, Ix.useState)(hp);
-       return (0, Ix.useEffect)((() => {
-         if (Ux >= px.length) return;
-         let xx = !0;
-         return (0, qp.g)().then((() => {
-           xx && bx(Ux + np)
-         })), () => {
-           xx = !1
-         }
-       }), [Ux, px.length]), (0, Jx.jsx)(Jx.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       return PP - Math.floor(PP / 6)
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L622-L639` → after: `L128-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L128-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L128-L133) · [Before (L622-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L622-L639)

```diff
-       const gx = ap.f[xx.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Ux.e)(xx, "large"),
-         badges: [],
-         category: xx.gameCategory,
-         title: void 0 !== (null === gx || void 0 === gx ? void 0 : gx.title) ? px(gx.title) : xx.name,
-         variationTitle: null,
-         description: void 0 !== (null === gx || void 0 === gx ? void 0 : gx.description) ? px(gx.description) : xx.description,
-         ownerSocialPreviewWithoutLocation: "owner" in xx ? xx.owner : null,
-         ccu: xx.ccu,
-         favourites: xx.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in xx ? xx.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       const RP = Math.max(PP, JP);
+       let AP = 0;
+       for (let fP = -RP; fP <= RP; fP++)
+         for (let sP = -RP; sP <= RP; sP++)
+           for (let SP = -RP; SP <= RP; SP++) vP(PP, JP, fP, sP, SP) && AP++;
+       return AP
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L642-L650` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L136-L138) · [Before (L642-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L642-L650)

```diff
-     function Kp(xx) {
-       var px, gx, Zx;
-       return null !== (px = null !== (gx = (0, Xp.l)() ? function(xx) {
-         for (const [px, gx] of Object.entries(yp)) {
-           const Zx = [px, ...gx.map((xx => (0, bp.$b)(px, xx)))];
-           if (Zx.includes(xx)) return Zx
-         }
-         return null
-       }(xx) : null) && void 0 !== gx ? gx : null === (Zx = ap.d[xx]) || void 0 === Zx ? void 0 : Zx.listedVariations) && void 0 !== px ? px : null
+     function vP(PP, JP, RP, AP, fP) {
+       const sP = RP * RP + fP * fP;
+       return PP === JP ? sP + AP * AP <= PP * PP : PP > JP ? Math.abs(AP) <= JP && sP + AP * AP <= PP * PP : sP <= PP * PP && sP + AP * AP <= JP * JP
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L652` → after: `L140-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L140-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L140-L173) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L652)

```diff
-     const Wp = (0, wp.c)() ? (0, Ix.lazy)((() => Promise.all([gx.e(283), gx.e(344), gx.e(282), gx.e(290), gx.e(256)]).then((() => gx(54529))))) : null;
+   },
+   39691: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => mP,
+       g: () => UP,
+       h: () => MP,
+       i: () => CP,
+       l: () => kP,
+       n: () => QP,
+       r: () => KP
+     });
+     var AP = RP(898),
+       fP = RP(115),
+       sP = RP(832),
+       SP = RP(970),
+       GP = RP(5176),
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L654` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L175) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L654)

```diff
-     function tp() {
+     function YP(PP, JP) {
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L656-L662` → after: `L177-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L177-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L177-L215) · [Before (L656-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L656-L662)

```diff
-         gameNameWithVariation: xx
-       } = (0, Rx.y)();
-       if ((0, Ix.useEffect)(Hp.o, []), xx && (0, Pp.p)(xx)) return (0, Jx.jsx)(Op, {
-         urlId: xx
-       }, xx);
-       const px = xx && (0, Up.l)(xx) ? xx : "firstParty";
-       return (0, Jx.jsx)(Mp, {}, px)
+         os: RP,
+         deviceMemory: AP
+       } = PP;
+       if (PP.oldIosLowMem) return {
+         footprintBytes: aP,
+         basis: "ios-old",
+         namesLimit: !0
+       };
+       if ("ios" === RP) switch ((0, SP.f)(PP)) {
+         case "ipad_m":
+           return {
+             footprintBytes: WP(yP.c, JP), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+             footprintBytes: hP, basis: "ipad", namesLimit: !0
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L666-L702` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L219-L220) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L666-L702)

```diff
-       let {
-         urlId: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, fx.D)(), {
-         userContext: Zx,
-         isUserContextUpdating: Px
-       } = (0, qx.c)(), Ux = (0, Ix.useMemo)((() => (0, jx.j)(px)), [px]);
-       (0, Ix.useMemo)((() => {
-         if (null === Ux) return;
-         const xx = mx.userContextManager.peekCurrentUserContext();
-         (null !== xx ? Hx.e.getGame(xx, Ux.schematicId) : mx.userContextManager.getCurrentUserContext().then((xx => Hx.e.getGame(xx, Ux.schematicId)))).catch((xx => {
-           null === (0, Hx.i)(xx) && console.error(`Failed to get the custom game ${Ux.schematicId}`, xx), (0, jx.g)(px)
-         }))
-       }), [Ux, px]);
- ... (21 more removed lines; see GitHub link above)
+       var JP;
+       return HP + (0, zP.k)(null !== (JP = PP.jsFloor) && void 0 !== JP ? JP : null) - zP.h
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L705-L706` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L223-L224) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L705-L706)

```diff
-     function Vp(xx, px) {
-       (0, Ax.navigateToHomePage)(), (0, ep.i)(xx, px)
+     function WP(PP) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP) + PP * ZP
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L709-L714` → after: `L227-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L227-L230) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L709-L714)

```diff
-     function Mp(xx) {
-       var px, gx, bx, wx, Cx, Bx, ex, Xx;
-       let {
-         gameNameWithVariation: Dx,
-         knownCustomGame: Qx = null
-       } = xx;
+     function mP() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cP(),
+         JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.siteUsed;
+       if ("android" !== PP.os || "mobileAndroid" === JP) return !0;
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L716-L899` → after: `L232-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L232-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L232-L236) · [Before (L716-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L716-L899)

```diff
-         t: Kx
-       } = (0, fx.D)();
-       (0, sp.h)();
-       const tx = (0, sp.m)(),
-         {
-           userContext: Vx,
-           isUserContextUpdating: Mx
-         } = (0, qx.c)(),
-         Gx = (0, Cp.f)(),
-         Sx = (0, Ax.useNavigatePreserveSearch)(),
-         mx = (0, Rx.y)(),
-         Ex = (0, Ix.useMemo)((() => Dx ? {
-           gameNameWithVariation: Dx
-         } : mx), [Dx, mx]),
-         jx = (0, zp.m)(Ex),
-         pp = (0, Ix.useMemo)((() => {
- ... (168 more removed lines; see GitHub link above)
+         footprintBytes: RP,
+         basis: AP
+       } = YP(PP, iP(PP));
+       return "android" === AP || RP > 2 * LP
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L901-L1333` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L238-L240) · [Before (L901-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L901-L1333)

```diff
-       function cg(xx) {
-         (0, Bp.e)(), Sx((0, dx.b)(pp.gameNameWithVariation, xx))
-       }(0, Ix.useEffect)((() => {
-         Ig && (0, Ax.navigateToHomePage)()
-       }), [Ig]), (0, Ix.useEffect)((() => {
-         if (!1 === Mp.canCreateCustomLobbies) return;
-         let xx = !0;
-         return null !== Mp.showWorldsInsteadOfCustomLobbies && !1 === Mx && (jp(!0), Hx.e.getFavouriteLobbies(Vx).then((xx => {
-           pg(xx)
-         })), Hx.e.getOpenCustomLobbies(Vx, {
-           gameNameWithVariation: Mp.showWorldsInsteadOfCustomLobbies ? "classic" : pp.gameNameWithVariation,
-           onlyOwnedLobbies: "owned" === gg,
-           onlyFavouriteLobbies: "favourite" === gg
-         }).then((px => {
-           xx && (0, cx.unstable_batchedUpdates)((() => {
-             Ap(px), jp(!1)
- ... (417 more removed lines; see GitHub link above)
+     function OP(PP, JP) {
+       const RP = Math.min(PP, WP(yP.c, JP));
+       return JP + Math.max(0, RP - JP) / 2
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1336` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L243-L246) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1336)

```diff
-     function Gp(xx) {
+     function rP(PP, JP, RP) {
+       var fP, sP, SP, lP, wP;
+       let IP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const jP = iP(PP);
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1338-L1365` → after: `L248-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L248-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L248-L267) · [Before (L1338-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1338-L1365)

```diff
-         variation: px,
-         isSelected: gx,
-         children: Zx
-       } = xx;
-       const fx = ap.d[px],
-         kx = (0, Ux.i)(px, (0, Ux.k)(fx)),
-         sx = (0, Px.g)(kx),
-         ax = (0, bx.f)([(0, Ux.h)(px, (0, Ux.d)(fx))]);
-       return (0, Jx.jsxs)(Ax.LinkPreserveSearch, {
-         to: (0, Ox.z)(px),
-         replace: !0,
-         className: Nx()("GameInformationVariation", Fx.j, {
-           SelectedGameInformationVariation: gx
-         }),
-         onClick: xx => {
-           if (!(0, pp.d)(xx)) return;
- ... (12 more removed lines; see GitHub link above)
+         footprintBytes: zP,
+         basis: pP,
+         namesLimit: xP
+       } = YP(PP, jP);
+       RP && (zP = OP(zP, jP), pP += "+killed", xP = !0), null !== JP && WP(JP, jP) < zP && (zP = WP(JP, jP), pP += "+learned", xP = !0), pP += (0, vP.A)(null !== (fP = PP.x32) && void 0 !== fP ? fP : null) + (0, gP.f)(null !== (sP = PP.lowRam) && void 0 !== sP ? sP : null) + (0,  … [truncated]
+       const LP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP;
+           const RP = Math.floor((PP - JP) / ZP);
+           return Math.min(yP.c, Math.max(yP.j, RP))
+         }(zP, jP),
+         nP = xP && LP < yP.c ? Math.min(LP, yP.f) : LP,
+         TP = (0, yP.r)(nP);
+       return {
+         footprintBytes: zP,
+         shedFootprintBytes: xP ? Math.max(zP, WP(nP, jP)) : null,
+         chunkCap: nP,
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1367-L1383` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L269-L271) · [Before (L1367-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1367-L1383)

```diff
-   },
-   8583: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => vx
-     });
-     var Zx = gx(74),
-       Px = gx(1770),
-       Ux = gx(1834),
-       bx = gx(2725),
-       Fx = gx(1369),
-       fx = gx(1780),
-       zx = gx(1662),
-       kx = gx(1693),
-       sx = gx(1352),
-       ax = gx.n(sx),
-       wx = gx(8581),
- ... (1 more removed lines; see GitHub link above)
+     let XP = null,
+       oP = null,
+       NP = null;
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1385-L1427` → after: `L273-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L273-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L273-L285) · [Before (L1385-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1385-L1427)

```diff
-     function lx(xx) {
-       let {
-         info: px,
-         className: gx
-       } = xx;
-       const {
-         statusText: Zx,
-         rowText: Px
-       } = (0, wx.c)();
-       return (0, Nx.jsxs)("div", {
-         className: ax()("GameApprovalInfoDetails", gx),
-         children: [(0, Nx.jsxs)("div", {
-           className: ax()("GameApprovalInfoSummary", px.overallPassed ? "Passed" : "Failed"),
-           children: [(0, Nx.jsx)(kx.b, {
-             name: px.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, Nx.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+     function cP() {
+       var PP, JP, RP;
+       return XP ??= {
+         os: (0, fP.getOperatingSystem)(),
+         deviceMemory: navigator.deviceMemory,
+         ...(0, SP.g)(),
+         oldIosLowMem: (0, jP.d)()
+       }, {
+         ...XP,
+         x32: null !== (PP = (0, vP.y)()) && void 0 !== PP ? PP : void 0,
+         lowRam: null !== (JP = (0, gP.e)()) && void 0 !== JP ? JP : void 0,
+         jsFloor: null !== (RP = (0, GP.d)()) && void 0 !== RP ? RP : void 0
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1432-L1440` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L288-L289) · [Before (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1432-L1440)

```diff
-     function vx(xx) {
-       cx.NotificationProvider.showCustomPopup({
-         body: () => (0, Nx.jsx)(dx, {
-           ...xx
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+     function FP() {
+       return rP(cP(), (0, lP.f)(), (0, wP.E)("wasm").length > 0, KP())
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1443-L1533` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L292-L293) · [Before (L1443-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1443-L1533)

```diff
-     function dx(xx) {
-       let {
-         schematicId: px,
-         canOverride: gx,
-         onApprovalChanged: sx
-       } = xx;
-       const {
-         t: ax
-       } = (0, Ix.D)(), {
-         userContext: wx
-       } = (0, Fx.c)(), cx = (0, bx.c)(), [vx, dx] = (0, Zx.useState)(null), [Yx, qx] = (0, Zx.useState)(null), [hx, nx] = (0, Zx.useState)(!1), ox = (0, Zx.useCallback)((() => {
-         qx(null), Ux.e.getGameApprovalInfo(wx, px).then((xx => {
-           cx.current && dx(xx)
-         })).catch((xx => {
-           console.error("Failed to get game approval info", xx), cx.current && qx(ax("studio:approvalLoadFailed"))
-         }))
- ... (75 more removed lines; see GitHub link above)
+     function kP() {
+       return NP ??= (0, pP.s)(rP(cP(), null, !1, KP()).chunkCap), NP
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1535-L1550` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L295-L299) · [Before (L1535-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1535-L1550)

```diff
-   },
-   8581: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => Fx,
-       c: () => bx
-     });
-     var Zx = gx(488),
-       Px = gx(1429);
-     const Ux = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     const qP = "wasmMemoryRecord",
+       eP = {
+         halvedAt: null,
+         reloadSpent: !1
+       };
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1554-L1556` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L311-L313) · [Before (L1554-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1554-L1556)

```diff
-         t: xx,
-         selectedLanguage: px
-       } = (0, Px.D)();
+         halvedAt: RP,
+         reloadSpent: AP
+       } = PP;
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1558-L1610` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L315-L316) · [Before (L1558-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1558-L1610)

```diff
-         statusText: px => xx(Ux[px]),
-         rowText: gx => {
-           const Ux = (xx, gx) => (0, Zx.bb)((0, Px.o)(px.code, xx), 0, gx),
-             bx = (px, gx) => null === gx ? px : xx("studio:approvalWithMinDays", {
-               value: px,
-               days: gx
-             });
-           switch (gx.kind) {
-             case "ownerAccountAge": {
-               const px = gx.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: xx("studio:approvalAccountAgeLabel"),
-                 value: bx(xx(px, {
-                   age: Ux(px, gx.accountAgeMs)
-                 }), gx.minAccountAgeDays)
-               }
- ... (37 more removed lines; see GitHub link above)
+         halvedAt: "number" === typeof RP && Number.isFinite(RP) ? RP : null,
+         reloadSpent: !0 === AP
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1615` → after: `L325-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L325-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L325-L332) · [Before (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1615)

```diff
-       return null === xx.manualOverride && xx.rows.some((xx => "reportHold" === xx.kind && !xx.passed))
+       const JP = (0, IP.x)(),
+         RP = JSON.stringify(PP);
+       try {
+         null === JP || void 0 === JP || JP.setItem(qP, RP)
+       } catch {
+         return !1
+       }
+       return (0, IP.p)(JP, qP) === RP
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1626-L1634` → after: `L336-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L336-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L336-L345) · [Before (L1626-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1626-L1634)

```diff
-       const [xx, px] = (0, Zx.useState)(!1);
-       return (0, Zx.useLayoutEffect)((() => {
-         let xx = !0;
-         return (0, Px.g)().then((() => {
-           xx && px(!0)
-         })), () => {
-           xx = !1
-         }
-       }), []), xx
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
+         JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const RP = dP();
+       return null === RP.halvedAt ? BP({
+         halvedAt: PP,
+         reloadSpent: JP
+       }) ? (NP = null, oP = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : RP.reloadSpent ? "spent" : BP({
+         ...RP,
+         reloadSpent: !0
+       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1656-L1687` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L348-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L348-L354) · [Before (L1656-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1656-L1687)

```diff
-     function Ix(xx, px) {
-       const gx = !0 === px.debugResult.gameRefused,
-         Ux = gx || px.code === Zx.i.REQUEST_TO_MATCHMAKING ? (0, wx.l)(px.message) : null;
-       if (null !== Ux) return qx(xx, xx((0, wx.p)(Ux)), xx(wx.o[Ux])), !0;
-       if (gx) return async function(xx) {
-         const {
-           gameNameWithVariation: px,
-           lobbyName: gx,
-           shownLobbyName: Zx
-         } = fx.gameBridge.latest("connectedGame"), Px = "classic" === px && (0, Fx.G)(gx) ? Zx : await (0, zx.i)(xx, px, gx);
-         return "" !== Px ? xx("general:cantJoinGame", {
-           game: Px
-         }) : xx("general:cantJoinThisGame")
-       }(xx).then((gx => {
-         qx(xx, gx, px.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function CP() {
+       return oP ??= FP(), oP
+     }
+ 
+     function MP() {
+       var PP;
+       return (null !== (PP = oP) && void 0 !== PP ? PP : FP()).basis
```

#### 33. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1691-L1693` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L358) · [Before (L1691-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1691-L1693)

```diff
-       !0 !== (null === px || void 0 === px ? void 0 : px.takenDown) ? qx(xx, xx("general:cantJoinThisGame"), Px.d.customGameTakenDown.text) : dx(xx, "lock", xx("studio:gameTakenDownTitle", {
-         game: px.name
-       }), xx("studio:viewInStudio"), px.schematicId)
+       return PP.setChunkCap(JP.chunkCap)
```

#### 34. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1697` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L376-L377) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1697)

```diff
-       return (0, Ux.r)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
+       var PP, JP;
+       return null !== (PP = null === (JP = performance.memory) || void 0 === JP ? void 0 : JP.IH) && void 0 !== PP ? PP : null
```

#### 35. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1699-L1705` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L379-L381) · [Before (L1699-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1699-L1705)

```diff
-     async function dx(xx, px, gx, Zx, Px) {
-       !0 === await sx.NotificationProvider.showPromptPopup({
-         icon: px,
-         title: gx,
-         confirmText: Zx,
-         cancelText: xx("general:cancel")
-       }).getResult() && (0, Nx.navigatePreserveSearch)((0, lx.p)((0, bx.c)(Px), "manage"))
+ 
+     function IP(PP) {
+       return "floor" === PP ? GP : SP
```

#### 36. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1707-L1711` → after: `L383-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L383-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L383-L432) · [Before (L1707-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1707-L1711)

```diff
-     async function Yx(xx) {
-       try {
-         return await kx.e.getGame(await ax.userContextManager.getCurrentUserContext(), xx, !0)
-       } catch (px) {
-         return (0, kx.h)(px) || console.error(`Failed to get game ${xx}`, px), null
+     class gP {
+       constructor(PP, JP) {
+         this.budgetBytes = PP, this.reads = JP, this.estimate = null, this.shedAt = null
+       }
+       read(PP) {
+         var JP;
+         const RP = this.reads.storedChunks(),
+           AP = this.reads.gpuBytes(),
+           SP = Math.max(null !== (JP = this.reads.jsHeapBytes()) && void 0 !== JP ? JP : 0, this.reads.jsHeapFloorBytes),
+           GP = fP + PP + SP + AP + RP * sP;
+         this.estimate = {
+           wasmBytes: PP,
+           jsHeapBytes: SP,
+           gpuBytes: AP,
+           storedChunks: RP,
+           totalBytes: GP
+ ... (34 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1725` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L436) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1725)

```diff
-   11321: (xx, px, gx) => {
+   39714: (PP, JP, RP) => {
```

#### 38. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1727-L1733` → after: `L438-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L438-L445) · [Before (L1727-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1727-L1733)

```diff
-       e: () => Ux,
-       f: () => fx,
-       h: () => bx,
-       i: () => kx,
-       l: () => sx,
-       o: () => wx,
-       p: () => ax
+       A: () => jP,
+       d: () => YP,
+       j: () => nP,
+       m: () => gP,
+       q: () => DP,
+       s: () => LP,
+       t: () => hP,
+       z: () => aP
```

#### 39. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1735-L1736` → after: `L447-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L447-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L447-L454) · [Before (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1735-L1736)

```diff
-     var Zx = gx(909),
-       Px = gx(6198);
+     var AP = RP(39411),
+       fP = RP(39699);
+     const sP = 64 * AP.e,
+       SP = 40 * AP.h,
+       GP = 36 * AP.h,
+       lP = 20 * AP.h,
+       wP = 2 * AP.h,
+       IP = 5 * AP.h;
```

#### 40. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1739` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L457) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1739)

```diff
-       return bx(xx) === Zx.d.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== PP && "gcPressure" !== PP
```

#### 41. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1743` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L461) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1743)

```diff
-       return "object" === typeof xx && null !== xx ? xx.code : void 0
+       return gP(PP) ? "wasm memory was refused" : "gcPressure" === PP ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 42. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1745` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L463-L467) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1745)

```diff
-     const Fx = new Set([Zx.d.failedConnectionArgs.code, Zx.d.failedConnectionArgs2.code, Zx.d.failedConnectionArgs4.code, Zx.d.failedConnectionArgs5.code]);
+     const vP = 2 * AP.h,
+       yP = 4 * AP.h,
+       zP = 35 * AP.h + vP + yP,
+       pP = 6.5 * AP.h,
+       xP = 132.5 * AP.e;
```

#### 43. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1748` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L470-L471) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1748)

```diff
-       return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && Fx.has(xx.code)
+       const JP = pP + (0, fP.p)(PP) + PP * xP;
+       return Math.ceil((2 * zP + JP) / sP) * sP
```

#### 44. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1750` → after: `L473-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L473-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L473-L481) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1750)

```diff
-     let zx = 0;
+     LP(fP.c), AP.h, AP.h, AP.h;
+     const HP = {
+         targetBytes: SP,
+         leastBytes: lP
+       },
+       ZP = {
+         targetBytes: GP,
+         leastBytes: lP
+       };
```

#### 45. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1752-L1753` → after: `L483-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L483-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L483-L487) · [Before (L1752-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1752-L1753)

```diff
-     function kx() {
-       return zx++, 1 === zx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function nP(PP) {
+       return {
+         targetBytes: PP,
+         leastBytes: 0
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1757-L1758` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L491) · [Before (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1757-L1758)

```diff
-       var px;
-       return null !== (px = Object.keys(Px.e).find((px => Px.e[px] === xx))) && void 0 !== px ? px : null
+       return PP >= fP.c ? HP : ZP
```

#### 47. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1761-L1762` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L495-L496) · [Before (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1761-L1762)

```diff
-     function ax(xx) {
-       return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function hP(PP, JP, RP) {
+       return PP + JP + TP > RP
```

#### 48. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1765-L1768` → after: `L499-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L499-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/148.js#L499-L708) · [Before (L1765-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/148.js#L1765-L1768)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? PP => {
+         requestIdleCallback(PP)
+       } : null
+     };
+     class YP {
+       constructor(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aP;
+         this.memory = PP, this.readPeakStoredChunks = JP, this.onError = RP, this.clock = AP, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(PP, JP, RP) {
+         this.shedding = {
+           shed: PP,
+ ... (194 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [149, 758];
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L4-L8)

```diff
-   40068: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => fx,
-       h: () => Fx,
-       j: () => bx
+   39862: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => qJ
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L10-L12` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L8-L41) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L10-L12)

```diff
-     var Zx = gx(2157);
-     let Px = !1;
-     const Ux = [];
+     var AP = RP(445),
+       fP = RP(4639),
+       sP = RP(4610),
+       SP = RP(4658),
+       GP = RP(5716),
+       lP = RP(1442),
+       wP = RP(36),
+       IP = RP(2160),
+       gP = RP(1673),
+       jP = RP(1784),
+       vP = RP(1337),
+       yP = RP.n(vP),
+       zP = RP(2078),
+       pP = RP(71),
+       xP = RP(93),
+       LP = RP(3812),
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L15-L18` → after: `L44-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L44-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L44-L251) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L15-L18)

```diff
-       if (xx !== Px) {
-         Px = xx;
-         for (const xx of Ux) xx()
-       }
+       var JP;
+       let {
+         eventName: RP,
+         children: AP
+       } = PP;
+       const {
+         t: fP
+       } = (0, lP.A)(), sP = iP.i[RP], [SP, GP] = (0, pP.useState)((() => Date.now() >= sP.endsAt.getTime())), [wP, IP] = (0, pP.useState)("overall"), gP = function(PP, JP) {
+         const {
+           userContext: RP,
+           isUserContextUpdating: AP
+         } = (0, nP.e)(), fP = `${PP}:${JP}`, [sP, SP] = (0, pP.useState)({
+           requestKey: fP,
+           leaderboard: {
+             status: "loading"
+           }
+ ... (192 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L22` → after: `L255-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L255-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L255-L299) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L22)

```diff
-       Ux.push(xx)
+       let {
+         event: JP,
+         progress: RP
+       } = PP;
+       const {
+         t: AP
+       } = (0, lP.A)(), fP = null !== RP && JP.prizeGoals.some(((PP, JP) => RP[JP] >= PP.target));
+       let sP = 1 === JP.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return fP && (sP = "gameEvents:prizeEarned"), (0, NP.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, NP.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: AP(sP)
+         }), (0, NP.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JP.prizeGoals.map(((PP, JP) => {
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L25-L27` → after: `L307-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L307-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L307-L401) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L25-L27)

```diff
-     function fx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return Px || (0, Zx.isTextEntry)(xx)
+     function CP(PP) {
+       let {
+         gameNameWithVariation: JP
+       } = PP;
+       const RP = (0, eP.G)(JP),
+         [AP, fP] = (0, pP.useState)(null);
+       if ((0, pP.useEffect)((() => {
+           if (!RP) return;
+           let PP = !0;
+           return (0, dP.g)(RP).then((JP => {
+             PP && fP(JP)
+           })).catch((PP => {
+             console.error(`Failed to load the page copy for ${RP.name}`, PP)
+           })), () => {
+             PP = !1
+           }
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L29-L47` → after: `L403-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L403-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L403-L426) · [Before (L29-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L29-L47)

```diff
-   },
-   11095: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx,
-       d: () => Ux
-     });
-     var Zx = gx(2386);
-     const Px = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Ux = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && Px.test(xx.keycode),
-       bx = xx => "Space" === xx ? "_" : Zx.h[xx]
-   },
-   39961: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Ux,
-       g: () => bx,
-       i: () => Fx
- ... (3 more removed lines; see GitHub link above)
+     var MP = RP(1706),
+       UP = RP(115),
+       tP = RP(1364),
+       bP = RP(37194),
+       VP = RP(2025),
+       EP = RP(1871),
+       uP = RP(1857),
+       PJ = RP(1965),
+       JJ = RP(1809),
+       RJ = RP(1658),
+       AJ = RP(39870),
+       fJ = RP(792),
+       sJ = RP(779),
+       SJ = RP(457),
+       GJ = RP(1316),
+       lJ = RP(1890),
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L49-L50` → after: `L428-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L428-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L428-L450) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L49-L50)

```diff
-     function Ux() {
-       return Zx
+     function xJ(PP) {
+       let {
+         preview: JP,
+         isBroken: RP
+       } = PP;
+       const AP = null === JP ? null : (0, sP.d)(JP, "small"),
+         SP = (0, fP.f)(null !== AP && void 0 !== AP ? AP : sP.o);
+       return null === JP ? (0, NP.jsx)("div", {
+         className: yP()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: RP
+         }),
+         children: (0, NP.jsx)(MP.b, {
+           name: RP ? "triangle-exclamation" : "star"
+         })
+       }) : (0, NP.jsx)("div", {
+         className: yP()("FeaturedGamesPopupSlotThumbnail", GP.j),
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L54-L57` → after: `L454-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L454-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L454-L559) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L54-L57)

```diff
-       if (Zx === xx) return !1;
-       Zx = xx;
-       for (const px of Px) px();
-       return !0
+       let {
+         schematicId: JP,
+         gameName: RP
+       } = PP;
+       const {
+         userContext: fP
+       } = (0, nP.e)(), sP = (0, pJ.d)(), [SP, GP] = (0, pP.useState)(null), [lP, wP] = (0, pP.useState)(null), [IP, gP] = (0, pP.useState)(!1), vP = (0, pP.useCallback)((() => {
+         wP(null), WP.e.getFeaturedGames(fP).then((PP => {
+           sP.current && GP(PP.slots)
+         })).catch((PP => {
+           console.error("Failed to get featured games", PP), sP.current && wP("Failed to load featured games")
+         }))
+       }), [fP, sP]);
+       (0, pP.useEffect)((() => {
+         vP()
+       }), [vP]);
+ ... (90 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L61-L105` → after: `L568-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L568-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L568-L581) · [Before (L61-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L61-L105)

```diff
-       Px.push(xx)
-     }
-   },
-   43680: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => Zx
-     });
-     class Zx {
-       constructor(xx) {
-         this.events = xx, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(xx, px) {
-         if (null === xx) return this.recent.length = 0, void this.endEpisode(px);
-         if (this.sampleSum += xx, this.sampleCount++, this.recent.push(xx), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, xx), this.episode.sum += xx, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const gx = function(xx) {
-           let px = 0;
- ... (29 more removed lines; see GitHub link above)
+       let {
+         customLobbies: JP,
+         favouriteLobbies: RP,
+         toggleLikeLobby: AP,
+         showReport: fP
+       } = PP;
+       const [sP, SP] = (0, pP.useState)(DJ);
+       return (0, pP.useEffect)((() => {
+         if (sP >= JP.length) return;
+         let PP = !0;
+         return (0, nJ.g)().then((() => {
+           PP && SP(sP + TJ)
+         })), () => {
+           PP = !1
```

#### 11. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L111` → after: `L643-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L643-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L643-L650) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L111)

```diff
-       return xx < 15 ? "<15" : xx < 30 ? "15-30" : xx < 50 ? "30-50" : "50+"
+       var JP, RP, AP;
+       return null !== (JP = null !== (RP = (0, rJ.k)() ? function(PP) {
+         for (const [JP, RP] of Object.entries(XJ)) {
+           const AP = [JP, ...RP.map((PP => (0, SJ.dc)(JP, PP)))];
+           if (AP.includes(PP)) return AP
+         }
+         return null
+       }(PP) : null) && void 0 !== RP ? RP : null === (AP = jJ.e[PP]) || void 0 === AP ? void 0 : AP.listedVariations) && void 0 !== JP ? JP : null
```

#### 12. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L114-L115` → after: `L654-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L654-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L654-L662) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L114-L115)

```diff
-     function Ux(xx) {
-       return Math.round(10 * xx) / 10
+     function qJ() {
+       const {
+         gameNameWithVariation: PP
+       } = (0, EP.A)();
+       if ((0, pP.useEffect)(WJ.r, []), PP && (0, fJ.o)(PP)) return (0, NP.jsx)(eJ, {
+         urlId: PP
+       }, PP);
+       const JP = PP && (0, sJ.o)(PP) ? PP : "firstParty";
+       return (0, NP.jsx)(KJ, {}, JP)
```

#### 13. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L125-L188` → after: `L666-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L666-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L666-L679) · [Before (L125-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L125-L188)

```diff
-       if ("error" === xx.type) {
-         const {
-           error: px,
-           filename: gx
-         } = xx;
-         return px instanceof Error && (gx.startsWith(window.location.origin) || gx.startsWith("wasm://"))
-       }
-       const px = xx.reason;
-       if (px instanceof Error) {
-         var gx;
-         const xx = `${px.name}: ${px.message}`;
-         return !(0, Zx.u)(null !== (gx = px.stack) && void 0 !== gx ? gx : "") && !(0, Zx.n)(xx) && !(0, Zx.q)(xx)
-       }
-       return "string" === typeof px && !(0, Zx.n)(px)
-     }
-   },
- ... (48 more removed lines; see GitHub link above)
+       let {
+         urlId: JP
+       } = PP;
+       const {
+         t: RP
+       } = (0, lP.A)(), {
+         userContext: AP,
+         isUserContextUpdating: fP
+       } = (0, nP.e)(), sP = (0, pP.useMemo)((() => (0, VP.h)(JP)), [JP]);
+       (0, pP.useMemo)((() => {
+         if (null === sP) return;
+         const PP = tP.userContextManager.peekCurrentUserContext();
+         (null !== PP ? WP.e.getGame(PP, sP.schematicId) : tP.userContextManager.getCurrentUserContext().then((PP => WP.e.getGame(PP, sP.schematicId)))).catch((PP => {
+           null === (0, WP.i)(PP) && console.error(`Failed to get the custom game ${sP.schematicId}`, PP), (0, VP.g)(JP)
```

#### 14. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L190-L216` → after: `L681-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L681-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L681-L695) · [Before (L190-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L190-L216)

```diff
-       }
-       onKey(xx) {
-         return Tx(this.keyListeners, xx)
-       }
-       onUnboundKey(xx) {
-         return this.onKey(((px, gx, Zx, Px, Ux, bx) => {
-           gx && Px && !Zx && xx(px, bx)
-         }))
-       }
-       onActions(xx) {
-         return Tx(this.actionsListeners, xx)
-       }
-       onPointerLock(xx) {
-         return Tx(this.pointerLockListeners, xx)
-       }
-       getActionBits() {
- ... (11 more removed lines; see GitHub link above)
+       }), [sP, JP]);
+       const [SP, GP] = (0, pP.useState)(null), wP = (0, bP.b)();
+       (0, pP.useEffect)((() => {
+         if (null !== sP || fP) return;
+         let PP = !0;
+         return WP.e.getGameByUrlId(AP, JP).then((AP => {
+           PP && (AP.takenDown ? dJ(RP, AP) : GP({
+             urlId: JP,
+             game: AP
+           }))
+         })).catch((AP => {
+           const fP = null !== (0, WP.i)(AP);
+           fP || console.error(`Failed to find the custom game with urlId ${JP}`, AP), PP && (fP ? dJ(RP, null) : (0, uP.navigateToHomePage)())
+         })), () => {
+           PP = !1
```

#### 15. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L218-L252` → after: `L697-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L697-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L697-L742) · [Before (L218-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L218-L252)

```diff
-         return !1
-       }
-       listen(xx, px) {
-         this.doc = px, this.typingTarget = px.activeElement, this.typing = this.source.isTyping(px.activeElement), this.pointerLocked = null !== px.pointerLockElement;
-         const gx = {
-           capture: !0,
-           passive: !0
-         };
-         xx.addEventListener("keydown", (xx => {
-           this.updateTyping(Lx(xx)), xx.isComposing || this.typing || this.keyDown(xx.code, xx.altKey || xx.ctrlKey || xx.metaKey)
-         }), gx), xx.addEventListener("keyup", (xx => {
-           this.typing || ("MetaLeft" === xx.code || "MetaRight" === xx.code ? this.releaseAll() : this.keyUp((0, vx.f)(xx.code)))
-         }), gx);
-         const Zx = xx => {
-           if ("pointerdown" === xx.type ? this.pointersDown.set(xx.pointerId, this.source.now()) : "pointerup" === xx.type && this.pointersDown.delete(xx.pointerId), "mouse" === xx.pointerType && xx.isTrusted) {
-             const px = ("pointerdown" === xx.type || 0 !== this.gameButtons) && this.source.isOnGame(Lx(xx));
- ... (19 more removed lines; see GitHub link above)
+       }), [JP, sP, fP, AP, RP]);
+       const IP = null !== sP && void 0 !== sP ? sP : (null === SP || void 0 === SP ? void 0 : SP.urlId) === JP ? SP.game : null;
+       return null === IP ? (0, NP.jsx)(rP.b, {}) : wP ? (0, NP.jsx)(KJ, {
+         gameNameWithVariation: (0, sJ.z)(IP.schematicId),
+         knownCustomGame: IP
+       }, IP.schematicId) : null
+     }
+ 
+     function dJ(PP, JP) {
+       (0, uP.navigateToHomePage)(), (0, OJ.g)(PP, JP)
+     }
+ 
+     function KJ(PP) {
+       var JP, RP, SP, vP, iP, mP, OP, rP;
+       let {
+         gameNameWithVariation: oP,
+ ... (30 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L254-L260` → after: `L744-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L744-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L744-L769) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L254-L260)

```diff
-         }))
-       }
-       keyDown(xx, px) {
-         const gx = (0, vx.f)(xx);
-         if (0 === this.vk[gx]) {
-           const xx = this.source.now();
-           this.press(gx, px, xx) && this.updateActionBits(xx)
+         }), [VP]);
+       (0, pP.useEffect)((() => {
+         const PP = VP.gameNameWithVariation;
+         JJ.gameNameWithVariation !== PP && PP !== (0, SJ.ec)(PP) && QP((0, eP.B)(JJ.gameNameWithVariation), {
+           replace: !0
+         })
+       }), [JJ.gameNameWithVariation, VP.gameNameWithVariation, QP]);
+       const [fJ, vJ] = (0, pP.useState)(""), pJ = pP.useRef(null), [xJ, nJ] = (0, pP.useState)(), DJ = (0, sJ.o)(JJ.gameNameWithVariation), TJ = (0, pP.useMemo)((() => DJ ? null : function(PP, JP, RP) {
+         var AP, fP;
+         const SP = jJ.e[PP];
+         return (0, oJ.J)(SP) ? null : {
+           listedVariations: FJ(PP),
+           backgroundImage: (0, sP.h)(PP, (0, sP.b)(SP)),
+           badges: (0, IP.filterBadges)(SP.badges),
+           category: SP.type,
+           title: RP(SP.title),
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L262-L283` → after: `L771-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L771-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L771-L793) · [Before (L262-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L262-L283)

```diff
-       }
-       keyUp(xx) {
-         const px = this.source.now();
-         this.release(xx, px) && this.updateActionBits(px)
-       }
-       setMouseButtons(xx, px, gx) {
-         const Zx = xx ^ this.mouseButtons;
-         if (0 === Zx) return;
-         const Px = Zx & xx;
-         this.gameButtons = this.gameButtons & ~Px & xx | (gx ? Px : 0), this.mouseButtons = xx, this.mouseShortcut = px;
-         for (const [Ux, bx] of nx) 0 !== (Zx & Ux) && (0 === (xx & Ux) ? this.keyUp((0, vx.f)(bx)) : !this.typing && this.source.isInPlay() && this.keyDown(bx, px))
-       }
-       reconcile() {
-         const xx = this.playStateChangedAtMs,
-           px = this.typingTarget;
-         if (this.updateTyping(function(xx) {
- ... (6 more removed lines; see GitHub link above)
+       }(JJ.gameNameWithVariation, qP, FP)), [DJ, JJ.gameNameWithVariation, qP, FP]), [WJ, OJ] = (0, pP.useState)(!1), [rJ, XJ] = (0, pP.useState)(null), [qJ, eJ] = (0, pP.useState)((() => cP ? cJ(cP, FP) : NJ)), KJ = null !== TJ && void 0 !== TJ ? TJ : qJ, [QJ] = (0, pP.useState) … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: MJ,
+         recentlyPlayedCustomLobbies: UJ
+       } = (0, pP.useMemo)((() => function(PP, JP, RP, AP) {
+         var fP;
+         const sP = PP => {
+             const RP = (0, sJ.u)(PP),
+               AP = JP.find((JP => "custom" === JP.type ? JP.schematicId === RP : JP.gameNameWithVariation === PP));
+             return AP ? [...AP.recentLobbies] : []
+           },
+           SP = (0, IP.getRecentGameNameWithVariationLobbiesKey)(PP),
+           GP = null !== (fP = wP.h.getItem(SP)) && void 0 !== fP ? fP : [],
+           lP = [...sP(PP), ...GP],
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L285-L287` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L795-L800) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L285-L287)

```diff
-         for (const [Zx, Px] of nx) {
-           const xx = (0, vx.f)(Px);
-           0 !== (this.gameButtons & Zx) && 0 === this.vk[xx] && this.press(xx, this.mouseShortcut, gx)
+         const vP = [],
+           yP = !1 === AP ? [] : jP;
+         for (const wP of yP)(0, yJ.O)(wP) || vP.includes(wP) || vP.push(wP);
+         return {
+           recentlyPlayedPublicLobbies: gP,
+           recentlyPlayedCustomLobbies: vP
```

#### 19. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L289-L320` → after: `L802-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L802-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L802-L848) · [Before (L289-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L289-L320)

```diff
-         this.updateActionBits(gx)
-       }
-       releaseAll() {
-         this.pointersDown.clear();
-         const xx = this.source.now();
-         let px = !1;
-         for (let gx = 0; this.heldCount > 0 && gx < this.vk.length; gx++) px = this.release(gx, xx) || px;
-         this.mouseButtons = 0, this.gameButtons = 0, px && this.updateActionBits(xx)
-       }
-       press(xx, px, gx) {
-         const Zx = this.source.isInPlay(),
-           Px = Zx ? this.getKeyTable() : null,
-           Ux = null === Px || px || 1 === Px.bound[xx],
-           bx = null !== Px && 0 !== Px.actionBits[xx];
-         return this.vk[xx] = 1 + (Ux ? 1 : 0) + (Zx ? 2 : 0) + (bx ? 4 : 0), this.heldCount++, this.emit(xx, !0, Ux, Zx, bx, gx), bx
-       }
- ... (16 more removed lines; see GitHub link above)
+       }(JJ.gameNameWithVariation, BP, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies)), [JJ.gameNameWithVariation, BP, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies]), [tJ, bJ] = (0, pP.useState)(!0), [VJ, EJ] = (0, pP.useState)([]), [uJ, PR] = (0 … [truncated]
+         (0, xP.unstable_batchedUpdates)((() => {
+           nJ(PP), eJ((JP => ({
+             ...cJ(PP, FP),
+             isFavourite: JP.isFavourite
+           })))
+         }))
+       }), [FP]);
+       (0, pP.useEffect)((() => {
+         null === IJ.e.get("gameEntrySource") && (0, IJ.m)("gameInformationPageDirect")
+       }), []);
+       const sR = (0, pP.useRef)(null);
+       (0, pP.useEffect)((() => {
+         const PP = PP => {
+             sR.current = PP.target instanceof Element ? PP.target.closest("a, button") : null
+           },
+ ... (31 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L323-L325` → after: `L896-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L896-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L896-L921) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L323-L325)

```diff
-         if (px !== this.actionBits) {
-           this.actionBits = px, this.lastRecordMs = Math.max(this.lastRecordMs, xx);
-           for (const gx of this.actionsListeners) gx(px, xx)
+       }), [DJ, KP, JJ.gameNameWithVariation, fR, dP]), (0, pP.useEffect)((() => {
+         null !== rJ && dJ(FP, rJ.ownGame)
+       }), [rJ, FP]);
+       const zR = !DJ && null === TJ;
+ 
+       function pR(PP) {
+         (0, mJ.f)(), QP((0, HP.d)(JJ.gameNameWithVariation, PP))
+       }(0, pP.useEffect)((() => {
+         zR && (0, uP.navigateToHomePage)()
+       }), [zR]), (0, pP.useEffect)((() => {
+         if (!1 === KJ.canCreateCustomLobbies) return;
+         let PP = !0;
+         return null !== KJ.showWorldsInsteadOfCustomLobbies && !1 === KP && (bJ(!0), WP.e.getFavouriteLobbies(dP).then((PP => {
+           PR(PP)
+         })), WP.e.getOpenCustomLobbies(dP, {
+           gameNameWithVariation: KJ.showWorldsInsteadOfCustomLobbies ? "classic" : JJ.gameNameWithVariation,
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L327-L345` → after: `L923-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L923-L931) · [Before (L327-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L327-L345)

```diff
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(xx, px) {
-           const gx = new Uint8Array(vx.d.length),
-             Zx = new Uint16Array(vx.d.length);
-           gx[0] = 1;
-           for (const Px of qx) gx[(0, vx.f)(Px)] = 1;
-           for (const [Px, Ux] of Object.entries(xx)) {
-             if (px.has(Px)) continue;
-             const xx = hx[Px],
-               bx = void 0 === xx ? 0 : (0, vx.l)(xx);
-             for (const px of Ux) {
-               const xx = (0, vx.f)(px);
-               gx[xx] = 1, 0 !== xx && (Zx[xx] |= bx)
-             }
-           }
- ... (3 more removed lines; see GitHub link above)
+       }), [KP, JJ, JR, KJ.showWorldsInsteadOfCustomLobbies, KJ.canCreateCustomLobbies, dP]);
+       const xR = (0, pP.useCallback)((async PP => {
+           try {
+             if (!uJ) return;
+             uJ.includes(PP) ? (WP.e.unfavouriteLobby(dP, PP), PR(uJ.filter((JP => JP !== PP)))) : (WP.e.favouriteLobby(dP, PP).catch((PP => {
+               console.error("Failed to favourite lobby", PP)
+             })), PR([...uJ, PP]))
+           } catch (JP) {
+             console.error("Failed to like lobby", JP)
```

#### 22. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L347-L359` → after: `L933-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L933-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L933-L1333) · [Before (L347-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L347-L359)

```diff
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(xx) {
-         this.typingTarget = xx, this.setTyping(this.source.isTyping(xx))
-       }
-       setTyping(xx) {
-         xx && !this.typing ? (this.typing = !0, this.releaseAll()) : !xx && this.typing && this.playStateChanged(), this.typing = xx
-       }
-       emit(xx, px, gx, Zx, Px, Ux) {
-         const bx = vx.d[xx];
-         this.lastRecordMs = Math.max(this.lastRecordMs, Ux);
-         for (const Fx of this.keyListeners) Fx(bx, px, gx, Zx, Px, Ux)
-       }
+         }), [dP, uJ]),
+         LR = (null === xJ || void 0 === xJ ? void 0 : xJ.schematicId) === (0, sJ.u)(VP.gameNameWithVariation) ? xJ : null,
+         HR = LR && (0, eP.I)(VP.gameNameWithVariation, (PP => FP(PP)), LR);
+       (0, PJ.f)(LR && (0, eP.B)(VP.gameNameWithVariation, LR));
+       const ZR = UP.featureFlags.canUseCustomLobbies && !0 === KJ.canCreateCustomLobbies,
+         nR = (0, NP.jsx)("div", {
+           className: "GameInformationPageContentAnchor",
+           children: (0, NP.jsx)(CP, {
+             gameNameWithVariation: JJ.gameNameWithVariation
+           })
+         });
+       return (0, NP.jsx)(NP.Fragment, {
+         children: (0, NP.jsxs)("article", {
+           className: yP()("GameInformation", {
+             GameInformationFadeIn: QJ,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (vP = KJ.countdownInformation) || void 0 === vP ? void 0 : vP.type)
+ ... (385 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L363-L391` → after: `L1337-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1337-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1337-L1350) · [Before (L363-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L363-L391)

```diff
-       var px;
-       return null !== (px = xx.composedPath()[0]) && void 0 !== px ? px : xx.target
-     }
- 
-     function Tx(xx, px) {
-       return xx.push(px), () => {
-         const gx = xx.indexOf(px); - 1 !== gx && xx.splice(gx, 1)
-       }
-     }
-     const Cx = "replayInput",
-       Hx = new Set([...lx.C, ...lx.j].filter((xx => "replayViewerOpen" !== xx && "toggleFreeCam" !== xx)));
-     let Bx = null;
- 
-     function ex() {
-       var xx;
-       return (null !== (xx = Px.d.get("customButtons")) && void 0 !== xx ? xx : []).filter(kx.d).map((xx => xx.keycode))
- ... (13 more removed lines; see GitHub link above)
+       let {
+         variation: JP,
+         isSelected: RP,
+         children: AP
+       } = PP;
+       const lP = jJ.e[JP],
+         IP = (0, sP.h)(JP, (0, sP.k)(lP)),
+         gP = (0, fP.f)(IP),
+         jP = (0, SP.d)([(0, sP.g)(JP, (0, sP.b)(lP))]);
+       return (0, NP.jsxs)(uP.LinkPreserveSearch, {
+         to: (0, eP.B)(JP),
+         replace: !0,
+         className: yP()("GameInformationVariation", GP.j, {
+           SelectedGameInformationVariation: RP
```

#### 24. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L393-L395` → after: `L1352-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1352-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1352-L1355) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L393-L395)

```diff
-         ignoredActions: Hx,
-         onBindingsChanged: xx => {
-           bx.m.subscribe("customBindingsChanged", xx), Px.d.subscribe("customButtons", xx), Px.d.subscribeReset(xx), (0, fx.i)(xx)
+         onClick: PP => {
+           if (!(0, JJ.b)(PP)) return;
+           const RP = (0, LP.k)(JP);
+           wP.h.setItem(RP, JP)
```

#### 25. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L397-L402` → after: `L1357-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1357-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1357-L1365) · [Before (L397-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L397-L402)

```diff
-         onPlayStateChanged: xx => {
-           (0, zx.h)(xx), (0, Ux.i)(xx), (0, Fx.G)(xx), bx.m.subscribe("appManagerUpdated|gameState", xx)
-         },
-         isOnGame: xx => xx instanceof Element && (0, sx.s)(xx) && !(0, ax.l)(xx),
-         now: cx.b
-       }), Bx.listen(window, document)), Bx
+         onMouseEnter: jP.start,
+         onMouseLeave: jP.cancel,
+         onFocus: jP.start,
+         onBlur: jP.cancel,
+         style: (0, GP.f)(gP),
+         children: [(0, NP.jsx)(GP.e, {
+           image: gP
+         }), AP]
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L405` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1368) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L405)

```diff
-   40056: (xx, px, gx) => {
+   8567: (PP, JP, RP) => {
```

#### 27. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L407-L412` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1370) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L407-L412)

```diff
-       d: () => bx,
-       g: () => lx,
-       i: () => Px,
-       l: () => Fx,
-       p: () => zx,
-       s: () => ax
+       d: () => LP
```

#### 28. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L414-L417` → after: `L1372-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1372-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1372-L1383) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L414-L417)

```diff
-     var Zx = gx(40058);
-     const Px = "data-camera-fade",
-       Ux = "data-catches-game-presses",
-       bx = "data-camera-fade-layer";
+     var AP = RP(71),
+       fP = RP(1784),
+       sP = RP(1843),
+       SP = RP(2753),
+       GP = RP(1357),
+       lP = RP(1797),
+       wP = RP(1673),
+       IP = RP(1706),
+       gP = RP(1337),
+       jP = RP.n(gP),
+       vP = RP(8562),
+       yP = RP(1536);
```

#### 29. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L420` → after: `L1386-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1386-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1386-L1427) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L420)

```diff
-       return xx instanceof Element && xx.hasAttribute(Ux)
+       let {
+         info: JP,
+         className: RP
+       } = PP;
+       const {
+         statusText: AP,
+         rowText: fP
+       } = (0, vP.d)();
+       return (0, yP.jsxs)("div", {
+         className: jP()("GameApprovalInfoDetails", RP),
+         children: [(0, yP.jsxs)("div", {
+           className: jP()("GameApprovalInfoSummary", JP.overallPassed ? "Passed" : "Failed"),
+           children: [(0, yP.jsx)(IP.b, {
+             name: JP.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, yP.jsx)("span", {
+             children: AP(JP.status)
+ ... (26 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L422` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1429-L1430) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L422)

```diff
-     let fx = null;
+     var pP = RP(1442),
+       xP = RP(1658);
```

#### 31. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L425-L433` → after: `L1433-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1433-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1433-L1440) · [Before (L425-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L425-L433)

```diff
-       fx = xx
-     }
- 
-     function kx() {
-       const xx = document.createElement("div"),
-         {
-           style: px
-         } = xx;
-       return px.position = "absolute", px.left = "0", px.right = "0", px.pointerEvents = "none", xx
+       xP.NotificationProvider.showCustomPopup({
+         body: () => (0, yP.jsx)(HP, {
+           ...PP
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L437-L438` → after: `L1444-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1444-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1444-L1533) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L437-L438)

```diff
-       const px = kx();
-       return px.style[xx] = "0", px.style.height = 100 * Zx.c + "%", px.style.background = "#000000", px.style.pointerEvents = "auto", ax(px), px
+       let {
+         schematicId: JP,
+         canOverride: RP,
+         onApprovalChanged: gP
+       } = PP;
+       const {
+         t: jP
+       } = (0, pP.A)(), {
+         userContext: vP
+       } = (0, GP.e)(), xP = (0, SP.d)(), [LP, HP] = (0, AP.useState)(null), [ZP, nP] = (0, AP.useState)(null), [DP, TP] = (0, AP.useState)(!1), hP = (0, AP.useCallback)((() => {
+         nP(null), sP.e.getGameApprovalInfo(vP, JP).then((PP => {
+           xP.current && HP(PP)
+         })).catch((PP => {
+           console.error("Failed to get game approval info", PP), xP.current && nP(jP("studio:approvalLoadFailed"))
+         }))
+       }), [vP, JP, xP, jP]);
+ ... (74 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L441-L448` → after: `L1552-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1552-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1552-L1610) · [Before (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L441-L448)

```diff
-     function ax(xx) {
-       xx.setAttribute(Ux, "");
-       const px = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       xx.addEventListener("mousedown", Nx), xx.addEventListener("contextmenu", wx);
-       for (const gx of px) xx.addEventListener(gx, wx);
-       return () => {
-         xx.removeAttribute(Ux), xx.removeEventListener("mousedown", Nx), xx.removeEventListener("contextmenu", wx);
-         for (const gx of px) xx.removeEventListener(gx, wx)
+     function SP() {
+       const {
+         t: PP,
+         selectedLanguage: JP
+       } = (0, fP.A)();
+       return {
+         statusText: JP => PP(sP[JP]),
+         rowText: RP => {
+           const sP = (PP, RP) => (0, AP.kb)((0, fP.o)(JP.code, PP), 0, RP),
+             SP = (JP, RP) => null === RP ? JP : PP("studio:approvalWithMinDays", {
+               value: JP,
+               days: RP
+             });
+           switch (RP.kind) {
+             case "ownerAccountAge": {
+               const JP = RP.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+ ... (43 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L453-L519` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1615) · [Before (L453-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L453-L519)

```diff
-       xx.preventDefault(), xx.stopPropagation()
-     }
- 
-     function Nx(xx) {
-       wx(xx);
-       const px = document.activeElement;
-       px instanceof HTMLElement && px !== document.body && px.blur()
-     }
-     class lx {
-       constructor(xx) {
-         this.getContainer = xx, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(xx, px) {
-         var gx;
-         if (!this.elements && px <= 0) return;
-         const {
- ... (51 more removed lines; see GitHub link above)
+       return null === PP.manualOverride && PP.rows.some((PP => "reportHold" === PP.kind && !PP.passed))
```

#### 35. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L522` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1618) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L522)

```diff
-   40058: (xx, px, gx) => {
+   37194: (PP, JP, RP) => {
```

#### 36. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L524-L526` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1620) · [Before (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L524-L526)

```diff
-       c: () => Zx,
-       g: () => Px,
-       h: () => Ux
+       b: () => sP
```

#### 37. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L528-L529` → after: `L1622-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1622-L1623) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L528-L529)

```diff
-     const Zx = .12,
-       Px = 1 - 2 * Zx;
+     var AP = RP(71),
+       fP = RP(5610);
```

#### 38. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L531-L532` → after: `L1625-L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1625-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1625-L1634) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L531-L532)

```diff
-     function Ux(xx) {
-       return Math.abs(xx) > Px
+     function sP() {
+       const [PP, JP] = (0, AP.useState)(!1);
+       return (0, AP.useLayoutEffect)((() => {
+         let PP = !0;
+         return (0, fP.g)().then((() => {
+           PP && JP(!0)
+         })), () => {
+           PP = !1
+         }
+       }), []), PP
```

#### 39. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L535` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1637) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L535)

```diff
-   43407: (xx, px, gx) => {
+   11308: (PP, JP, RP) => {
```

#### 40. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L539` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1640) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L539)

```diff
-       i: () => fx
+       g: () => xP
```

#### 41. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L541-L542` → after: `L1642-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1642-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1642-L1654) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L541-L542)

```diff
-     const Zx = new Map,
-       Px = [];
+     var AP = RP(756),
+       fP = RP(898),
+       sP = RP(779),
+       SP = RP(1316),
+       GP = RP(433),
+       lP = RP(2404),
+       wP = RP(3812),
+       IP = RP(1843),
+       gP = RP(1658),
+       jP = RP(1364),
+       vP = RP(11304),
+       yP = RP(1857),
+       zP = RP(1890);
```

#### 42. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L544-L545` → after: `L1656-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1656-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1656-L1687) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L544-L545)

```diff
-     function Ux() {
-       for (const xx of Px) xx()
+     function pP(PP, JP) {
+       const RP = !0 === JP.debugResult.gameRefused,
+         sP = RP || JP.code === AP.p.REQUEST_TO_MATCHMAKING ? (0, vP.l)(JP.message) : null;
+       if (null !== sP) return nP(PP, PP((0, vP.q)(sP)), PP(vP.n[sP])), !0;
+       if (RP) return async function(PP) {
+         const {
+           gameNameWithVariation: JP,
+           lobbyName: RP,
+           shownLobbyName: AP
+         } = lP.gameBridge.latest("connectedGame"), fP = "classic" === JP && (0, GP.K)(RP) ? AP : await (0, wP.e)(PP, JP, RP);
+         return "" !== fP ? PP("general:cantJoinGame", {
+           game: fP
+         }) : PP("general:cantJoinThisGame")
+       }(PP).then((RP => {
+         nP(PP, RP, JP.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L548-L553` → after: `L1690-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1690-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1690-L1693) · [Before (L548-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L548-L553)

```diff
-     function bx(xx) {
-       var px;
-       return Zx.set(xx, (null !== (px = Zx.get(xx)) && void 0 !== px ? px : 0) + 1), Ux(), () => {
-         const px = Zx.get(xx) - 1;
-         0 === px ? Zx.delete(xx) : Zx.set(xx, px), Ux()
-       }
+     function xP(PP, JP) {
+       !0 !== (null === JP || void 0 === JP ? void 0 : JP.takenDown) ? nP(PP, PP("general:cantJoinThisGame"), fP.b.customGameTakenDown.text) : HP(PP, "lock", PP("studio:gameTakenDownTitle", {
+         game: JP.name
+       }), PP("studio:viewInStudio"), JP.schematicId)
```

#### 44. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L557` → after: `L1697-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1697-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1697-L1712) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L557)

```diff
-       return [...Zx.keys()]
+       return (0, sP.u)(lP.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function HP(PP, JP, RP, AP, fP) {
+       !0 === await gP.NotificationProvider.showPromptPopup({
+         icon: JP,
+         title: RP,
+         confirmText: AP,
+         cancelText: PP("general:cancel")
+       }).getResult() && (0, yP.navigatePreserveSearch)((0, zP.v)((0, SP.c)(fP), "manage"))
+     }
+     async function ZP(PP) {
+       try {
+         return await IP.e.getGame(await jP.userContextManager.getCurrentUserContext(), PP, !0)
+       } catch (JP) {
+         return (0, IP.f)(JP) || console.error(`Failed to get game ${PP}`, JP), null
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L560-L561` → after: `L1715-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1715-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1715-L1722) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L560-L561)

```diff
-     function fx(xx) {
-       Px.push(xx)
+     function nP(PP, JP, RP) {
+       gP.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: JP,
+         subtitle: RP,
+         confirmText: PP("general:ok"),
+         cancelText: ""
+       })
```

#### 46. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L564` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1725) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L564)

```diff
-   43670: (xx, px, gx) => {
+   11304: (PP, JP, RP) => {
```

#### 47. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L566-L568` → after: `L1727-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1727-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1727-L1729) · [Before (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L566-L568)

```diff
-       d: () => ax,
-       f: () => Fx,
-       j: () => sx,
+       b: () => sP,
+       e: () => lP,
+       g: () => SP,
```

#### 48. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L570` → after: `L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1731) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L570)

```diff
-       m: () => bx,
+       l: () => gP,
```

#### 49. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L572` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1733) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L572)

```diff
-       r: () => fx
+       q: () => jP
```

#### 50. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L574-L576` → after: `L1735-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1735-L1736) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L574-L576)

```diff
-     let Zx = null,
-       Px = null,
-       Ux = null;
+     var AP = RP(898),
+       fP = RP(6269);
```

#### 51. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L579-L583` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1739) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L579-L583)

```diff
-       Zx = xx
-     }
- 
-     function Fx() {
-       return Zx
+       return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
```

#### 52. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L587-L591` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1743) · [Before (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L587-L591)

```diff
-       Px = xx
-     }
- 
-     function zx() {
-       return Px
+       return "object" === typeof PP && null !== PP ? PP.code : void 0
```

#### 53. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L595` → after: `L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1748) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L595)

```diff
-       Ux = xx
+       return "refused" === (null === PP || void 0 === PP ? void 0 : PP.at) && GP.has(PP.code)
```

#### 54. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L599` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1753) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L599)

```diff
-       return Ux
+       return wP++, 1 === wP ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 55. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L602-L604` → after: `L1756-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1756-L1758) · [Before (L602-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L602-L604)

```diff
-     function ax() {
-       var xx, px;
-       return !0 === (null === (xx = Px) || void 0 === xx || null === (px = xx.currentViewer) || void 0 === px ? void 0 : px.inPlayback)
+     function gP(PP) {
+       var JP;
+       return null !== (JP = Object.keys(fP.d).find((JP => fP.d[JP] === PP))) && void 0 !== JP ? JP : null
```

#### 56. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L622` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1762) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L622)

```diff
-       return void 0 === xx ? -1 : Px.indexOf(xx)
+       return "notWhitelisted" === PP ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
```

#### 57. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L624-L626` → after: `L1764-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1764-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1764-L1768) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L624-L626)

```diff
- 
-     function fx(xx, px) {
-       return Fx(px) > Fx(xx) ? px : xx
+     const vP = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 58. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L629` → after: `L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1771) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L629)

```diff
-   8598: (xx, px, gx) => {
+   39891: (PP, JP, RP) => {
```

#### 59. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L631-L634` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1773-L1774) · [Before (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L631-L634)

```diff
-       d: () => Zx,
-       f: () => Ux,
-       j: () => Fx,
-       l: () => zx
+       b: () => fP,
+       d: () => AP
```

#### 60. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L636-L658` → after: `L1776-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/149.js#L1776-L1777) · [Before (L636-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/149.js#L636-L658)

```diff
-     const Zx = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((xx => `Key${xx}`)), ...Array.from({
-         length: 10
-       }, ((xx, px) => `Digit${px}`)), ...Array.from({
-         length: 12
-       }, ((xx, px) => `F${px+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((xx, px) => `Numpad${px}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       Px = new Map(Zx.map(((xx, px) => [xx, px])));
- 
-     function Ux(xx) {
-       var px;
-       return null !== (px = Px.get(xx)) && void 0 !== px ? px : 0
-     }
-     const bx = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- 
-     function Fx(xx) {
- ... (7 more removed lines; see GitHub link above)
+     const AP = "skyblockSkills",
+       fP = "skills_test_gym"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150, 151];
+ export const ids = [150];
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L4)

```diff
-   8622: (xx, px, gx) => {
+   40332: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L6)

```diff
-       d: () => Px
+       e: () => lP,
+       f: () => GP,
+       g: () => SP
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8` → after: `L10-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L10-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L10-L19) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L8)

```diff
-     var Zx = gx(1526);
+     var AP = RP(2160);
+     let fP = !1;
+     const sP = [];
+ 
+     function SP(PP) {
+       if (PP !== fP) {
+         fP = PP;
+         for (const PP of sP) PP()
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L11-L24` → after: `L22-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L22-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L22-L27) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L11-L24)

```diff
-       let {
-         href: px,
-         children: gx
-       } = xx;
-       return (0, Zx.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: px,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [gx, " ", (0, Zx.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+       sP.push(PP)
+     }
+ 
+     function lP() {
+       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return fP || (0, AP.isTextEntry)(PP)
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L27` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L30-L40) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L27)

```diff
-   8613: (xx, px, gx) => {
+   11085: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP,
+       f: () => sP
+     });
+     var AP = RP(2383);
+     const fP = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       sP = PP => "string" === typeof PP.icon && "" !== PP.icon && "string" === typeof PP.keycode && fP.test(PP.keycode),
+       SP = PP => "Space" === PP ? "_" : AP.d[PP]
+   },
+   40203: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L35-L36` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L44) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L35-L36)

```diff
-       l: () => fx,
-       n: () => Fx
+       k: () => GP
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L45` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L46-L47) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L38-L45)

```diff
-     var Zx = gx(1429),
-       Px = gx(8622),
-       Ux = gx(1526);
-     const bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Fx = "https://openai.com/policies/terms-of-use/",
-       fx = "https://openai.com/policies/privacy-policy/",
-       zx = "https://openai.com/enterprise-privacy/",
-       kx = "https://legal.mistral.ai/terms/privacy-policy";
+     let AP = !1;
+     const fP = [];
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L48-L59` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L50) · [Before (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L48-L59)

```diff
-       const {
-         t: xx
-       } = (0, Zx.D)();
-       return (0, Ux.jsxs)(Ux.Fragment, {
-         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, Ux.jsx)(Px.d, {
-           href: zx,
-           children: xx("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Ux.jsx)(Px.d, {
-           href: kx,
-           children: xx("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       return AP
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L62-L71` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L53-L57) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L62-L71)

```diff
-     function ax() {
-       const {
-         t: xx
-       } = (0, Zx.D)();
-       return (0, Ux.jsxs)(Ux.Fragment, {
-         children: [xx("superBotXd:deepSeekNotice"), " ", (0, Ux.jsx)(Px.d, {
-           href: bx,
-           children: xx("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function SP(PP) {
+       if (AP === PP) return !1;
+       AP = PP;
+       for (const JP of fP) JP();
+       return !0
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L74-L86` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L60-L61) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L74-L86)

```diff
-     function wx() {
-       const {
-         t: xx
-       } = (0, Zx.D)();
-       return (0, Ux.jsxs)(Ux.Fragment, {
-         children: [xx("aiHelperChatGpt:notice"), " ", (0, Ux.jsx)(Px.d, {
-           href: Fx,
-           children: xx("aiHelperChatGpt:terms")
-         }), " ", (0, Ux.jsx)(Px.d, {
-           href: fx,
-           children: xx("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function GP(PP) {
+       fP.push(PP)
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L89-L91` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/150.js#L64-L66) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/150.js#L89-L91)

```diff
-   8610: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => yx
+   44052: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
```
