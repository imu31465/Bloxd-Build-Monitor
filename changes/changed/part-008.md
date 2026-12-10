# Changed — Bundle Modifications Report (Part 008 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `8 / 76` (**334** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L656-L659` → after: `L2361-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2361-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2361-L2364) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L656-L659)

```diff
-       for (var pt = [], ht = 1; ht < arguments.length; ht++) pt[ht - 1] = arguments[ht];
-       return pt.reduce((function(pt, ht) {
-         return pt + Ot(tt["border-" + ht + "-width"])
-       }), 0)
+       const Wr = new Map(rr.map((rr => [Rr(rr).join("."), rr])));
+       if (0 === Wr.size) return [];
+       const or = Xr([...Wr.values()]);
+       return 0 === or[0].length ? [] : or
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L663-L686` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2368) · [Before (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L663-L686)

```diff
-       var pt = tt.clientWidth,
-         ht = tt.clientHeight;
-       if (!pt && !ht) return Tt;
-       var Lt = mt(tt).getComputedStyle(tt),
-         Rt = function(tt) {
-           for (var pt = {}, ht = 0, Lt = ["top", "right", "bottom", "left"]; ht < Lt.length; ht++) {
-             var Rt = Lt[ht],
-               At = tt["padding-" + Rt];
-             pt[Rt] = Ot(At)
-           }
-           return pt
-         }(Lt),
-         At = Rt.left + Rt.right,
-         bt = Rt.top + Rt.bottom,
-         Ut = Ot(Lt.width),
-         Gt = Ot(Lt.height);
- ... (8 more removed lines; see GitHub link above)
+       return xr.map((Wr => Wr(rr)))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L688-L692` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2370) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L688-L692)

```diff
-     var Kt = "undefined" !== typeof SVGGraphicsElement ? function(tt) {
-       return tt instanceof mt(tt).SVGGraphicsElement
-     } : function(tt) {
-       return tt instanceof mt(tt).SVGElement && "function" === typeof tt.getBBox
-     };
+     const gr = xr.map((rr => new Set(mr.f.map(rr)).size));
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L695-L698` → after: `L2373-L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2373-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2373-L2383) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L695-L698)

```diff
-       return Rt ? Kt(tt) ? function(tt) {
-         var pt = tt.getBBox();
-         return qt(0, 0, pt.width, pt.height)
-       }(tt) : ft(tt) : Tt
+       const Wr = xr.map((Wr => new Set(rr.map(Wr)))),
+         or = Wr.reduce(((rr, Wr) => rr * Wr.size), 1),
+         mr = Wr.every(((rr, Wr) => 1 === rr.size || rr.size === gr[Wr]));
+       if (or === rr.length && mr) return [xr.filter(((rr, or) => 1 === Wr[or].size)).map((Wr => Wr(rr[0])))];
+       let Vr = null;
+       for (let Zr = 0; Zr < xr.length; Zr++) {
+         if (1 === Wr[Zr].size) continue;
+         const or = nr(rr, xr[Zr]).flatMap(Xr);
+         (null === Vr || or.length < Vr.length) && (Vr = or)
+       }
+       return Vr
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L701` → after: `L2386-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2386-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2386-L2406) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L701)

```diff
-     function qt(tt, pt, ht, Lt) {
+     function nr(rr, Wr) {
+       const or = new Map;
+       for (const xr of rr) {
+         var mr;
+         const rr = Wr(xr);
+         or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
+       }
+       return [...or.values()]
+     }
+   },
+   7232: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       return Zr(rr, Wr)
+     }
+ 
+     function xr(rr, Wr) {
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L703-L706` → after: `L2408-L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2408-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2408-L2415) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L703-L706)

```diff
-         x: tt,
-         y: pt,
-         width: ht,
-         height: Lt
+         textureOverrides: null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {},
+         modelOverrides: null !== (or = rr.modelOverrides) && void 0 !== or ? or : {},
+         skyBoxes: null !== (mr = rr.skyBoxes) && void 0 !== mr ? mr : {},
+         customCss: null !== (xr = rr.customCss) && void 0 !== xr ? xr : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (Vr = rr.animations) && void 0 !== Vr ? Vr : {}
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L709-L796` → after: `L2418-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2418-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2418-L2443) · [Before (L709-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L709-L796)

```diff
-     var ot = function() {
-         function tt(tt) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = qt(0, 0, 0, 0), this.target = tt
-         }
-         return tt.prototype.isActive = function() {
-           var tt = it(this.target);
-           return this.contentRect_ = tt, tt.width !== this.broadcastWidth || tt.height !== this.broadcastHeight
-         }, tt.prototype.broadcastRect = function() {
-           var tt = this.contentRect_;
-           return this.broadcastWidth = tt.width, this.broadcastHeight = tt.height, tt
-         }, tt
-       }(),
-       It = function(tt, pt) {
-         var ht = function(tt) {
-           var pt = tt.x,
-             ht = tt.y,
- ... (72 more removed lines; see GitHub link above)
+ 
+     function Zr(rr, Wr) {
+       if (rr === Wr) return !0;
+       if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
+       const or = rr,
+         mr = Wr,
+         xr = Object.keys(or);
+       return xr.length === Object.keys(mr).length && xr.every((rr => Object.prototype.hasOwnProperty.call(mr, rr) && Zr(or[rr], mr[rr])))
+     }
+     or.d(Wr, {
+       b: () => xr,
+       c: () => mr
+     })
+   },
+   7224: (rr, Wr, or) => {
+     or.d(Wr, {
+ ... (10 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L798-L800` → after: `L2445-L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2445-L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/136.js#L2445-L2451) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/136.js#L798-L800)

```diff
-     }));
-     const Dt = "undefined" !== typeof At.ResizeObserver ? At.ResizeObserver : Bt
-   }
+     }
+ 
+     function dr(rr) {
+       return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
+     }
+   },
+   7133: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 142];
+ export const ids = [137, 260];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L57` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L57)

```diff
-   7302: (tt, pt, ht) => {
-     var Lt = ht(7307);
- 
-     function Rt() {}
- 
-     function At() {}
-     At.resetWarningCache = Rt, tt.exports = function() {
-       function tt(tt, pt, ht, Rt, At, bt) {
-         if (bt !== Lt) {
-           var Ut = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Ut.name = "Invariant Violation", Ut
-         }
-       }
- 
-       function pt() {
-         return tt
- ... (38 more removed lines; see GitHub link above)
+   37205: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       EverythingMenu: () => GE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L59-L64` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L17) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L59-L64)

```diff
-     var Lt = ht(64),
-       Rt = ht(1762),
-       At = ht(1418),
-       bt = ht(97),
-       Ut = ht(5502),
-       Gt = ht(1504);
+     var mr = or(68),
+       xr = or(79),
+       Vr = or(1247),
+       Zr = or.n(Vr),
+       dr = or(1644),
+       Rr = or(1329),
+       gr = or(2517),
+       Xr = or(1733),
+       nr = or(1259),
+       Sr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L66-L67` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L19-L20) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L66-L67)

```diff
-     function et() {
-       return !(0, bt.isMobile)()
+     function Er(rr) {
+       return !!rr.iconElement || !!rr.faIcon
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L72-L74` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L25-L30) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L72-L74)

```diff
-         disabled: pt,
-         openFolderPicker: ht,
-         onFiles: bt
+         items: Wr,
+         link: or,
+         onClick: mr,
+         selectedItemId: xr,
+         className: Vr,
+         padStartsOnTab: Br = !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L78` → after: `L34-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L34-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L34-L45) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L78)

```diff
-       } = (0, At.A)(), mt = (0, Lt.useRef)(null);
+       } = (0, Rr.v)(), Ur = (0, nr.h)(), zr = [];
+       for (const Zr of Wr) {
+         var Dr;
+         const rr = zr[zr.length - 1];
+         var pr;
+         if (rr && rr.title === (null !== (Dr = Zr.section) && void 0 !== Dr ? Dr : null)) rr.items.push(Zr);
+         else zr.push({
+           title: null !== (pr = Zr.section) && void 0 !== pr ? pr : null,
+           items: [Zr]
+         })
+       }
+       const Kr = Ur && Wr.every(Er);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L80-L100` → after: `L47-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L47-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L47-L100) · [Before (L80-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L80-L100)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Gt.jsx)("input", {
-           ref: mt,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(tt) {
-             const pt = Array.from(tt.target.files);
-             tt.target.value = "", bt(pt)
-           }
-         }), et() && (0, Gt.jsx)(Rt.e, {
-           disabled: pt,
-           onClick: ht,
-           children: kt("general:chooseFolder")
-         }), (0, Gt.jsx)(Rt.e, {
- ... (5 more removed lines; see GitHub link above)
+         className: Zr()("MenuSideBarBody", Vr),
+         "data-pad-tabs": "2",
+         children: [zr.map(((rr, Wr) => {
+           var or;
+           return (0, Sr.jsxs)("div", {
+             className: "MenuSideBarSection",
+             children: [rr.title && (0, Sr.jsx)("div", {
+               className: "MenuSideBarSectionTitle",
+               children: Nr(rr.title)
+             }), rr.items.map((rr => {
+               var Wr;
+               const or = Er(rr);
+               return (0, Sr.jsxs)("div", {
+                 "data-pad-tab": !0,
+                 "data-pad-selected": xr === rr.id ? "true" : void 0,
+                 "data-pad-default-focus": Br && xr === rr.id || void 0,
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L104-L120` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L104) · [Before (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L104-L120)

```diff
-   },
-   8979: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Ut,
-       e: () => Gt
-     });
-     var Lt = ht(1679),
-       Rt = ht(7360),
-       At = ht(1504);
-     const bt = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
- ... (1 more removed lines; see GitHub link above)
+     var Nr = or(6318);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L124-L126` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L108-L110) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L124-L126)

```diff
-         diagnostics: pt,
-         more: ht = 0,
-         t: Lt
+         columnRef: Wr,
+         shown: or = !0,
+         ...xr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L128-L150` → after: `L112-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L112-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L112-L141) · [Before (L128-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L128-L150)

```diff
-       return (0, At.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [pt.map(((tt, pt) => {
-           const ht = (0, Rt.g)(tt),
-             Ut = function(tt, pt) {
-               const ht = (0, Rt.e)(null !== tt && void 0 !== tt ? tt : []);
-               if (0 === ht.length) return null;
-               return ht.map((tt => tt.map((tt => pt(bt[tt]))).join(", "))).join("; ")
-             }(tt.variants, Lt);
-           return (0, At.jsxs)("li", {
-             children: [ht && (0, At.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: ht
-             }), tt.message, Ut && (0, At.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: Lt("shaderPack:onlyIn", {
- ... (7 more removed lines; see GitHub link above)
+       const Vr = (0, mr.useRef)(null),
+         {
+           before: Rr,
+           after: gr
+         } = (0, Nr.g)(Vr, "y");
+       return (0, mr.useLayoutEffect)((() => {
+         const rr = Vr.current,
+           Wr = rr.querySelector(".ActiveMenuSideBarBodyTab");
+         if (!Wr || 0 === rr.clientHeight) return;
+         const or = parseFloat(getComputedStyle(rr).scrollPaddingTop) || 0,
+           mr = rr.getBoundingClientRect(),
+           xr = Wr.getBoundingClientRect();
+         xr.top < mr.top + or ? rr.scrollTop -= mr.top + or - xr.top : xr.bottom > mr.bottom - or && (rr.scrollTop += xr.bottom - (mr.bottom - or))
+       }), [xr.selectedItemId, or]), (0, Sr.jsxs)("div", {
+         ref: Wr,
+         className: "MenuSideBar MenuSidebarScrollColumn",
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L158-L161` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L163) · [Before (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L158-L161)

```diff
-         className: pt,
-         label: ht,
-         diagnostics: Rt,
-         t: bt
+         setApplySettingsCallback: Wr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L163-L171` → after: `L165-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L165-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L165-L291) · [Before (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L163-L171)

```diff
-       return 0 === Rt.length ? null : (0, At.jsxs)(At.Fragment, {
-         children: [(0, At.jsxs)("div", {
-           className: pt,
-           children: [(0, At.jsx)(Lt.e, {
-             name: "triangle-exclamation"
-           }), " ", bt(ht)]
-         }), (0, At.jsx)(Ut, {
-           diagnostics: Rt,
-           t: bt
+       const {
+         clientEscMenuOptions: or
+       } = (0, wr.s)(["clientEscMenuOptions"]), [xr, Vr] = (0, mr.useState)(!1), [Zr, dr] = (0, mr.useState)(!1), [Rr, gr] = (0, mr.useState)(6400), [nr, Er] = (0, mr.useState)(3600), [Br, Nr] = (0, mr.useState)(!1), [Ur, zr] = (0, mr.useState)(!1);
+ 
+       function Dr(rr) {
+         const Wr = "screenshot" === rr ? dr : Vr;
+         Wr(!0);
+         const or = Br ? "normals" : Ur ? "depth" : null;
+         Or.devTools.downloadScene(rr, {
+           width: Rr,
+           height: nr,
+           colouring: or
+         }).catch((rr => {
+           console.error("Couldn't download the scene", rr)
+         })).finally((() => {
+           Wr(!1)
+ ... (111 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L175-L192` → after: `L295-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L295-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L295-L318) · [Before (L175-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L175-L192)

```diff
-   },
-   8982: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => ft,
-       e: () => Kt
-     });
-     var Lt = ht(64),
-       Rt = ht(1330),
-       At = ht.n(Rt),
-       bt = ht(7298),
-       Ut = ht(1771),
-       Gt = ht(1679),
-       et = ht(1418),
-       kt = ht(8985),
-       mt = ht(5549),
-       Tt = ht(7360),
- ... (2 more removed lines; see GitHub link above)
+     var hr = or(5170),
+       cr = or(773),
+       br = or(1270),
+       Gr = or(6460),
+       tr = or(37225),
+       er = or(4449),
+       Ir = or(4471),
+       vr = or(1806),
+       Mr = or(1398),
+       Jr = or(721),
+       qr = or(2475),
+       Hr = or(2592),
+       ur = or(1793),
+       Tr = or(423),
+       Yr = or(675),
+       sr = or(3855),
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L196-L198` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L322) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L196-L198)

```diff
-         busy: pt,
-         disabled: ht,
-         onFiles: Lt
+         preview: Wr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L202-L239` → after: `L326-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L326-L342) · [Before (L202-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L202-L239)

```diff
-       } = (0, et.A)(), {
-         getRootProps: kt,
-         getInputProps: mt,
-         isDragActive: Tt,
-         open: ft
-       } = (0, bt.d)({
-         onDrop: Lt,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: ht
-       });
-       return (0, rt.jsxs)("div", {
-         ...kt({
-           className: At()("ShaderPackDropZone", {
-             ActiveDrag: Tt,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, Rr.v)(), mr = (0, mW.l)(Wr, "store:retiredRankRefundText"), xr = Wr.premiumCurrency.toLocaleString();
+       return (0, Sr.jsx)(Sr.Fragment, {
+         children: or("store:retiredRankRefundText", {
+           time: mr,
+           amount: xr,
+           superFriendLimit: (0, Pr.b)([Yr.v.rank]),
+           friendLimit: (0, Pr.b)([])
+         })
+       })
+     }
+ 
+     function VW(rr, Wr) {
+       WW.NotificationProvider.showAlertPopup({
+         title: rr,
+         textOpts: Wr,
+         confirmText: "general:ok",
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L246-L247` → after: `L357-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L357-L359) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L246-L247)

```diff
-       } = (0, et.A)(), [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(!1);
-       return {
+       } = (0, Rr.v)(), [xr, Vr] = (0, mr.useState)(!1);
+       return (0, Sr.jsx)(Xr.g, {
+         className: Wr,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L249-L253` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L361-L366) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L249-L253)

```diff
-         error: At,
-         setError: bt,
-         onFiles: async function(ht) {
-           if (!Ut.current) {
-             Ut.current = !0, Rt(!0), bt(null);
+         analyticsClick: {
+           id: "store.retired_rank_refund"
+         },
+         onClick: () => {
+           Vr(!0), async function() {
+             let rr;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L255` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L368) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L255)

```diff
-               await tt(await (0, kt.e)(ht))
+               rr = await (0, rW.g)()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L257-L259` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L370) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L257-L259)

```diff
-               Lt instanceof mt.c ? bt((0, Tt.i)(pt, Lt.translationKey, Lt.params)) : (console.error("Failed to load the shader pack", Lt), bt(pt("shaderPack:unexpectedError")))
-             } finally {
-               Ut.current = !1, Rt(!1)
+               return void ZW("loading the preview", Wr, "store:rankCheckFailed")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L261` → after: `L372-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L372-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L372-L409) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L261)

```diff
-           }
+             if (!0 === await WW.NotificationProvider.showPromptPopup({
+                 title: "store:retiredRankRefundTitle",
+                 subtitle: (0, Sr.jsx)(xW, {
+                   preview: rr
+                 }),
+                 confirmText: "store:retiredRankRefundConfirm",
+                 cancelText: "general:cancel",
+                 unlockPointerKey: "retiredRankRefundConfirm"
+               }).getResult()) try {
+               const rr = await (0, rW.k)();
+               (await br.userContextManager.getCurrentUserContext()).setRanks(rr.ranks), oW.premiumCurrencyWalletStore.refresh(), VW("store:retiredRankRefunded", {
+                 title: {
+                   amount: rr.premiumCurrency.toLocaleString()
+                 }
+               })
+             } catch (Wr) {
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L263` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L411) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L263)

```diff
-       }
+       }), [rr, Wr]), Wr && or
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L265-L273` → after: `L413-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L413-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L413-L426) · [Before (L265-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L265-L273)

```diff
-   },
-   7360: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Ut,
-       g: () => bt,
-       i: () => At
-     });
-     var Lt = ht(5203);
-     const Rt = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];
+     var nW = or(6083),
+       SW = or(6091);
+     var EW = or(5964),
+       BW = or(4458),
+       NW = or(2406),
+       UW = or(4384),
+       zW = or(2414),
+       DW = or(1079),
+       pW = or(4369);
+     const KW = {
+       appStore: "App Store",
+       googlePlay: "Google Play",
+       discord: "Discord"
+     };
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L276-L279` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L429) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L276-L279)

```diff
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Lt = {};
-       for (const Rt in ht) Lt[Rt] = `\0${Rt}\0`;
-       return tt(pt, Lt).replace(/\0(\w+)\0/g, ((tt, pt) => ht[pt]))
+       return null !== Wr && void 0 !== Wr ? Wr : UW.n[rr]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L282-L283` → after: `L432-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L432-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L432-L464) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L282-L283)

```diff
-     function bt(tt) {
-       return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
+     function lW(rr, Wr) {
+       let {
+         store: or,
+         managementUrl: mr
+       } = rr;
+       if (!(0, UW.i)(or)) return null;
+       return {
+         store: or,
+         url: or === Wr || !(0, zW.b)(Wr) ? LW(or, mr) : null
+       }
+     }
+     async function QW() {
+       try {
+         return function(rr) {
+           const Wr = new Map;
+           for (const {
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L286-L290` → after: `L474-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L474-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L474-L483) · [Before (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L286-L290)

```diff
-     function Ut(tt) {
-       const pt = new Map(tt.map((tt => [Gt(tt).join("."), tt])));
-       if (0 === pt.size) return [];
-       const ht = kt([...pt.values()]);
-       return 0 === ht[0].length ? [] : ht
+     function kW(rr, Wr, or) {
+       const mr = Yr.s[(0, Yr.n)(Yr.s, Wr)],
+         xr = void 0 === mr ? void 0 : (0, aW.d)(rr.entitlements, mr.entitlementId);
+       return void 0 === xr || null === xr.expiresAt || (0, UW.g)(xr) <= or ? null : xr.willRenew && null === xr.billingIssueDetectedAt ? {
+         renews: !0,
+         at: Math.max(xr.expiresAt, or)
+       } : {
+         renews: !1,
+         at: (0, UW.g)(xr)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L293-L294` → after: `L492-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L492-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L492-L506) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L293-L294)

```diff
-     function Gt(tt) {
-       return Rt.map((pt => pt(tt)))
+     function bW() {
+       (0, CW.h)({
+         titleKey: "payments:logInToManageSubscription"
+       })
+     }
+     async function GW() {
+       try {
+         var rr;
+         const {
+           offering: Wr
+         } = await (0, pW.getBillingClient)().getOfferings((0, sr.q)(Yr.f.id).placementId);
+         return null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.packages.find(hW.isPricedPackage)) && void 0 !== rr ? rr : null
+       } catch (Wr) {
+         return console.warn("Billing: loading the rank plan's price failed:", Wr), null
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L299-L307` → after: `L510-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L510-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L510-L604) · [Before (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L299-L307)

```diff
-       const pt = Rt.map((pt => new Set(tt.map(pt)))),
-         ht = pt.reduce(((tt, pt) => tt * pt.size), 1),
-         Lt = pt.every(((tt, pt) => 1 === tt.size || tt.size === et[pt]));
-       if (ht === tt.length && Lt) return [Rt.filter(((tt, ht) => 1 === pt[ht].size)).map((pt => pt(tt[0])))];
-       let At = null;
-       for (let bt = 0; bt < Rt.length; bt++) {
-         if (1 === pt[bt].size) continue;
-         const ht = mt(tt, Rt[bt]).flatMap(kt);
-         (null === At || ht.length < At.length) && (At = ht)
+       const {
+         userContext: Wr
+       } = (0, Dr.d)(), {
+         superRankInfo: or
+       } = Wr, xr = (0, NW.usePurchasesAllowed)(), Vr = (0, Tr.Ic)(or), Zr = rr && xr && (Vr || Wr.ranksMayChange), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(!1), [Er, Br] = (0, mr.useState)(null);
+       (0, mr.useEffect)((() => {
+         if (!Zr) return;
+         let rr = !1;
+         const or = () => {
+           Promise.all([(0, pW.getBillingClient)().getSubscriptions(), GW()]).then((or => {
+             let [mr, xr] = or;
+             rr || (Rr({
+               for: Wr,
+               answer: mr,
+               pkg: xr
+             }), Xr(!1))
+ ... (79 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L313-L319` → after: `L610-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L610-L614) · [Before (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L313-L319)

```diff
-       const ht = new Map;
-       for (const Rt of tt) {
-         var Lt;
-         const tt = pt(Rt);
-         ht.set(tt, [...null !== (Lt = ht.get(tt)) && void 0 !== Lt ? Lt : [], Rt])
-       }
-       return [...ht.values()]
+       return new Date(rr).toLocaleDateString(Wr, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L344` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L618) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L344)

```diff
-       var pt, ht, mt;
+       var Wr;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L346-L347` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L620-L621) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L346-L347)

```diff
-         existing: ot,
-         onPublished: Qt
+         showing: or,
+         className: mr
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L350-L376` → after: `L624-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L624-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L624-L647) · [Before (L350-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L350-L376)

```diff
-         t: Bt
-       } = (0, rt.A)(), {
-         userContext: Dt,
-         isUserContextUpdating: Mt
-       } = (0, kt.d)(), [Ct, jt] = (0, Lt.useState)(null), [lt, Xt] = (0, Lt.useState)(0), [st, dt] = (0, Lt.useState)(null !== (pt = null === ot || void 0 === ot ? void 0 : ot.name) && void 0 !== pt ? pt : ""), Wt = (0, Lt.useRef)(st), ut = (0, Lt.useRef)(""), Pt = tt => {
-         Wt.current = tt, dt(tt)
-       }, [gt, Ft] = (0, Lt.useState)(null !== (ht = null === ot || void 0 === ot ? void 0 : ot.description) && void 0 !== ht ? ht : ""), nt = (0, Lt.useRef)(gt), vt = (0, Lt.useRef)(""), Zt = tt => {
-         nt.current = tt, Ft(tt)
-       }, [yt, Nt] = (0, Lt.useState)(!1), {
-         loading: wt,
-         error: xt,
-         setError: Ht,
-         onFiles: Vt
-       } = (0, Tt.e)((async tt => {
-         const pt = await (0, ft.loadPageShaderPackCompiler)();
-         if (!pt) return void Ht(Bt("shaderPack:compilerUnavailable"));
- ... (11 more removed lines; see GitHub link above)
+         t: xr,
+         selectedLanguage: Vr
+       } = (0, Rr.v)(), {
+         subscription: gr,
+         loadFailed: nr,
+         busy: Er,
+         errorKey: Br,
+         change: Nr,
+         openManagePage: Ur
+       } = tW(or);
+       if (nr) return (0, Sr.jsx)("div", {
+         className: Zr()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", mr),
+         children: xr("store:subscriptionLoadFailed")
+       });
+       if (null === gr) return null;
+       const {
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L378-L403` → after: `L649-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L649-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L649-L656) · [Before (L378-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L378-L403)

```diff
-         className: "ShaderPackPublishForm",
-         children: [(0, qt.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: ot ? Bt("shaderPackListing:uploadIntro", {
-             minutes: String(Rt.I / 6e4)
-           }) : Bt("shaderPackListing:publishIntro")
-         }), (0, qt.jsx)(Yt, {}), ct && (0, qt.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: Bt("shaderPackListing:publishNeedsLogin")
-         }), (0, qt.jsx)(Tt.b, {
-           busy: wt,
-           disabled: wt || yt,
-           onFiles: tt => {
-             jt(null), Vt(tt)
-           }
-         }), Ct && (0, qt.jsxs)("div", {
- ... (10 more removed lines; see GitHub link above)
+         className: Zr()("RankSubscriptionManage", mr),
+         children: [(0, Sr.jsxs)("div", {
+           className: "RankSubscriptionManageStatus SmallTextBold",
+           children: [xr(lr, {
+             date: Qr
+           }), zr.renews && null !== Kr && (0, NW.subscriptionsSold)() && (0, Sr.jsxs)(Sr.Fragment, {
+             children: [" \xb7 ", xr("store:pricePerMonth", {
+               price: (0, eW.f)(Kr)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L408-L434` → after: `L659-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L659-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L659-L664) · [Before (L408-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L408-L434)

```diff
-         }), !ot && (0, qt.jsxs)(qt.Fragment, {
-           children: [(0, qt.jsxs)("label", {
-             className: "ShaderPackPublishField",
-             children: [(0, qt.jsx)("span", {
-               children: Bt("general:name")
-             }), (0, qt.jsx)(et.b, {
-               className: "ShaderPackPublishInput",
-               defaultValue: st,
-               maxLength: Rt.z,
-               onValueChange: Pt
-             }, lt), Ct && Et && (0, qt.jsx)("span", {
-               className: "ShaderPackPublishHint",
-               children: Bt("shaderPackListing:nameTooShort", {
-                 min: String(Rt.B)
-               })
-             })]
- ... (11 more removed lines; see GitHub link above)
+         }), ar && (0, Sr.jsxs)("div", {
+           className: "RankSubscriptionManageWarning SmallTextBold",
+           children: [(0, Sr.jsx)(dr.e, {
+             name: "triangle-exclamation"
+           }), " ", xr("store:paymentFailing", {
+             rank: Fr
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L436-L437` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L666-L667) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L436-L437)

```diff
-         }), xt && (0, qt.jsx)("div", {
-           className: "ShaderPackPublishNote Error",
+         }), null !== Cr && null === Ar && (0, Sr.jsx)("div", {
+           className: "RankSubscriptionManageStatus SmallTextBold",
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L439-L441` → after: `L669-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L669-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L669-L790) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L439-L441)

```diff
-         }), (0, qt.jsxs)(Gt.m, {
-           className: "ShaderPackPublishButton",
-           disabled: !St,
+         }), (0, Sr.jsxs)("div", {
+           className: "RankSubscriptionManageActions",
+           children: [null !== Ar && (0, Sr.jsx)(Xr.g, {
+             onClick: () => {
+               (0, wW.h)(Ar).catch((() => {}))
+             },
+             children: Cr
+           }), pr.manage && (0, Sr.jsx)(Xr.g, {
+             disabled: Er,
+             onClick: () => {
+               Ur()
+             },
+             children: xr(ar ? "store:updatePayment" : "payments:manageSubscription")
+           }), pr.resume && (0, Sr.jsx)(Xr.e, {
+             loading: Er,
+             onClick: () => {
+ ... (106 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L443-L478` → after: `L792-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L792-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L792-L796) · [Before (L443-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L443-L478)

```diff
-           onClick: () => {
-             !async function() {
-               var tt;
-               if (!Ct) return;
-               const {
-                 name: pt,
-                 description: ht
-               } = null !== ot && void 0 !== ot ? ot : {
-                 name: zt,
-                 description: gt.trim()
-               }, Lt = {
-                 packId: null !== (tt = null === ot || void 0 === ot ? void 0 : ot.packId) && void 0 !== tt ? tt : null,
-                 name: pt,
-                 description: ht,
-                 apiVersion: Ct.pack.manifest.apiVersion,
-                 files: (0, bt.C)(Ct.pack.files),
- ... (20 more removed lines; see GitHub link above)
+           onClick: Zr,
+           children: [(0, Sr.jsx)(sr.k, {}), dr("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
+             days: or,
+             price: xr
+           })]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L486` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L865-L866) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L486)

```diff
-         picked: ht
+         warning: Wr,
+         subscriptions: or
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L490-L491` → after: `L870-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L870-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L870-L901) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L490-L491)

```diff
-       } = (0, rt.A)(), {
-         validation: Rt
+       } = (0, Rr.v)();
+       return null !== or && 0 === or.length ? (0, Sr.jsx)(Sr.Fragment, {
+         children: mr(Wr)
+       }) : (0, Sr.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [mr(Wr), null === or && (0, Sr.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: mr("auth:deleteAccountSubscriptionsLoadFailed")
+         }), null !== or && (0, Sr.jsxs)(Sr.Fragment, {
+           children: [(0, Sr.jsx)("div", {
+             className: "DeleteAccountSubtitleNote",
+             children: mr("auth:deleteAccountStoreSubscriptions")
+           }), (0, Sr.jsx)(Vo.c, {
+             className: "DeleteAccountSubtitleLinks",
+             links: or.map((rr => {
+               let {
+ ... (16 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L493-L495` → after: `L903-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L903-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L903-L907) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L493-L495)

```diff
-       if (null === Rt) return (0, qt.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: Lt("shaderPackListing:publishUnchecked")
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, Rr.v)(), xr = rr => null === rr ? "" : (0, Rr.d)(mr.code, Wr.message, rr, {
+         dateStyle: "medium"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L497` → after: `L909-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L909-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L909-L1017) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L497)

```diff
-       if (!Rt.ok) {
+       return (0, Sr.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [or(Wr.message, {
+           date: xr(Wr.erasesAt),
+           until: xr(Wr.keptUntil),
+           reviewDate: xr(Wr.reviewAt)
+         }), (0, Sr.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: or("auth:accountDeletionFooter")
+         })]
+       })
+     }
+     var Xo = or(6486);
+ 
+     function no(rr) {
+       let {
+ ... (93 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L499-L517` → after: `L1019-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1019-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1019-L1054) · [Before (L499-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L499-L517)

```diff
-           forWarnings: tt,
-           errors: pt,
-           warnings: ht
-         } = (0, Kt.c)(Rt);
-         return (0, qt.jsxs)(qt.Fragment, {
-           children: [(0, qt.jsxs)("div", {
-             className: "ShaderPackPublishNote Error",
-             children: [(0, qt.jsx)(Ut.e, {
-               name: "triangle-exclamation"
-             }), " ", Lt(tt ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
-           }), (0, qt.jsx)(mt.d, {
-             diagnostics: pt,
-             more: Rt.moreErrors,
-             t: Lt
-           }), (0, qt.jsx)(mt.e, {
-             className: "ShaderPackPublishNote Warning",
- ... (3 more removed lines; see GitHub link above)
+           accountCreatedAt: Wr
+         } = await (0, DW.k)(ur.e.getPlayerProfile(rr, {
+           lowerCaseName: rr.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== Wr && Date.now() - Wr >= 7 * Tr.i
+       } catch (Wr) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Wr), !0
+       }
+     }
+     var Bo = or(4912),
+       No = or(5933),
+       Uo = or(5928);
+ 
+     function zo(rr) {
+       let {
+         showing: Wr
+ ... (20 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L519` → after: `L1056-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1056-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1056-L1166) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L519)

```diff
-         })
+         }), 0 === (null === Vr || void 0 === Vr ? void 0 : Vr.length) && (0, Sr.jsx)("div", {
+           className: "BlockedAndIgnoredPlayersEmpty",
+           children: or("settingsMenu:noBlockedOrIgnoredPlayers")
+         }), null !== Vr && Vr.length > 0 && (0, Sr.jsx)("ul", {
+           className: "BlockedAndIgnoredPlayersList",
+           children: Vr.map((rr => {
+             let {
+               name: Wr,
+               exclusion: mr
+             } = rr;
+             const xr = Uo.g[mr];
+             return (0, Sr.jsxs)("li", {
+               className: "BlockedAndIgnoredPlayer",
+               children: [(0, Sr.jsx)("div", {
+                 className: "BlockedAndIgnoredPlayerName",
+                 children: Wr
+ ... (95 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L521-L536` → after: `L1168-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1168-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1168-L1413) · [Before (L521-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L521-L536)

```diff
-       return (0, qt.jsxs)(qt.Fragment, {
-         children: [(0, qt.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, qt.jsx)(Ut.e, {
-             name: "circle-check"
-           }), " ", Lt("shaderPackListing:publishReady")]
-         }), (0, qt.jsx)(mt.e, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:offInStrict",
-           diagnostics: Rt.offInStrict,
-           t: Lt
-         }), (0, qt.jsx)(mt.e, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:notEveryBrowser",
-           diagnostics: null !== (pt = Rt.warnings) && void 0 !== pt ? pt : [],
-           t: Lt
+       return (0, mr.useEffect)((() => (!0 === xr ? (clearInterval(wW.current), wW.current = setInterval(Ur, 1e3)) : clearInterval(wW.current), () => {
+         clearInterval(wW.current)
+       })), [xr, Ur]), (0, mr.useEffect)((() => {
+         var rr;
+         Qr(null !== (rr = pr.getPlayerName()) && void 0 !== rr ? rr : "")
+       }), [pr]), (0, mr.useEffect)((() => {
+         if (!xr || !IW || Kr) return;
+         let rr = !1;
+         return eW(!0), GW([]), ur.e.getPlayerProfile(pr, {
+           lowerCaseName: pr.getPlayerName().toLowerCase()
+         }).then((Wr => {
+           rr || GW(Wr.socialLinks)
+         })).catch((rr => {
+           console.error("Failed to load social links", rr)
+         })).finally((() => {
+           rr || eW(!1)
+ ... (230 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L540` → after: `L1421-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1421-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1421-L1426) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L540)

```diff
-     const Qt = "\0";
+     var Ko = or(37237),
+       Lo = or(5452),
+       Qo = or(1718),
+       Fo = or(2376),
+       ao = or(11430),
+       Co = or(37255);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L545-L557` → after: `L1431-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1431-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1431-L1437) · [Before (L545-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L545-L557)

```diff
-       } = (0, rt.A)(), [pt, ht] = tt("shaderPackListing:bloxdhubHelp", {
-         site: Qt
-       }).split(Qt);
-       return (0, qt.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [pt, (0, qt.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: Rt.g,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: Rt.b
-         }), ht]
-       })
+       } = (0, Rr.v)();
+       return (0, Fo.j)("localPlayerAlive") ? (0, Sr.jsx)(ao.b, {
+         icon: "camera-alt",
+         title: rr("screenshotMode:title"),
+         sub: rr("screenshotMode:entrySub"),
+         onClick: Co.h
+       }) : null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L559-L570` → after: `L1439-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1439-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1439-L1642) · [Before (L559-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L559-L570)

```diff
-   },
-   8968: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       default: () => kt
-     });
-     var Lt = ht(1847),
-       Rt = ht(1762),
-       At = ht(1418),
-       bt = ht(8973),
-       Ut = ht(8959),
-       Gt = ht(8947),
-       et = ht(1504);
+     var fo = or(37280);
+     const wo = (0, mr.memo)((function(rr) {
+         let {
+           inGame: Wr
+         } = rr;
+         const {
+           t: or,
+           selectedLanguage: mr
+         } = (0, Rr.v)(), {
+           clientEscMenuOptions: xr,
+           showDebugOverlay: Vr,
+           isTouchScreen: Zr
+         } = (0, wr.s)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), dr = (0, Kr.n)("hideCoordinates");
+         let gr = "settingsMenu:showCoordinates",
+           Xr = "settingsMenu:showChunkCoordinates";
+ 
+ ... (188 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L575-L577` → after: `L1647-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1647-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1647-L1667) · [Before (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L575-L577)

```diff
-       } = (0, At.A)(), pt = (0, Lt.useNavigatePreserveSearch)();
-       return (0, Ut.e)(), (0, et.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
+       } = (0, Rr.v)(), Wr = (0, Go.d)(), {
+         mobilePushNotificationsCanAsk: or
+       } = (0, wr.s)(["mobilePushNotificationsCanAsk"]), [xr, Vr] = (0, mr.useState)(null), [Zr, dr] = (0, mr.useState)(!1), [gr, nr] = (0, mr.useState)(null), [Er, Br] = (0, mr.useState)(!1), Nr = (0, mr.useCallback)((() => {
+         (0, co.d)().then((rr => {
+           Wr.current && (Vr(rr), dr(!1))
+         })).catch((rr => {
+           console.error("Failed to load push notification targets:", rr), Wr.current && dr(!0)
+         }))
+       }), [Wr]), Ur = (0, mr.useCallback)((() => {
+         (0, bo.g)().then((rr => {
+           Wr.current && nr((() => rr))
+         }))
+       }), [Wr]);
+       (0, mr.useEffect)((() => {
+         Nr()
+       }), [Nr]), (0, mr.useEffect)((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L579-L595` → after: `L1669-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1669-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1669-L1697) · [Before (L579-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L579-L595)

```diff
-           className: "ShaderPackPublishBack",
-           children: (0, et.jsx)(Rt.c, {
-             onClick: () => {
-               pt(Gt.Q)
-             },
-             children: tt("shaderPackListing:backToPacks")
-           })
-         }), (0, et.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: tt("shaderPackListing:publishTitle")
-         }), (0, et.jsx)(bt.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: tt => {
-             pt((0, Gt.V)(tt.packId), {
-               replace: !0
-             })
- ... (1 more removed lines; see GitHub link above)
+           className: "SliderText",
+           children: rr("notificationSettings:pushNotifications")
+         }), null === xr && Zr && (0, Sr.jsx)("div", {
+           className: "PushNotificationSettingsText",
+           children: rr("notificationSettings:pushTargetsLoadFailed")
+         }), null !== xr && 0 === zr.length && (0, Sr.jsx)("div", {
+           className: "PushNotificationSettingsText",
+           children: rr("notificationSettings:pushTargetsNone")
+         }), zr.length > 0 && (0, Sr.jsx)("ul", {
+           className: "PushNotificationSettingsTargets",
+           children: zr.map((Wr => {
+             var or;
+             return (0, Sr.jsx)("li", {
+               children: rr(to[Wr], {
+                 count: null !== (or = null === xr || void 0 === xr ? void 0 : xr[Wr]) && void 0 !== or ? or : 0
+               })
+ ... (13 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L599` → after: `L1701-L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1701-L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/137.js#L1701-L15781) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/137.js#L599)

```diff
-   }
+     var Io = or(4187),
+       vo = or(2792),
+       Mo = or(1933),
+       Jo = or(37);
+     async function qo() {
+       return "dailyDropReminderAsked_" + (await br.userContextManager.getCurrentUserContext()).whamm
+     }
+ 
+     function Ho(rr) {
+       return async function(rr) {
+         if (rr.remindersOn || (0, wr.h)(wr.d.get("gameState"))) return null;
+         const Wr = await qo();
+         if (null !== Jo.g.getItem(Wr)) return null;
+         const [or, mr] = await Promise.all([(0, bo.g)().catch((rr => (console.error("Couldn't tell whether this device can take push notifications:", rr), null))), uo()]);
+         if (null === or && !mr) return null;
+         if (null !== or && ((0, vo.d)() || (0, bo.j)())) return null;
+ ... (14065 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (132 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 198];
+ export const ids = [138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L4-L6)

```diff
-   11601: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       default: () => Sp
+   40486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L54` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L14-L22) · [Before (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L54)

```diff
-     var Lt = ht(1857),
-       Rt = ht(22),
-       At = ht(6659),
-       bt = ht(64),
-       Ut = ht(1760);
-     var Gt = ht(2391),
-       et = ht(1847),
-       kt = ht(1631),
-       mt = ht(1418),
-       Tt = ht(11607),
-       Ot = ht(11613),
-       rt = ht(11615),
-       ft = ht(2755),
-       Kt = ht(707),
-       it = ht(1348),
-       qt = ht(1413),
- ... (31 more removed lines; see GitHub link above)
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L59` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25-L28) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L57-L59)

```diff
-       (0, bt.useEffect)((() => {
-         Et.f.skipPlayWait()
-       }), [])
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L64-L65` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L34) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L64-L65)

```diff
-         onApply: pt,
-         onSkip: ht
+         show: or
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L67-L90` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L36-L44) · [Before (L67-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L67-L90)

```diff
-       const {
-         t: Lt
-       } = (0, mt.A)();
-       return Jt(), (0, St.jsx)(xt.k, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, St.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [Lt("customTexturePack:downloadPrompt"), (0, St.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: Lt("customTexturePack:authorWarning")
-           }), (0, St.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: Lt("customTexturePack:existingPackSaved")
-           })]
-         }),
- ... (8 more removed lines; see GitHub link above)
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
+         var rr;
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L96-L97` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L56) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L96-L97)

```diff
-         onRetry: pt,
-         onSkip: ht
+         placement: Wr = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L99-L109` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L58-L63) · [Before (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L99-L109)

```diff
-       return Jt(), (0, St.jsx)(xt.k, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: pt
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: ht
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L113-L127` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L67-L69) · [Before (L113-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L113-L127)

```diff
-     async function hp(tt, pt) {
-       let ht = !1;
-       const Lt = kt.NotificationProvider.showCustomPopup({
-           body: pt => tt((() => {
-             ht = !0, pt()
-           }), pt),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         Rt = () => {
-           Lt.tearDownNotification()
-         };
-       return null === pt || void 0 === pt || pt.addEventListener("abort", Rt, {
-         once: !0
-       }), await Lt.getResult(), null === pt || void 0 === pt || pt.removeEventListener("abort", Rt), ht && !(null !== pt && void 0 !== pt && pt.aborted)
+ 
+     function zr(rr) {
+       return (0, Rr.h)(Nr(rr))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L131-L134` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L73-L78) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L131-L134)

```diff
-       return hp(((tt, pt) => (0, St.jsx)(pp, {
-         onRetry: tt,
-         onSkip: pt
-       })), tt)
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L138-L141` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L83-L92) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L138-L141)

```diff
-       return hp(((tt, pt) => (0, St.jsx)(tp, {
-         onApply: tt,
-         onSkip: pt
-       })))
+       const rr = (0, Rr.h)(pr);
+       return (0, nr.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === rr ? void 0 : {
+           "--top-hud-floor": `${rr}px`
+         },
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
+         })
+       })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L143-L147` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L94-L106) · [Before (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L143-L147)

```diff
-     Rp.failed = (tt, pt) => (0, ct.g)(pt) ? Promise.resolve(!1) : Lp();
-     let Ap = {
-       wanted: !1
-     };
-     let bp = null;
+   },
+   40712: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => nr,
+       i: () => Xr
+     });
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1733),
+       dr = or(1425);
+     const Rr = 200,
+       gr = 160;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L149-L171` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L108-L109) · [Before (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L149-L171)

```diff
-     function Up(tt) {
-       tt.setGamePackConfirm(Rp), bp = tt
-     }
-     var Gp = ht(2680),
-       ep = ht(39),
-       kp = ht(5653),
-       mp = ht(7374);
-     const Tp = 1e4;
-     async function Op(tt, pt) {
-       const ht = await (0, Vt.e)(pt);
-       if (ht) return {
-         pack: ht,
-         key: pt
-       };
-       const Lt = await it.userContextManager.getCurrentUserContext(),
-         Rt = (await ct.d.getGame(Lt, tt, !0)).customTexturePackKey;
- ... (7 more removed lines; see GitHub link above)
+     function Xr() {
+       return window.matchMedia("(max-width: 900px)").matches
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L176-L179` → after: `L114-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L114-L119) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L176-L179)

```diff
-         schematicId: pt,
-         texturePackKey: ht,
-         fetched: Lt,
-         onClose: Rt
+         side: Wr,
+         defaultSize: or,
+         covers: xr,
+         onClose: Xr,
+         className: nr,
+         children: Sr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L181-L220` → after: `L121-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L121-L139) · [Before (L181-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L181-L220)

```diff
-       const [At, Ut] = (0, bt.useState)("prompt"), [Gt, et] = (0, bt.useState)(null), kt = (0, Gp.d)();
- 
-       function mt() {
-         Rt()
-       }
-       return "prompt" === At ? (0, St.jsx)(tp, {
-         onApply: async function() {
-           Ut("downloading");
-           try {
-             const tt = null !== Lt && void 0 !== Lt ? Lt : await Op(pt, ht);
-             if (!kt.current) return;
-             if (!tt) return void Rt();
-             if ((0, yt.l)(tt.pack)) return void Ut("refused");
-             const At = wt.b.toJson(),
-               bt = wt.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
-             if (wt.b.setFromJson(tt.pack, "customGame"), await wt.b.saveTemporaryTexturePack(tt.key), kt.current) return void(0, Qt.reloadBloxd)();
- ... (24 more removed lines; see GitHub link above)
+       const Er = (0, mr.useRef)(null),
+         [Br, Nr] = (0, mr.useState)(null),
+         [Ur, zr] = (0, mr.useState)(or);
+       Ur !== or && (zr(or), Nr(null));
+       const Dr = (0, mr.useRef)(null),
+         pr = "top" === Wr || "bottom" === Wr,
+         Kr = rr => pr ? rr.clientY : rr.clientX,
+         Lr = () => {
+           Dr.current = null
+         };
+       return (0, dr.jsxs)("div", {
+         ref: Er,
+         className: Vr()("ResizableSidePanel", Wr && `ResizableSidePanel-${Wr}`, nr, {
+           Covers: "always" === xr,
+           CoversWhenNarrow: "narrow" === xr,
+           Dragged: null !== Br
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L222-L231` → after: `L141-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L141-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L141-L178) · [Before (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L222-L231)

```diff
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: mt
-         }
-       }) : "refused" === At ? (0, St.jsx)(xt.k, {
-         icon: "face-worried",
-         title: "customTexturePack:cantApplyTitle",
-         subtitle: "customTexturePack:gamePackHasExternalUrls",
-         confirm: {
-           text: "general:continue",
+         children: [Sr, Wr && (0, dr.jsx)("div", {
+           className: "ResizableSidePanelHandle",
+           role: "separator",
+           "aria-orientation": pr ? "horizontal" : "vertical",
+           onPointerDown: rr => {
+             if (0 !== rr.button) return;
+             rr.preventDefault();
+             const Wr = Er.current,
+               or = Array.from(Wr.parentElement.children).reduce(((rr, or) => {
+                 const mr = getComputedStyle(or);
+                 if (or === Wr || "0" === mr.flexGrow) return rr;
+                 const xr = pr ? mr.minHeight : mr.minWidth,
+                   Vr = parseFloat(xr);
+                 "auto" === xr || xr.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${xr} isn't a length, so it may be squeezed`);
+                 const Zr = Math.max(gr, Vr || 0);
+                 return rr + Math.max(0, (rr => pr ? rr.clientHeight : rr.clientWidth)(or) - Zr)
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L234` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L211-L213) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L234)

```diff
-       }) : null
+       });
+     async function Rr() {
+       return null !== await Zr.refresh() ? Zr.get() : null === Zr.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await dr.ask(), Zr.get())
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L236-L244` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L215-L223) · [Before (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L236-L244)

```diff
-     async function fp(tt, pt) {
-       await wt.b.indexedDbValuesAreLoaded();
-       const ht = await it.userContextManager.getCurrentUserContext(),
-         Lt = (0, nt.o)(tt);
-       let Rt;
-       try {
-         Rt = await (0, Vt.f)(ht, Lt)
-       } catch (et) {
-         return console.error("Failed to get game", et), void(null !== pt && void 0 !== pt && pt.aborted || (0, ct.g)(et) || wt.b.isUsingCustomGameTexturePack(Lt) || !await Lp(pt) || await fp(tt, pt))
+   },
+   40698: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
+     });
+     var mr = or(40662);
+     class xr {
+       constructor(rr, Wr) {
+         this.accept = rr, this.popup = Wr, this.isAsking = !1, this.closePopup = null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L246-L252` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L225-L227) · [Before (L246-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L246-L252)

```diff
-       if (null !== pt && void 0 !== pt && pt.aborted) return;
-       const At = Rt.customTexturePackKey;
-       if (!At) return void(wt.b.isUsingTemporaryTexturePack() && ((0, Qt.reloadBloxd)(), await new Promise((() => {}))));
-       if (wt.b.isUsingTemporaryTexturePack() && wt.b.getTemporaryTexturePackSource() === At) return;
-       let bt;
-       if (!wt.b.isUsingTemporaryTexturePack() && wt.b.getId() === Nt.s.CUSTOM) {
-         let tt, ht;
+       async ask() {
+         if (this.isAsking) return !1;
+         this.isAsking = !0;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L254-L258` → after: `L229-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L229-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L229-L248) · [Before (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L254-L258)

```diff
-           tt = await Promise.race([Op(Lt, At), new Promise((tt => {
-             ht = window.setTimeout(tt, Tp)
-           }))])
-         } catch (et) {
-           console.error("Failed to fetch the game's texture pack to compare", et)
+           var rr, Wr;
+           const [{
+             NotificationProvider: Vr
+           }, Zr] = await Promise.all([Promise.resolve().then((() => or(1604))), this.popup.notice()]), dr = Vr.showPromptPopup({
+             title: this.popup.title,
+             subtitle: Zr,
+             confirmText: this.popup.confirmText,
+             cancelText: null !== (rr = null === (Wr = this.popup.optOut) || void 0 === Wr ? void 0 : Wr.cancelText) && void 0 !== rr ? rr : "general:cancel",
+             neutral: void 0 !== this.popup.optOut,
+             disablePressBackgroundToClose: void 0 !== this.popup.optOut,
+             middleScreenPopupContainerClassName: mr.c
+           });
+           this.closePopup = dr.tearDownNotification;
+           const Rr = await dr.getResult();
+           if (!0 === Rr) this.accept();
+           else if (!1 === Rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L260` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L250) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L260)

```diff
-           window.clearTimeout(ht)
+           this.isAsking = !1, this.closePopup = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L266-L295` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L253-L254) · [Before (L266-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L266-L295)

```diff
-       const Ut = kt.NotificationProvider.showCustomPopup({
-           body: tt => (0, St.jsx)(rp, {
-             schematicId: Lt,
-             texturePackKey: At,
-             fetched: bt,
-             onClose: tt
-           }),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         Gt = () => {
-           Ut.tearDownNotification()
-         };
-       null === pt || void 0 === pt || pt.addEventListener("abort", Gt, {
-         once: !0
-       }), await Ut.getResult(), null === pt || void 0 === pt || pt.removeEventListener("abort", Gt)
- ... (14 more removed lines; see GitHub link above)
+       close() {
+         return !!this.closePopup && (this.closePopup(), !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L298-L309` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L257-L267) · [Before (L298-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L298-L309)

```diff
-     var jp = ht(6712),
-       lp = ht(11648),
-       Xp = ht(1526),
-       sp = ht(2165),
-       dp = ht(1026),
-       Wp = ht(11651),
-       Pp = ht(1180),
-       gp = ht(11653),
-       Fp = ht(1815),
-       np = ht(1194),
-       vp = ht(2984),
-       Zp = ht(914);
+   },
+   40742: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       h: () => mr
+     });
+     const mr = {
+       key: "worldCode",
+       label: "World Code",
+       codeBlock: !1
+     };
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L311-L312` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L269-L276) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L311-L312)

```diff
-     function yp() {
-       !(0, Zp.i)("portrait_fov_v1") && (0, np.g)() && ((0, Zp.p)("portrait_fov_v1"), (0, vp.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Fp.flushClientAnalyticsEvents)())
+     function xr(rr, Wr, or) {
+       return {
+         key: rr,
+         label: `Code block at ${Wr.join(", ")}`,
+         codeBlock: !0,
+         pos: Wr,
+         canChangePos: or
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L314` → after: `L278-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L278-L287) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L314)

```diff
-     var Np = ht(1166);
+   },
+   40736: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => mr,
+       e: () => Vr,
+       g: () => Zr,
+       j: () => xr
+     });
+     const mr = "code block",
+       xr = "World Code/";
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L316-L319` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L289-L290) · [Before (L316-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L316-L319)

```diff
-     function wp(tt, pt, ht) {
-       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Pt.g)();
-       const Rt = (0, Pt.e)((0, ut.e)(tt, pt), Lt);
-       return void 0 === ht ? Rt : (0, ut.r)(Rt, ht)
+     function Vr(rr) {
+       return rr.trim().toLowerCase().startsWith(xr.toLowerCase())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L322-L323` → after: `L293-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L293-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L293-L348) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L322-L323)

```diff
-     function xp() {
-       Gt.gameBridge.send("setLookSensitivity", (0, gp.c)())
+     function Zr(rr) {
+       return rr.trim().slice(xr.length).replace(/^\.?\//, "")
+     }
+   },
+   40696: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Rr,
+       g: () => Xr
+     });
+     var mr = or(68),
+       xr = or(25),
+       Vr = or(37);
+     let Zr = null;
+     async function dr() {
+       var rr, Wr;
+       return Zr ??= Promise.resolve().then((() => or(1270))).then((rr => rr.userContextManager)), null !== (rr = null === (Wr = (await Zr).peekCurrentUserContextOwner()) || void 0 === Wr ? void 0 : Wr.whamm) && void 0 !== rr ? rr : null
+ ... (40 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L328-L333` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L352-L355) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L328-L333)

```diff
-       return ft.c.setupDiscordLobby(tt, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: tt
-       }))).catch((tt => (console.error("Failed to setup discord lobby", tt), {
-         next: "back"
-       })))
+       return {
+         answer: rr.get(),
+         hasPlayer: null !== rr.getPlayer()
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L337-L347` → after: `L359-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L359-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L359-L395) · [Before (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L337-L347)

```diff
-       switch (tt.next) {
-         case "joinWithContext":
-           return Vp(tt.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
+       const [Wr, or] = (0, mr.useState)((() => gr(rr)));
+       return (0, mr.useEffect)((() => {
+         const Wr = rr.subscribe((() => {
+           or(gr(rr))
+         }));
+         return rr.refresh(), Wr
+       }), [rr]), Wr
+     }
+   },
+   40706: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       f: () => gr,
+       g: () => Xr,
+       h: () => Rr,
+       l: () => nr
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L352-L354` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L400) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L352-L354)

```diff
-       if (null === tt || void 0 === tt || !tt.isError()) return !1;
-       const pt = tt.asError();
-       return pt.code === Kt.k.REQUEST_TO_MATCHMAKING && !(0, sp.d)(pt.debugResult.error)
+       return "boolean" === typeof rr ? rr : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L358` → after: `L407-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L407-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L407-L411) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L358)

```diff
-       return !0 === (null === tt || void 0 === tt ? void 0 : tt.isError()) && !0 === tt.asError().debugResult.serverWaitEnded
+       const [Wr, or] = (0, mr.useState)(rr.get);
+       return (0, mr.useEffect)((() => {
+         const Wr = rr.subscribe(or);
+         return or(rr.get()), Wr
+       }), [rr]), [Wr, rr.set]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L360-L432` → after: `L413-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L413-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L413-L444) · [Before (L360-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L360-L432)

```diff
-     async function Ep(tt, pt, ht, Lt) {
-       const bt = (0, jp.I)(pt);
-       async function Ut(tt, pt, ht, Ut) {
-         if (Ut.aborted) return null;
-         null === Rt.b.get("gameEntrySource") && (0, Rt.k)("directPlayUrl"), dp.A && (0, zt.loadWasmPlay)().catch((() => {})), Rt.b.set({
-           gameState: "findingLobby"
-         }), ot.m.bm("loadingScreenState", "loadingPage:findingLobby");
-         const et = await it.userContextManager.getCurrentUserContext();
-         et.playerHasRank("admin") || Gt.gameBridge.send("setRequestedReview", null), Gt.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: pt,
-           discordContext: tt instanceof Ft.f ? tt.getSerialisableParams() : null
-         });
-         const kt = Et.f.playInputAt();
-         (0, op.h)(null !== kt && void 0 !== kt ? kt : performance.now()), Lt.fromTap = null !== kt, Lt.mark("phase_join_started");
-         const mt = await async function(tt, pt, ht, Lt, Rt, bt, Ut) {
-           try {
- ... (57 more removed lines; see GitHub link above)
+   },
+   40662: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => mr
+     });
+     const mr = "CodeEditorPopup"
+   },
+   40708: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => gr,
+       f: () => Rr
+     });
+     var mr = or(1604),
+       xr = or(40688),
+       Vr = or(40706),
+       Zr = or(40662);
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L437-L463` → after: `L483-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L483-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L483-L494) · [Before (L437-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L437-L463)

```diff
-       const {
-         t: tt
-       } = (0, mt.A)(), pt = (0, et.useNavigatePreserveSearch)(), ht = (0, Lt.p)(), ft = (0, Lt.w)(), qt = (0, bt.useRef)({
-         t: tt,
-         navigate: pt
-       });
-       qt.current = {
-         t: tt,
-         navigate: pt
-       };
-       const ut = (0, bt.useRef)("");
-       ut.current = ht.pathname + ht.search;
-       const {
-         gameState: Ft,
-         clientEscMenuOptions: vt
-       } = (0, Rt.l)(["gameState", "clientEscMenuOptions"]), yt = (0, bt.useRef)(null), Nt = (0, bt.useRef)(!1), wt = (0, bt.useRef)(!1), [xt, Ht] = (0, bt.useState)(0);
- ... (11 more removed lines; see GitHub link above)
+       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+     }
+ 
+     function nr() {
+       return new Promise(((rr, Wr) => {
+         const or = indexedDB.open(Vr, 1);
+         or.onupgradeneeded = () => {
+           const rr = or.result;
+           rr.objectStoreNames.contains(Zr) || rr.createObjectStore(Zr)
+         }, or.onsuccess = () => {
+           rr(or.result)
+         }, or.onerror = () => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L465-L525` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L496) · [Before (L465-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L465-L525)

```diff
-           tt = !1, Ap.wanted = !1, null === (pt = bp) || void 0 === pt || pt.setGamePackConfirm(null), bp = null
-         }
-       }), [Vt]), (0, bt.useEffect)((() => {
-         var tt, pt, Lt, bt;
-         (0, At.needGameClientNow)();
-         const Ut = wt.current;
-         wt.current = !1;
-         const {
-           t: mt,
-           navigate: Ct
-         } = qt.current, jt = (0, Kp.q)(ft, ht.search);
-         if (ft.lobbyName && !new URLSearchParams(ht.search).has("lobby")) return void Ct(wp(jt.gameNameWithVariation, jt.lobbyName, jt.review), {
-           replace: !0
-         });
-         let Ft = Promise.resolve({
-           next: "matchmake"
- ... (45 more removed lines; see GitHub link above)
+           Wr(null !== (rr = or.error) && void 0 !== rr ? rr : new Error("Failed to open directory sync IndexedDB"))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L527-L540` → after: `L498-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L498-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L498-L507) · [Before (L527-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L527-L540)

```diff
-         dp.A && (0, Wp.i)(hp);
-         const Lp = {
-           wasm: dp.A,
-           game: jt.gameNameWithVariation,
-           custom: pp,
-           lobbyName: null !== (Lt = jt.lobbyName) && void 0 !== Lt ? Lt : null,
-           direct: null !== jt.directJoinVmUrl && void 0 !== jt.directJoinVmUrl,
-           discord: null !== xt || (0, Kp.k)(jt.lobbyName),
-           adBeforeMatchmaking: void 0 !== tp && !0 === (null === (bt = gt.d[tp]) || void 0 === bt ? void 0 : bt.playAdBeforeMatchmaking),
-           afterAnother: null !== yt.current || (0, Bp.d)()
-         };
-         (0, Dp.k)(null), (0, Mp.c)();
-         const Rp = !(bp = Lp).wasm || void 0 === bp.game || bp.custom || bp.direct || bp.discord || bp.adBeforeMatchmaking || bp.afterAnother ? null : () => {
-           (0, op.g)(function() {
+       }))
+     }
+     async function Sr(rr, Wr) {
+       const or = await nr();
+       try {
+         await new Promise(((mr, xr) => {
+           const Vr = or.transaction(Zr, "readwrite");
+           Vr.objectStore(Zr).put(Wr, rr), Vr.oncomplete = () => {
+             mr()
+           }, Vr.onerror = () => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L542-L564` → after: `L509-L17133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L509-L17133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L509-L17133) · [Before (L542-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L542-L564)

```diff
-             return null !== (tt = Et.f.playInputAt()) && void 0 !== tt ? tt : performance.now()
-           }()),
-           function(tt, pt, ht, Lt) {
-             const Rt = (0, Dp.i)();
-             At.matchmakingLibrariesPromise.then((tt => {
-               var ht;
-               null === (ht = tt.loadGameAheadOfCode) || void 0 === ht || ht.call(tt, pt, Lt)
-             })).catch((() => {})), (0, Dp.k)({
-               key: (0, Dp.e)(tt, pt),
-               settled: Promise.all([At.matchmakingLibrariesPromise, it.userContextManager.getCurrentUserContext()]).then((Lt => {
-                 let [At, bt] = Lt;
-                 if ((0, Dp.i)() !== Rt) throw new Cp;
-                 if (void 0 === At.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
-                 return ht.mark("phase_ahead_sent"), At.matchmakeForAhead(tt, pt, bt).then((tt => (ht.markAnswer("ahead", tt), tt)))
-               })).catch((tt => ({
-                 result: tt instanceof Cp ? It.d.errorWithCode(tt.message, Kt.k.REQUEST_TO_MATCHMAKING, {
- ... (7 more removed lines; see GitHub link above)
+             xr(null !== (rr = Vr.error) && void 0 !== rr ? rr : new Error("Failed to store directory handle"))
+           }
+         }))
+       } finally {
+         or.close()
+       }
+     }
+     async function Er(rr) {
+       const Wr = await nr();
+       try {
+         return await new Promise(((or, mr) => {
+           const xr = Wr.transaction(Zr, "readonly").objectStore(Zr).get(rr);
+           xr.onsuccess = () => {
+             var rr;
+             or(null !== (rr = xr.result) && void 0 !== rr ? rr : null)
+           }, xr.onerror = () => {
+ ... (16609 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L567` → after: `L23801-L23866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23801-L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L23801-L23866) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L567)

```diff
-           }(Lp.lobbyName, Lp.game, Jt, Tp)
+           })]
+         })]
+       }), (0, gr.k)())
+     }
+     const Qr = (0, Vr.forwardRef)((function(rr, Wr) {
+       let {
+         placement: or = "right",
+         children: mr,
+         ...xr
+       } = rr;
+       const Zr = Ur(xr),
+         dr = (0, Vr.useRef)(null),
+         Rr = (0, Vr.useRef)(null);
+       Dr(xr, Zr, dr, Rr);
+       const [gr, Xr] = (0, Vr.useState)(null), nr = mr.ref, Sr = (0, Vr.useCallback)((rr => {
+         Rr.current = rr, Xr(rr), Nr(Wr, rr), Nr(nr, rr)
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L570-L573` → after: `L23883-L23885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23883-L23885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L23883-L23885) · [Before (L570-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L570-L573)

```diff
-         const Gp = null !== yt.current;
-         yt.current = null, (0, Bp.g)(null);
-         const ep = () => {
-           Vt || Gt.gameBridge.latest("connectedGame").review ? (0, et.navigateToHomePage)() : (Nt.current = Gp, Ct(-1))
+         if (null === or) return {
+           anywhere: !0,
+           boxes: []
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L575-L688` → after: `L23887-L23929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23887-L23929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L23887-L23929) · [Before (L575-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L575-L688)

```diff
-         let kp = !1;
-         const mp = ht.pathname + ht.search,
-           Tp = () => !kp && ut.current === mp;
-         return (0, Dp.b)(Ft, Rp, (tt => {
-           let {
-             next: pt,
-             discordContext: ht
-           } = tt;
-           Tp() && (Jt.mark("phase_gate"), "matchmake" === pt ? Ep(null !== ht && void 0 !== ht ? ht : jt.lobbyName, ht ? "classic" : jt.gameNameWithVariation, jt.directJoinVmUrl, Jt).then((tt => {
-             if (null !== tt && Tp())
-               if (tt.isError()) {
-                 var pt, ht;
-                 const Lt = tt.asError(),
-                   At = null !== (pt = Lt.debugResult.severity) && void 0 !== pt ? pt : "high";
-                 if (ot.m.bm("joinFailed", {
-                     step: null !== (ht = Lt.code) && void 0 !== ht ? ht : null,
- ... (98 more removed lines; see GitHub link above)
+         const mr = null === (Wr = or.current) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect();
+         mr && mr.width > 0 && rr.push(mr)
+       }
+       return {
+         anywhere: !1,
+         boxes: rr
+       }
+     }
+ 
+     function gr(rr) {
+       return Vr.add(rr), () => {
+         Vr.delete(rr)
+       }
+     }
+   },
+   40541: (rr, Wr, or) => {
+ ... (27 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L690-L703` → after: `L23931-L23954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23931-L23954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L23931-L23954) · [Before (L690-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L690-L703)

```diff
-       }), [ft, ht.search, ht.pathname, xt]), (0, bt.useEffect)((() => {
-         const tt = "inGame" === Ft && (0, jt.l)();
-         vt.disableFullscreen && (0, Ct.i)() ? (0, Ct.o)() : vt.disableFullscreen || !(0, Ct.m)() || tt || (0, Ct.u)({
-           automatic: !0
-         })
-       }), [Ft, vt]), (0, bt.useEffect)((() => {
-         "inGame" === Ft && xp()
-       }), [Ft, vt]), (0, bt.useEffect)((() => {
-         if ("inGame" !== Ft) return;
-         const tt = (0, Pp.K)(xp),
-           pt = (0, ot.o)("appManagerUpdated|isTouchScreen", xp),
-           ht = ((0, Pp.y)() && yp(), (0, Pp.K)((tt => {
-             tt && yp()
-           })));
+       }
+     }
+     if ("undefined" !== typeof window)
+       for (const dr of ["touchstart", "touchmove"]) window.addEventListener(dr, Vr, {
+         capture: !0,
+         passive: !0
+       });
+ 
+     function Zr(rr) {
+       let {
+         pressesOnPointerDown: Wr = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const or = (0, mr.useRef)(rr);
+       or.current = rr;
+       const Vr = (0, mr.useRef)({
+         ids: new Set,
+ ... (8 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L705` → after: `L23956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L23956) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L705)

```diff
-           tt(), pt(), ht()
+           xr.delete(rr), rr.ids.clear()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L707-L709` → after: `L23958-L24102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR23958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L23958-L24102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L23958-L24102) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L707-L709)

```diff
-       }), [Ft]), (0, bt.useEffect)((() => {
-         "inGame" !== Ft && Rt.b.set({
-           openInGameMenuName: null
+       }), []);
+       const Zr = rr => {
+         const Wr = Vr.current;
+         for (const or of Array.from(rr.changedTouches)) Wr.ids.delete(or.identifier);
+         0 === Wr.ids.size && xr.delete(Wr)
+       };
+       return {
+         onTouchStart: rr => {
+           const Wr = Vr.current;
+           Wr.element = rr.currentTarget;
+           for (const or of Array.from(rr.changedTouches)) or.target instanceof Node && rr.currentTarget.contains(or.target) && Wr.ids.add(or.identifier);
+           Wr.ids.size > 0 && xr.add(Wr)
+         },
+         onTouchEnd: Zr,
+         onTouchCancel: Zr
+       }
+ ... (129 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L711-L725` → after: `L24104-L24142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24104-L24142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24104-L24142) · [Before (L711-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L711-L725)

```diff
-       }), [Ft]);
-       const ct = function(tt) {
-         const pt = (0, Rt.g)(tt),
-           [ht, Lt] = (0, bt.useState)(0),
-           [At, Gt] = (0, bt.useState)(!1);
-         (0, Ut.e)("gameJoined", (() => {
-           (0, Rt.g)(Rt.b.get("gameState")) && (Lt((tt => tt + 1)), Gt(!0))
-         })), (0, bt.useEffect)((() => {
-           pt || Gt(!1)
-         }), [pt]);
-         const et = "inGame" === tt;
-         return {
-           mounted: et || pt && At,
-           shown: et,
-           key: ht
+       }
+       show() {
+         this.shown = !0, this.mountWhile((() => !0))
+       }
+       finish(rr) {
+         const Wr = () => {
+           this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? rr() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(Wr))
+         };
+         this.shown || 0 === this.waiting.length || this.page.hidden() ? Wr() : this.page.afterFrame(Wr)
+       }
+       hurry() {
+         1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
+       }
+       mountForTask() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
+         const Wr = performance.now();
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L727-L732` → after: `L24144-L24234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24144-L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24144-L24234) · [Before (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L727-L732)

```diff
-       }(Ft);
-       return (0, St.jsx)(St.Fragment, {
-         children: ct.mounted && (0, St.jsx)(At.InGameUi, {
-           shown: ct.shown
-         }, ct.key)
-       })
+       }
+       settle() {
+         0 === this.waiting.length && this.stop()
+       }
+       stop() {
+         var rr, Wr, or;
+         null === (rr = this.cancelIdle) || void 0 === rr || rr.call(this), this.cancelIdle = null, null === (Wr = this.cancelFrame) || void 0 === Wr || Wr.call(this), this.cancelFrame = null, null === (or = this.cancelAfterFrame) || void 0 === or || or.call(this), this.cancelAfte … [truncated]
+       }
+     }
+     let dr = null;
+ 
+     function Rr(rr) {
+       return dr = rr, () => {
+         dr === rr && (dr = null)
+       }
+     }
+ ... (75 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L735` → after: `L24237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24237) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L735)

```diff
-   7316: (tt, pt, ht) => {
+   40774: (rr, Wr, or) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L738` → after: `L24240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24240) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L738)

```diff
-       f: () => At
+       g: () => Sr
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L740-L741` → after: `L24242-L24249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24242-L24249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24242-L24249) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L740-L741)

```diff
-     var Lt = ht(1429),
-       Rt = ht(1823);
+     var mr = or(699),
+       xr = or(37),
+       Vr = or(11536);
+     const Zr = "replayFileKeptForReload",
+       dr = "replayFileKeptForReloadAt",
+       Rr = "replayFileKeptForReloadTab",
+       gr = 3e5,
+       Xr = 5e3;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L743-L748` → after: `L24251-L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24251-L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24251-L24263) · [Before (L743-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L743-L748)

```diff
-       try {
-         return await Rt.d.getGame(tt, pt, !0)
-       } catch (ht) {
-         if ((0, Rt.g)(ht)) throw ht;
-         return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
-       }
+       const or = Date.now(),
+         Vr = {
+           at: or,
+           bytes: rr,
+           source: Wr
+         },
+         gr = await Promise.race([(async () => await xr.f.setItem(dr, or) && xr.f.setItem(Zr, Vr))(), (0, mr.L)(Xr).then((() => !1))]);
+       gr || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
+       const nr = {
+         at: or,
+         pn: gr
+       };
+       xr.j.setItem(Rr, nr)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L750-L758` → after: `L24265-L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24265-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24265-L24279) · [Before (L750-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L750-L758)

```diff
-     async function bt(tt) {
-       const pt = await fetch(`${Lt.clientSideServerUrls.s3Url}/${tt}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === pt.status || 403 === pt.status) return null;
-       if (!pt.ok) throw new Error(`Failed to download the texture pack (${pt.status})`);
-       return await pt.json()
+     async function Sr() {
+       var rr;
+       const Wr = xr.j.getItem(Rr);
+       null !== Wr && xr.j.removeItem(Rr);
+       const or = Date.now(),
+         mr = await xr.f.getItem(dr),
+         Xr = null !== Wr && or - Wr.at <= gr,
+         nr = null !== Wr && mr === Wr.at;
+       let Sr = null;
+       if (null !== mr && (nr || ("number" !== typeof mr || or - mr > gr)) && (Sr = Xr && nr && Wr.pn ? await xr.f.getItem(Zr) : null, await Promise.all([xr.f.removeItem(dr), xr.f.removeItem(Zr)])), !Xr) return null;
+       if ((null === (rr = Sr) || void 0 === rr ? void 0 : rr.at) !== Wr.at) throw new Error(Vr.c.replayNotKept.text);
+       return {
+         bytes: Sr.bytes,
+         source: Sr.source
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L761` → after: `L24282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24282) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L761)

```diff
-   11615: (tt, pt, ht) => {
+   40765: (rr, Wr, or) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L764` → after: `L24285-L24286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24285-L24286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24285-L24286) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L764)

```diff
-       f: () => it
+       i: () => Vr,
+       k: () => xr
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L766-L811` → after: `L24288-L24329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24288-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24288-L24329) · [Before (L766-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L766-L811)

```diff
-     var Lt = ht(707),
-       Rt = ht(864),
-       At = ht(741),
-       bt = ht(1300),
-       Ut = ht(417),
-       Gt = ht(2391),
-       et = ht(2767),
-       kt = ht(1823),
-       mt = ht(1631),
-       Tt = ht(1348),
-       Ot = ht(11613),
-       rt = ht(1847),
-       ft = ht(1874);
- 
-     function Kt(tt, pt) {
-       const ht = !0 === pt.debugResult.gameRefused,
- ... (30 more removed lines; see GitHub link above)
+     const mr = [9];
+ 
+     function xr(rr) {
+       return mr.includes(rr)
+     }
+ 
+     function Vr(rr) {
+       return null !== rr && rr >= 3 && rr < mr[0]
+     }
+   },
+   40759: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       h: () => Vr,
+       i: () => xr
+     });
+ ... (26 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L815-L817` → after: `L24333-L24335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24333-L24335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24333-L24335) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L815-L817)

```diff
-       !0 !== (null === pt || void 0 === pt ? void 0 : pt.takenDown) ? Qt(tt, tt("general:cantJoinThisGame"), Rt.c.customGameTakenDown.text) : ot(tt, "lock", tt("studio:gameTakenDownTitle", {
-         game: pt.name
-       }), tt("studio:viewInStudio"), pt.schematicId)
+       return mr.set(rr, Wr), () => {
+         mr.get(rr) === Wr && mr.delete(rr)
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L821` → after: `L24354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24354) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L821)

```diff
-       return (0, At.o)(Gt.gameBridge.latest("connectedGame").gameNameWithVariation)
+       return (0, xr.f)() ? null : Zr
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L823-L829` → after: `L24356-L24358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24356-L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24356-L24358) · [Before (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L823-L829)

```diff
-     async function ot(tt, pt, ht, Lt, Rt) {
-       !0 === await mt.NotificationProvider.showPromptPopup({
-         icon: pt,
-         title: ht,
-         confirmText: Lt,
-         cancelText: tt("general:cancel")
-       }).getResult() && (0, rt.navigatePreserveSearch)((0, ft.u)((0, bt.d)(Rt), "manage"))
+ 
+     function Rr() {
+       mr.l.Un(Vr)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L831-L835` → after: `L24360-L24363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24360-L24363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24360-L24363) · [Before (L831-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L831-L835)

```diff
-     async function It(tt) {
-       try {
-         return await kt.d.getGame(await Tt.userContextManager.getCurrentUserContext(), tt, !0)
-       } catch (pt) {
-         return (0, kt.g)(pt) || console.error(`Failed to get game ${tt}`, pt), null
+ 
+     function gr(rr) {
+       return Zr = rr, Rr(), () => {
+         Zr === rr && (Zr = null, Rr())
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L839-L846` → after: `L24369-L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24369-L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24369-L24376) · [Before (L839-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L839-L846)

```diff
-     function Qt(tt, pt, ht) {
-       mt.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: pt,
-         subtitle: ht,
-         confirmText: tt("general:ok"),
-         cancelText: ""
-       })
+     function Sr() {
+       return (0, xr.f)() ? null : nr
+     }
+ 
+     function Er(rr) {
+       return nr = rr, mr.l.Un(Xr), () => {
+         nr === rr && (nr = null, mr.l.Un(Xr))
+       }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L849` → after: `L24379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24379) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L849)

```diff
-   11632: (tt, pt, ht) => {
+   40055: (rr, Wr, or) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L852` → after: `L24382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24382) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L852)

```diff
-       f: () => Ut
+       h: () => Vr
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L854-L855` → after: `L24384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24384) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L854-L855)

```diff
-     var Lt = ht(856),
-       Rt = ht(2054);
+     var mr = or(68);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L858-L879` → after: `L24387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24387) · [Before (L858-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L858-L879)

```diff
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(tt) || this.marks.set(tt, pt)
-       }
-       markAnswer(tt, pt) {
-         this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", pt.at);
-         const ht = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === pt.askedAt || this.asks.has(ht) || this.asks.set(ht, {
-           sentAtMs: pt.askedAt,
-           readAtMs: pt.at
-         })
-       }
-       arrivals() {
-         return Lt.L.flatMap((tt => {
- ... (6 more removed lines; see GitHub link above)
+         this.value = null, this.listeners = new Set
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L881-L888` → after: `L24389-L24406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24389-L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24389-L24406) · [Before (L881-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L881-L888)

```diff
-       marked() {
-         return Lt.L.flatMap((tt => {
-           var pt;
-           const ht = null !== (pt = this.marks.get(tt)) && void 0 !== pt ? pt : bt.marks.get(tt);
-           return void 0 === ht ? [] : [
-             [tt, ht]
-           ]
-         }))
+       set(rr) {
+         if (rr !== this.value) {
+           this.value = rr;
+           for (const rr of this.listeners) rr()
+         }
+       }
+       claim(rr) {
+         return this.set(rr), () => {
+           this.value === rr && this.set(null)
+         }
+       }
+       get() {
+         return this.value
+       }
+       subscribe(rr) {
+         return this.listeners.add(rr), () => {
+ ... (2 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L894` → after: `L24411-L24414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24411-L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24411-L24414) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L894)

```diff
-       bt.mark(tt)
+       const [Wr, or] = (0, mr.useState)((() => rr.get()));
+       return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
+         or(rr.get())
+       })))), [rr]), Wr
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L897` → after: `L24417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24417) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L897)

```diff
-   11618: (tt, pt, ht) => {
+   39624: (rr, Wr, or) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L901-L902` → after: `L24421-L24422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24421-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24421-L24422) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L901-L902)

```diff
-       g: () => Ot,
-       i: () => Tt
+       h: () => fr,
+       k: () => wr
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L905-L914` → after: `L24443-L24461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24443-L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24443-L24461) · [Before (L905-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L905-L914)

```diff
-       reason: "matchNotKept"
-     };
-     const Rt = "replays/m/",
-       At = "A-Za-z0-9_",
-       bt = new RegExp(`^${Rt.replace(/\//g,"\\/")}\\d{8}\\/[${At}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var Ut = ht(707),
-       Gt = ht(1823),
-       et = ht(111),
-       kt = ht(1348),
-       mt = ht(11620);
+         redTeam: Vr.g,
+         blueTeam: Ur.h,
+         greenTeam: pr.f,
+         yellowTeam: zr.c,
+         cyanTeam: Rr.c,
+         whiteTeam: Er.faPlus,
+         pinkTeam: Xr.g,
+         grayTeam: nr.f,
+         blackTeam: Nr.e,
+         orangeTeam: Dr.d,
+         lilacTeam: Zr.d,
+         purpleTeam: Sr.h,
+         magentaTeam: dr.e,
+         brownTeam: mr.g,
+         limeTeam: xr.faBolt,
+         lightGrayTeam: gr.g,
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L916-L920` → after: `L24463-L24479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24463-L24479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24463-L24479) · [Before (L916-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L916-L920)

```diff
-     function Tt() {
-       const tt = et.currentUrl.getSearchParam(et.MATCH_REPLAY_PARAM);
-       return null === tt ? null : (et.currentUrl.removeSearchParam(et.MATCH_REPLAY_PARAM), function(tt) {
-         return "string" === typeof tt && bt.test(tt)
-       }(tt) ? tt : null)
+     function Qr(rr) {
+       return `team-${rr.iconName}`
+     }
+     const Fr = new Map;
+     for (const [Or, kr] of Object.entries(Lr)) {
+       const rr = Qr(kr),
+         Wr = Kr.E[Or];
+       Wr && Fr.set(Wr.toLowerCase(), {
+         icon: rr,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L923-L924` → after: `L24484-L24488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24484-L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24484-L24488) · [Before (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L923-L924)

```diff
-     function Ot() {
-       return et.currentUrl.getSearchParam(et.MATCH_REPLAY_PARAM)
+     function Ar(rr) {
+       if (rr !== ar) {
+         ar = rr;
+         for (const rr of Cr) rr()
+       }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L928-L931` → after: `L24492-L24493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24492-L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24492-L24493) · [Before (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L928-L931)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ot();
-       if (null === pt) return tt;
-       const ht = new URL(tt, window.location.origin);
-       return ht.searchParams.set(et.MATCH_REPLAY_PARAM, pt), ht.pathname + ht.search + ht.hash
+       var Wr;
+       return "string" === typeof rr && ar && null !== (Wr = Fr.get(rr.toLowerCase())) && void 0 !== Wr ? Wr : null
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L933-L948` → after: `L24495-L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24495-L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24495-L24498) · [Before (L933-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L933-L948)

```diff
-     async function ft(tt) {
-       (0, mt.d)(mt.b.matchDownloading);
-       try {
-         return {
-           bytes: await Gt.d.getMatchReplay(await kt.userContextManager.getCurrentUserContext(), tt),
-           source: {
-             fileName: tt.slice(tt.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (ht) {
-         const tt = ht instanceof Ut.b && 435 === ht.httpCode && ("object" === typeof(pt = ht.responseBody) && null !== pt && pt.reason === Lt.reason) ? mt.b.matchNotKept : mt.b.matchDownloadFailed;
-         throw new Error(tt.text, {
-           cause: ht
-         })
-       } finally {
-         (0, mt.c)(mt.b.matchDownloading)
+ 
+     function wr(rr) {
+       return Cr.add(rr), () => {
+         Cr.delete(rr)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L953` → after: `L24502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24502) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L953)

```diff
-   11620: (tt, pt, ht) => {
+   40722: (rr, Wr, or) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L955-L958` → after: `L24504-L24517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24504-L24517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24504-L24517) · [Before (L955-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L955-L958)

```diff
-       b: () => bt,
-       c: () => et,
-       d: () => kt,
-       e: () => Gt
+       C: () => br,
+       E: () => Gr,
+       F: () => tr,
+       H: () => cr,
+       I: () => er,
+       e: () => Rr,
+       g: () => fr,
+       k: () => dr,
+       o: () => hr,
+       s: () => Cr,
+       u: () => lr,
+       w: () => kr,
+       x: () => Or,
+       y: () => ar
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L960-L962` → after: `L24519-L24528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24519-L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24519-L24528) · [Before (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L960-L962)

```diff
-     var Lt = ht(26);
-     const Rt = 1500,
-       At = 1e3,
+     var mr = or(37);
+     const xr = {
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       Vr = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       Zr = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       dr = Vr.filter((rr => "docsButton" !== rr)),
+       Rr = Zr.filter((rr => "aiHelperButton" !== rr)),
+       gr = "codeEditorTutorials",
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L964-L1070` → after: `L24530-L24531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24530-L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24530-L24531) · [Before (L964-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L964-L1070)

```diff
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
-         clipSaved: {
-           text: "Clip saved",
-           type: "Success"
-         },
- ... (91 more removed lines; see GitHub link above)
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1072` → after: `L24533-L24565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24533-L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24533-L24565) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1072)

```diff
-       Ut = new Set(Object.values(bt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));
+       nr = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+       };
+     let Sr = null,
+       Er = null;
+     const Br = new Set,
+       Nr = new Set;
+     let Ur = null;
+     const zr = new Set,
+       Dr = new Set;
+ 
+     function pr() {
+       Dr.forEach((rr => {
+         rr()
+ ... (17 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1075` → after: `L24568-L24572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24568-L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24568-L24572) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1075)

```diff
-       return tt instanceof Error && Ut.has(tt.message) ? tt.message : void 0
+       const Wr = Kr();
+       Wr[rr] || (Sr = {
+         ...Wr,
+         [rr]: !0
+       }, mr.g.setItem(gr, Sr))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1079` → after: `L24576-L24580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24576-L24580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24576-L24580) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1079)

```diff
-       Lt.m.bm("hideBottomMessage", tt.text)
+       return "docsOverview" === rr ? Vr : "aiHelperOverview" === rr ? Zr : Er ? xr[Er] : []
+     }
+ 
+     function Qr(rr) {
+       return ("worldCodeButton" !== rr || !Kr().worldCodeIntroShown) && !zr.has(rr)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1084-L1089` → after: `L24585-L24636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24585-L24636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24585-L24636) · [Before (L1084-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1084-L1089)

```diff
-       const ht = null !== (pt = tt.timeoutMs) && void 0 !== pt ? pt : "Error" === tt.type ? Rt : At;
-       Lt.m.bm("showBottomMessage", {
-         message: tt.text,
-         timeoutLength: ht,
-         type: tt.type
-       })
+       return (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr ? Ur.stepsDone : Br
+     }
+ 
+     function ar(rr, Wr) {
+       if (! function(rr) {
+           return Ur ? Ur.name === rr : "welcome" === rr
+         }(rr) || !Qr(Wr) || Fr(rr).has(Wr)) return !1;
+       if (Ur) return !0;
+       const or = Xr[Wr];
+       return or ? !Kr()[or] || Nr.has(Wr) : !Kr()[nr[rr]]
+     }
+ 
+     function Cr(rr) {
+       var Wr;
+       return null !== (Wr = lr(rr).find((Wr => ar(rr, Wr)))) && void 0 !== Wr ? Wr : null
+     }
+ ... (36 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1103-L1107` → after: `L24640-L24643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24640-L24643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24640-L24643) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1103-L1107)

```diff
-       Lt = tt, Rt = !1;
-       const pt = () => {
-         Lt === tt && (Rt = !1)
-       };
-       tt.then(pt, pt)
+       Ur = {
+         name: rr,
+         stepsDone: new Set
+       }, pr()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1111` → after: `L24647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24647) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1111)

```diff
-       return Lt
+       (Ur || 0 !== Br.size || 0 !== Nr.size) && (Ur = null, Br.clear(), Nr.clear(), pr())
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1114-L1115` → after: `L24650-L24652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24650-L24652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24650-L24652) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1114-L1115)

```diff
-     function Ut() {
-       Rt = !0
+     function Gr(rr, Wr) {
+       const or = Wr ? rr : Er === rr ? null : Er;
+       or !== Er && (Er = or, pr())
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1118-L1119` → after: `L24655-L24662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24655-L24662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24655-L24662) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1118-L1119)

```diff
-     function Gt() {
-       return Rt
+     function tr(rr, Wr) {
+       zr.has(rr) === Wr && (Wr ? zr.delete(rr) : zr.add(rr), pr())
+     }
+ 
+     function er(rr) {
+       return Dr.add(rr), () => {
+         Dr.delete(rr)
+       }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1122` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24665) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1122)

```diff
-   11642: (tt, pt, ht) => {
+   39570: (rr, Wr, or) => {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1125-L1126` → after: `L24668-L24670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24668-L24670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24668-L24670) · [Before (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1125-L1126)

```diff
-       e: () => At,
-       i: () => Ut,
+       d: () => nr,
+       f: () => Nr,
+       g: () => Er,
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1128` → after: `L24672-L24675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24672-L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24672-L24675) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1128)

```diff
-       o: () => Gt
+       n: () => pr,
+       q: () => Ur,
+       t: () => zr,
+       x: () => Br
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1130-L1135` → after: `L24677-L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24677-L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24677-L24684) · [Before (L1130-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1130-L1135)

```diff
-     let Lt = null,
-       Rt = 0;
- 
-     function At(tt, pt) {
-       return `${pt}\n${null!==tt&&void 0!==tt?tt:""}`
-     }
+     const mr = 30,
+       xr = 4;
+     let Vr = 0,
+       Zr = [],
+       dr = !1,
+       Rr = !1,
+       gr = Number.NEGATIVE_INFINITY,
+       Xr = [];
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1137-L1138` → after: `L24686-L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24686-L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24686-L24691) · [Before (L1137-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1137-L1138)

```diff
-     function bt(tt) {
-       null === tt && Rt++, Lt = tt
+     function nr() {
+       0 === Vr && (dr = !1, Rr = !1), Vr++;
+       let rr = !1;
+       return () => {
+         rr || (rr = !0, Vr--)
+       }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1142` → after: `L24695-L24703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24695-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24695-L24703) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1142)

```diff
-       return Rt
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr;
+       Vr + Zr.length === 0 && (dr = !1);
+       const Wr = {
+         fps: rr
+       };
+       return Zr.push(Wr), () => {
+         const rr = Zr.indexOf(Wr);
+         rr >= 0 && Zr.splice(rr, 1)
+       }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1146-L1157` → after: `L24707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24707) · [Before (L1146-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1146-L1157)

```diff
-       const pt = Lt;
-       return Lt = null, null !== pt && pt.key === tt ? pt.settled : null
-     }
- 
-     function et(tt, pt, ht, Lt) {
-       let Rt = !1;
-       const At = () => {
-         null !== pt && !Rt && Lt() && (Rt = !0, pt())
-       };
-       null !== pt && setTimeout(At, 0), tt.then((tt => {
-         At(), ht(tt)
-       }))
+       rr && (Rr = !0)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1177` → after: `L24711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24711) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1177)

```diff
-       return Promise.all([ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(281), ht.e(80)]).then((() => ht(45492)))
+       return Rr
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1180-L1181` → after: `L24714-L24715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24714-L24715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24714-L24715) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1180-L1181)

```diff
-     function Tt() {
-       return Promise.all([ht.e(97), ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(194), ht.e(313), ht.e(119), ht.e(281), ht.e(264), ht.e(348), ht.e(85)]).then((() => ht(45527)))
+     function Nr(rr) {
+       dr = rr
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1185` → after: `L24719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24719) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1185)

```diff
-       Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).catch((() => {}))
+       return Vr > 0
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1188-L1198` → after: `L24722-L24723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24722-L24723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24722-L24723) · [Before (L1188-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1188-L1198)

```diff
-     function rt() {
-       return bt.b.cancelDownloadForJoin(), (0, Ut.b)(), (0, Rt.g)(), (0, Gt.h)(), (0, At.j)(), Ot(), mt().then((tt => {
-         let {
-           startJoinLoad: pt
-         } = tt;
-         pt()
-       }), (() => {})), kt ??= Tt().then((tt => ((0, et.f)("phase_chunk"), tt.startWasmPlay(), (0, et.f)("phase_start"), tt.followPageUiPack((tt => {
-         Lt.b.showGamePack(tt)
-       })), tt)), (tt => {
-         throw kt = null, tt
-       })), kt
+     function zr(rr) {
+       return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1201-L1204` → after: `L24726-L24729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24726-L24729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24726-L24729) · [Before (L1201-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1201-L1204)

```diff
-     function ft() {
-       return Ot(), ht.e(140).then((() => ht(45709))).catch((() => {})), Tt().then((() => {
-         (0, et.f)("phase_chunk")
-       }))
+     function Dr(rr) {
+       return Xr.push(rr), () => {
+         Xr = Xr.filter((Wr => Wr !== rr))
+       }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1208-L1210` → after: `L24733-L24740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24733-L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24733-L24740) · [Before (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1208-L1210)

```diff
-       return Tt().then((tt => {
-         tt.startWasmPreviews(), tt.prefetchWasmPreviews()
-       }))
+       if (0 === Xr.length) return;
+       const rr = Xr;
+       Xr = [];
+       for (const or of rr) try {
+         or()
+       } catch (Wr) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Wr)
+       }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1213` → after: `L24743-L24746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24743-L24746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24743-L24746) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1213)

```diff
-   11634: (tt, pt, ht) => {
+   39957: (rr, Wr, or) => {
+     function mr(rr) {
+       return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
+     }
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1216` → after: `L24749-L24755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24749-L24755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24749-L24755) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1216)

```diff
-       d: () => kt
+       f: () => Rr,
+       g: () => Xr,
+       h: () => dr,
+       j: () => Zr,
+       m: () => gr,
+       n: () => mr,
+       o: () => Vr
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1218-L1223` → after: `L24757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24757) · [Before (L1218-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1218-L1223)

```diff
-     var Lt = ht(707),
-       Rt = ht(2215),
-       At = ht(5642),
-       bt = ht(6078),
-       Ut = ht(2165);
-     const Gt = new WeakSet;
+     const xr = "https://discord.gg/playbloxd";
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1225-L1226` → after: `L24759-L24791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24759-L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24759-L24791) · [Before (L1225-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1225-L1226)

```diff
-     function et(tt) {
-       return !0 !== tt.pA && !(0, Ut.d)(tt.error)
+     function Vr(rr, Wr) {
+       return "download" === rr ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${rr}Title`,
+         help: `wasmUnsupported:${rr}Help${Wr?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (17 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1230-L1243` → after: `L24795-L24842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24795-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24795-L24842) · [Before (L1230-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1230-L1243)

```diff
-       const pt = tt.asError(),
-         {
-           debugResult: ht
-         } = pt;
-       if (Gt.has(ht) || !et(ht)) return;
-       Gt.add(ht), console.log("Failed to join lobby:", pt.message);
-       const Ut = "timedOut" === ht.gameServerUnreachable;
-       (0, Rt.reportClientError)("matchmake_failed", pt.message, Ut ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Lt.k[pt.code]);
-       const {
-         error: kt
-       } = ht;
-       if (kt instanceof At.s && "default" !== kt.packSource) {
-         const tt = (0, bt.e)("js", "game" === kt.packSource ? "game" : "page", (0, bt.i)(kt));
-         (0, Rt.reportClientError)("texture_pack", kt, tt)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${rr}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
+     }
+ 
+     function Rr(rr, Wr) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Wr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+ ... (32 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1247` → after: `L24846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24846) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1247)

```diff
-   11613: (tt, pt, ht) => {
+   39673: (rr, Wr, or) => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1249` → after: `L24848-L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24848-L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24848-L24851) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1249)

```diff
-       d: () => At,
+       A: () => Nr,
+       E: () => Ur,
+       G: () => zr,
+       J: () => pr,
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1252` → after: `L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24854) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1252)

```diff
-       i: () => kt,
+       h: () => Zr,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1255` → after: `L24857-L24861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24857-L24861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24857-L24861) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1255)

```diff
-       q: () => Tt
+       o: () => Sr,
+       q: () => Kr,
+       t: () => Vr,
+       u: () => Xr,
+       y: () => nr
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1257-L1258` → after: `L24863-L24879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24863-L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24863-L24879) · [Before (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1257-L1258)

```diff
-     var Lt = ht(864),
-       Rt = ht(6550);
+     var mr = or(2280);
+     const xr = [{
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
+     }, {
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
+     }, {
+       numLines: 3,
+       charsPerLine: 7,
+       uiFontSize: 7.5,
+       ingameFontSize: 58
+ ... (1 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1261` → after: `L24882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24882) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1261)

```diff
-       return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
+       return (0, mr.q)(rr.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1264-L1265` → after: `L24885-L24890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24885-L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24885-L24890) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1264-L1265)

```diff
-     function bt(tt) {
-       return "object" === typeof tt && null !== tt ? tt.code : void 0
+     function Zr(rr, Wr) {
+       const {
+         numLines: or,
+         charsPerLine: mr
+       } = xr[Wr];
+       return Lr(rr, or, mr, !1)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1267` → after: `L24892-L24894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24892-L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24892-L24894) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1267)

```diff
-     const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);
+     const dr = 7 / 8,
+       Rr = .25,
+       gr = 8;
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1269-L1270` → after: `L24896-L24900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24896-L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24896-L24900) · [Before (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1269-L1270)

```diff
-     function Gt(tt) {
-       return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
+     function Xr(rr, Wr) {
+       return {
+         width: Math.min(rr, gr) - 2 * Rr,
+         height: Math.min(Wr, gr) - 2 * Rr
+       }
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1274-L1275` → after: `L24903-L24912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24903-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24903-L24912) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1274-L1275)

```diff
-     function kt() {
-       return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function nr(rr, Wr, or) {
+       const mr = Xr(rr, Wr),
+         {
+           numLines: Vr,
+           charsPerLine: Zr
+         } = xr[or];
+       return {
+         numLines: Math.max(1, Math.floor(Vr / dr * mr.height)),
+         charsPerLine: Math.max(1, Math.floor(Zr * mr.width))
+       }
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1278-L1280` → after: `L24915-L24920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24915-L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24915-L24920) · [Before (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1278-L1280)

```diff
-     function mt(tt) {
-       var pt;
-       return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
+     function Sr(rr, Wr, or, mr) {
+       const {
+         numLines: xr,
+         charsPerLine: Vr
+       } = nr(or, mr, Wr);
+       return Lr(rr, xr, Vr, !1)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1284` → after: `L24925-L24934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24925-L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24925-L24934) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1284)

```diff
-       return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+       return rr.slice(0, Er)
+     }
+     const Nr = 512e3,
+       Ur = 64,
+       zr = Nr;
+ 
+     function Dr(rr, Wr) {
+       const or = Math.max(0, zr - Wr),
+         mr = Math.min(Nr, or);
+       return rr.slice(0, mr)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1287-L1290` → after: `L24937-L24979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24937-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24937-L24979) · [Before (L1287-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1287-L1290)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       book: {
+         numLines: 13,
+         charsPerLine: 19,
+         uiFontSize: 1.95
+       },
+       jX: {
+         numLines: 1,
+         charsPerLine: 19,
+         uiFontSize: 1.95
+       },
+       nameTag: {
+         numLines: 1,
+         charsPerLine: 13,
+         uiFontSize: 4.6
+       }
+     };
+ ... (27 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1293` → after: `L24986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24986) · [Before (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1293)

```diff
-   11653: (tt, pt, ht) => {
+   40653: (rr, Wr, or) => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1295` → after: `L24988-L24989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24988-L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24988-L24989) · [Before (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1295)

```diff
-       c: () => bt
+       d: () => Rr,
+       e: () => dr
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1297-L1299` → after: `L24991-L25073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR24991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L24991-L25073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L24991-L25073) · [Before (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1297-L1299)

```diff
-     var Lt = ht(22),
-       Rt = ht(1180),
-       At = ht(97);
+     const mr = {
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       xr = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+ ... (67 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1301-L1303` → after: `L25075-L25088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25075-L25088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25075-L25088) · [Before (L1301-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1301-L1303)

```diff
-     function bt() {
-       const tt = Lt.b.get("clientEscMenuOptions");
-       return Lt.b.get("isTouchScreen") || (0, At.isMobile)() ? (0, Rt.G)(tt) : tt.mouseSensitivity
+     function Rr(rr) {
+       const Wr = [],
+         or = new Set,
+         mr = rr => {
+           if (or.has(rr)) return;
+           const xr = dr[rr];
+           if (xr) {
+             or.add(rr);
+             for (const rr of xr.dependencies) mr(rr);
+             Wr.push(rr)
+           }
+         };
+       for (const xr of rr) mr(xr);
+       return Wr
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1306` → after: `L25091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25091) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1306)

```diff
-   11607: (tt, pt, ht) => {
+   40667: (rr, Wr, or) => {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1309` → after: `L25095-L25101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25095-L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25095-L25101) · [Before (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1309)

```diff
-       e: () => Gt
+       g: () => dr,
+       h: () => Zr,
+       l: () => Vr,
+       o: () => gr,
+       q: () => Xr,
+       u: () => Br,
+       x: () => Er
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1311` → after: `L25103-L25104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25103-L25104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25103-L25104) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1311)

```diff
-     var Lt = ht(432);
+     var mr = or(727);
+     const xr = ["quickjs", "ses"];
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1314-L1327` → after: `L25107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25107) · [Before (L1314-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1314-L1327)

```diff
-       if (!tt.startsWith("{")) return tt;
-       let pt;
-       try {
-         pt = JSON.parse(tt)
-       } catch {
-         return tt
-       }
-       return function(tt) {
-         if (null === (0, Lt.$e)(tt)) return !1;
-         const {
-           params: pt
-         } = tt;
-         return void 0 === pt || "object" === typeof pt && null !== pt && Object.values(pt).every((tt => "string" === typeof tt))
-       }(pt) ? pt : tt
+       return xr.includes(rr)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1333` → after: `L25111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25111) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1333)

```diff
-       return (0, At.w)(bt.f.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
+       return rr === mr.f || rr === mr.h
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1336-L1338` → after: `L25114-L25115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25114-L25115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25114-L25115) · [Before (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1336-L1338)

```diff
-     function Gt(tt) {
-       const pt = Rt(tt);
-       return "string" === typeof pt ? pt : Ut(pt)
+     function dr(rr, Wr) {
+       return rr === mr.f && Wr === mr.h || rr === mr.h && Wr === mr.f
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1342-L1348` → after: `L25119-L25121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25119-L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25119-L25121) · [Before (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1342-L1348)

```diff
-       const pt = Rt(tt);
-       return "string" === typeof pt ? pt : Ut({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: Ut(pt)
-         }
-       })
+       const Wr = mr.h in rr,
+         or = mr.f in rr;
+       return Wr && or ? null : Wr ? mr.h : or ? mr.f : null
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1364-L1365` → after: `L25124-L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25124-L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25124-L25126) · [Before (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1364-L1365)

```diff
-     function Ut(tt) {
-       return tt.code !== Lt.k.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.pA ? null : void 0 !== tt.debugResult.error ? (0, At.h)(tt.debugResult.error) ? "unreachable" : null : tt.message === Lt.m || tt.message === Lt.h ? "noServer" : null
+     function gr(rr, Wr, or) {
+       const mr = `${Wr}/`;
+       return rr.filter((rr => rr.startsWith(mr))).map((rr => [rr, `${or}/${rr.slice(mr.length)}`]))
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1369-L1374` → after: `L25130-L25132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25130-L25132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25130-L25132) · [Before (L1369-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1369-L1374)

```diff
-       return Rt.d.errorWithCode(tt, Lt.k.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== pt && Number.isFinite(pt) ? {
-           retryAfterMs: pt
-         } : {}
-       })
+       let or = 0;
+       for (const [mr, xr] of Object.entries(rr)) mr !== Wr && (or += xr.length);
+       return or
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1378-L1381` → after: `L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25137) · [Before (L1378-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1378-L1381)

```diff
-       return Rt.d.errorWithCode(String(tt), Lt.k.REQUEST_TO_MATCHMAKING, {
-         error: tt,
-         severity: "medium"
-       })
+       return `${nr}${rr}`
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1454` → after: `L25141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25141) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1454)

```diff
-       return bt(tt, pt)
+       return `/node_modules/@plugins/${rr}/${Wr}`
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1457-L1458` → after: `L25144-L25149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25144-L25149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25144-L25149) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1457-L1458)

```diff
-     function Rt(tt, pt) {
-       return bt(At(tt), At(pt))
+     function Br(rr) {
+       if (!rr.startsWith(nr)) return null;
+       const Wr = rr.slice(nr.length);
+       return function(rr) {
+         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(rr)
+       }(Wr) ? Wr : null
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1462-L1472` → after: `L25166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25166) · [Before (L1462-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1462-L1472)

```diff
-       var pt, ht, Lt, Rt, At;
-       return {
-         textureOverrides: null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {},
-         modelOverrides: null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {},
-         skyBoxes: null !== (Lt = tt.skyBoxes) && void 0 !== Lt ? Lt : {},
-         customCss: null !== (Rt = tt.customCss) && void 0 !== Rt ? Rt : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (At = tt.animations) && void 0 !== At ? At : {}
-       }
+       return rr.endsWith(".bloxdschem") && (0, mr.s)(rr.slice(0, -11) + ".ts") && rr.length <= 64
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1475-L1481` → after: `L25169-L25170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25169-L25170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25169-L25170) · [Before (L1475-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1475-L1481)

```diff
-     function bt(tt, pt) {
-       if (tt === pt) return !0;
-       if ("object" !== typeof tt || "object" !== typeof pt || null === tt || null === pt || Array.isArray(tt) !== Array.isArray(pt)) return !1;
-       const ht = tt,
-         Lt = pt,
-         Rt = Object.keys(ht);
-       return Rt.length === Object.keys(Lt).length && Rt.every((tt => Object.prototype.hasOwnProperty.call(Lt, tt) && bt(ht[tt], Lt[tt])))
+     function Rr(rr) {
+       return Object.fromEntries(Object.keys(rr).map((rr => [rr, Vr])))
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L1483-L1486` → after: `L25172-L25192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L25172-L25192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/138.js#L25172-L25192) · [Before (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/138.js#L1483-L1486)

```diff
-     ht.d(pt, {
-       b: () => Rt,
-       f: () => Lt
-     })
+   },
+   12628: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   20773: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   22783: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   22788: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   22795: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
+   },
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139, 140];
+ export const ids = [139];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L4)

```diff
-   7316: (tt, pt, ht) => {
+   37084: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L6-L7)

```diff
-       e: () => bt,
-       f: () => At
+       c: () => Rr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L9-L22` → after: `L8-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L8-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L8-L95) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L22)

```diff
-     var Lt = ht(1429),
-       Rt = ht(1823);
-     async function At(tt, pt) {
-       try {
-         return await Rt.d.getGame(tt, pt, !0)
-       } catch (ht) {
-         if ((0, Rt.g)(ht)) throw ht;
-         return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
-       }
-     }
-     async function bt(tt) {
-       const pt = await fetch(`${Lt.clientSideServerUrls.s3Url}/${tt}`, {
-         headers: {
-           Accept: "application/json"
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(68),
+       Zr = or(6318),
+       dr = or(1425);
+ 
+     function Rr(rr) {
+       let {
+         locked: Wr,
+         children: or
+       } = rr;
+       const mr = (0, Vr.useRef)(null),
+         Rr = (0, Zr.g)(mr, "y");
+       return (0, dr.jsx)("div", {
+         ref: mr,
+         className: xr()("CreateCustomLobbyBody", {
+ ... (72 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L25-L27` → after: `L98-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L98-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L98-L167) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L25-L27)

```diff
-       if (404 === pt.status || 403 === pt.status) return null;
-       if (!pt.ok) throw new Error(`Failed to download the texture pack (${pt.status})`);
-       return await pt.json()
+       return (0, Br.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, Br.jsx)("div", {
+           className: "CreateCustomLobbyTitleContainer",
+           children: (0, Br.jsx)("div", {
+             className: "CreateCustomLobbyTitle",
+             children: Dr("homePage:myWorld")
+           })
+         }), (0, Br.jsx)(Rr.c, {
+           locked: Lr,
+           children: (0, Br.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, Br.jsx)(Sr.d, {
+               value: pr.defaultGamemode,
+               onChange: rr => {
+                 (0, mr.w)(rr) && rr !== pr.defaultGamemode && ((0, Er.q)({
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L30` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L170) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L30)

```diff
-   11648: (tt, pt, ht) => {
+   7139: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L32-L36` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L172) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L32-L36)

```diff
-       c: () => Tt,
-       f: () => Gt,
-       g: () => et,
-       k: () => mt,
-       o: () => Ot
+       c: () => gr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L38-L69` → after: `L174-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L174-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L174-L268) · [Before (L38-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L38-L69)

```diff
-     var Lt = ht(707),
-       Rt = ht(1452),
-       At = ht(2213);
-     const bt = 5e3;
- 
-     function Ut(tt) {
-       return tt.code !== Lt.k.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.pA ? null : void 0 !== tt.debugResult.error ? (0, At.h)(tt.debugResult.error) ? "unreachable" : null : tt.message === Lt.m || tt.message === Lt.h ? "noServer" : null
-     }
- 
-     function Gt(tt, pt) {
-       return Rt.d.errorWithCode(tt, Lt.k.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== pt && Number.isFinite(pt) ? {
-           retryAfterMs: pt
-         } : {}
-       })
- ... (16 more removed lines; see GitHub link above)
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(6364),
+       Zr = or(1329),
+       dr = or(1425);
+     const Rr = [...Vr.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function gr(rr) {
+       const {
+         disabled: Wr,
+         hideWrapper: or
+       } = rr, {
+         t: mr
+       } = (0, Zr.v)(), gr = rr.advancedMode ? Rr.map((Wr => [Wr, rr.callbacks[Wr]])) : Vr.m.map((Wr => [Wr, rr.callbacks[Wr]])), nr = (0, dr.jsx)("div", {
+         className: xr()("PluginsGrid", {
+           SectionBody: !or
+ ... (79 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L71-L121` → after: `L270-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L270-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L270-L306) · [Before (L71-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L71-L121)

```diff
-       async waitToAskAgain(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const ht = function(tt, pt) {
-             let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const Lt = Math.min(Math.max(tt * 2 ** pt, 2e3), 15e3);
-             return Math.round(Lt * (.75 + .5 * ht()))
-           }(tt, null === pt ? this.restartWaits : this.transientWaits),
-           Lt = performance.now();
-         let Rt;
-         return null === pt ? (this.deadline ??= Lt + 18e4, Rt = this.deadline) : (this.transientDeadline ??= pt + 6e4, Rt = this.transientDeadline), Lt + ht > Rt ? "over" : (null === pt ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
-           function(tt, pt) {
-             if (pt.aborted) return Promise.resolve(!1);
-             return new Promise((ht => {
-               const Lt = () => {
-                   clearTimeout(Rt), ht(!1)
- ... (35 more removed lines; see GitHub link above)
+   },
+   37081: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => gr,
+       g: () => Xr
+     });
+     or(68);
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(6364),
+       Zr = or(412),
+       dr = or(1329),
+       Rr = or(1425);
+ 
+     function gr(rr) {
+       let {
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L123-L128` → after: `L308-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L308-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L308-L357) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L123-L128)

```diff
-             at: Lt.at,
-             askedAt: Lt.askedAt
-           }
-         }
-         At ||= null !== mt, Lt = await pt("unreachable" === mt)
-       }
+             disabled: gr,
+             onClick: () => {
+               or(rr)
+             },
+             style: {
+               "--background-image": `url(${Zr.v[rr]})`
+             },
+             children: Zr.s[rr]
+           }, rr) : null))
+         })]
+       })
+     }
+ 
+     function Xr(rr) {
+       let {
+         mapTypes: Wr,
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L131-L249` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/139.js#L360-L361) · [Before (L131-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/139.js#L131-L249)

```diff
-   45709: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       gamePackSource: () => Rt
-     });
-     var Lt = ht(7316);
- 
-     function Rt(tt) {
-       return {
-         packKey: async pt => (await (0, Lt.f)(tt, pt)).customTexturePackKey,
-         fetchPack: Lt.e
-       }
-     }
-   },
-   58737: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       fetchGuestContext: () => rt,
- ... (103 more removed lines; see GitHub link above)
+   7133: () => {},
+   37071: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/140.js#L4)

```diff
-   7316: (tt, pt, ht) => {
+   37084: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/140.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/140.js#L6-L7)

```diff
-       e: () => bt,
-       f: () => At
+       c: () => Rr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L9-L16` → after: `L8-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L8-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/140.js#L8-L302) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/140.js#L9-L16)

```diff
-     var Lt = ht(1429),
-       Rt = ht(1823);
-     async function At(tt, pt) {
-       try {
-         return await Rt.d.getGame(tt, pt, !0)
-       } catch (ht) {
-         if ((0, Rt.g)(ht)) throw ht;
-         return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(68),
+       Zr = or(6318),
+       dr = or(1425);
+ 
+     function Rr(rr) {
+       let {
+         locked: Wr,
+         children: or
+       } = rr;
+       const mr = (0, Vr.useRef)(null),
+         Rr = (0, Zr.g)(mr, "y");
+       return (0, dr.jsx)("div", {
+         ref: mr,
+         className: xr()("CreateCustomLobbyBody", {
+ ... (279 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L30-L32` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/140.js#L305-L308) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/140.js#L30-L32)

```diff
-   45709: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       gamePackSource: () => Rt
+   37081: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => gr,
+       g: () => Xr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L34-L42` → after: `L310-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L310-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/140.js#L310-L395) · [Before (L34-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/140.js#L34-L42)

```diff
-     var Lt = ht(7316);
- 
-     function Rt(tt) {
-       return {
-         packKey: async pt => (await (0, Lt.f)(tt, pt)).customTexturePackKey,
-         fetchPack: Lt.e
-       }
-     }
-   }
+     or(68);
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(6364),
+       Zr = or(412),
+       dr = or(1329),
+       Rr = or(1425);
+ 
+     function gr(rr) {
+       let {
+         value: Wr,
+         onChange: or,
+         showAll: mr,
+         disabled: gr = !1
+       } = rr;
+       const {
+ ... (70 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L19) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   7327: (tt, pt, ht) => {
+   7188: (rr, Wr) => {
+     Wr.d = function(rr, Wr) {
+       if (rr && Wr) {
+         var or = Array.isArray(Wr) ? Wr : Wr.split(","),
+           mr = rr.name || "",
+           xr = (rr.type || "").toLowerCase(),
+           Vr = xr.replace(/\/.*$/, "");
+         return or.some((function(rr) {
+           var Wr = rr.trim().toLowerCase();
+           return "." === Wr.charAt(0) ? mr.toLowerCase().endsWith(Wr) : Wr.endsWith("/*") ? Vr === Wr.replace(/\/.*$/, "") : xr === Wr
+         }))
+       }
+       return !0
+     }
+   },
+   7172: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L6-L9` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L21) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L6-L9)

```diff
-       c: () => rt,
-       g: () => It,
-       j: () => ft,
-       n: () => ot
+       e: () => EW
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L11-L21` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L23-L25) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L11-L21)

```diff
-     var Lt = ht(64),
-       Rt = ht(7332),
-       At = ht(6176),
-       bt = ht(1646),
-       Ut = ht(4587),
-       Gt = ht(1330),
-       et = ht.n(Gt),
-       kt = ht(1631),
-       mt = ht(2169),
-       Tt = ht(7347),
-       Ot = ht(1504);
+     var mr = or(68),
+       xr = or(7174),
+       Vr = or.n(xr);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L23-L41` → after: `L27-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L27-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L27-L60) · [Before (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L23-L41)

```diff
-     function rt(tt) {
-       let {
-         label: pt,
-         onClick: ht,
-         checked: Lt,
-         circleInfoText: Rt,
-         className: Ut,
-         disabled: Gt,
-         note: kt
-       } = tt;
-       return (0, Ot.jsxs)("div", {
-         "aria-disabled": Gt || void 0,
-         "data-pad-focusable": !0,
-         className: et()("SettingBox CheckboxContainer", {
-           [Ut]: Ut,
-           SettingBoxDisabled: Gt
- ... (3 more removed lines; see GitHub link above)
+     function Zr(rr, Wr, or, mr) {
+       return new(or || (or = Promise))((function(xr, Vr) {
+         function Zr(rr) {
+           try {
+             Rr(mr.next(rr))
+           } catch (Wr) {
+             Vr(Wr)
+           }
+         }
+ 
+         function dr(rr) {
+           try {
+             Rr(mr.throw(rr))
+           } catch (Wr) {
+             Vr(Wr)
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L43-L67` → after: `L62-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L62-L128) · [Before (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L43-L67)

```diff
-         children: [(0, Ot.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, Ot.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, Ot.jsx)(At.d, {
-               className: "SettingsCheckbox",
-               checked: Lt,
-               disabled: Gt,
-               onChange: () => {}
-             })
-           }), (0, Ot.jsxs)("div", {
-             className: "CheckboxText",
-             children: [pt, Rt && (0, Ot.jsx)("span", {
-               onClick: tt => tt.stopPropagation(),
-               children: (0, Ot.jsx)(bt.c, {
-                 className: "SettingsTextInputCircleInfo",
- ... (9 more removed lines; see GitHub link above)
+         trys: [],
+         ops: []
+       };
+       return Vr = {
+         next: dr(0),
+         throw: dr(1),
+         return: dr(2)
+       }, "function" === typeof Symbol && (Vr[Symbol.iterator] = function() {
+         return this
+       }), Vr;
+ 
+       function dr(dr) {
+         return function(Rr) {
+           return function(dr) {
+             if (or) throw new TypeError("Generator is already executing.");
+             for (; Vr && (Vr = 0, dr[0] && (Zr = 0)), Zr;) try {
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L70-L121` → after: `L132-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L132-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L132-L250) · [Before (L70-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L70-L121)

```diff
-     function ft(tt) {
-       let {
-         name: pt,
-         onChange: ht,
-         min: Rt,
-         max: At,
-         step: Ut,
-         initValue: Gt,
-         circleInfoText: kt,
-         format: mt,
-         formatLabel: Tt = mt,
-         className: rt,
-         padStep: ft,
-         disabled: Kt = !1,
-         selectableMax: it,
-         cappedNote: ot,
- ... (36 more removed lines; see GitHub link above)
+     function Rr(rr, Wr) {
+       var or = "function" === typeof Symbol && rr[Symbol.iterator];
+       if (!or) return rr;
+       var mr, xr, Vr = or.call(rr),
+         Zr = [];
+       try {
+         for (;
+           (void 0 === Wr || Wr-- > 0) && !(mr = Vr.next()).done;) Zr.push(mr.value)
+       } catch (dr) {
+         xr = {
+           error: dr
+         }
+       } finally {
+         try {
+           mr && !mr.done && (or = Vr.return) && or.call(Vr)
+         } finally {
+ ... (103 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L123-L136` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L252-L254) · [Before (L123-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L123-L136)

```diff
-             min: Rt,
-             max: At,
-             step: Ut,
-             onChange: tt => {
-               if (Xt && tt > it && lt(!0), Xt && tt >= it && Dt === it) return;
-               const pt = Xt ? Math.min(tt, it) : tt;
-               Xt && pt < it && lt(!1), Ct.current = pt, Mt(pt), ht(pt)
-             },
-             onChangeComplete: Yt && (() => {
-               Yt(Ct.current)
-             }),
-             format: mt,
-             padStep: ft,
-             disabled: Kt
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L138-L142` → after: `L256-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L256-L268) · [Before (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L138-L142)

```diff
-         }), dt && (0, Ot.jsx)("div", {
-           className: "SettingNote",
-           children: dt
-         })]
-       })
+         }
+         return rr
+       }(rr);
+       if ("string" !== typeof or.path) {
+         var mr = rr.webkitRelativePath;
+         Object.defineProperty(or, "path", {
+           value: "string" === typeof Wr ? Wr : "string" === typeof mr && mr.length > 0 ? mr : rr.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
+       }
+       return or
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L144` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L270) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L144)

```diff
-     const Kt = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
+     var Sr = [".DS_Store", "Thumbs.db"];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L147-L148` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L273) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L147-L148)

```diff
-       var pt;
-       return (null !== (pt = String(tt).split(".")[1]) && void 0 !== pt ? pt : "").length
+       return "object" === typeof rr && null !== rr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L152-L267` → after: `L277-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L277-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L277-L293) · [Before (L152-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L152-L267)

```diff
-       let {
-         value: pt,
-         min: ht,
-         max: At,
-         step: bt,
-         onChange: Ut,
-         orientation: Gt,
-         reverse: et,
-         setIsChanging: kt,
-         tooltip: mt,
-         labels: rt,
-         handleLabel: ft,
-         format: qt,
-         onChangeStart: ot,
-         onChangeComplete: It,
-         padStep: Qt,
- ... (100 more removed lines; see GitHub link above)
+       return Dr(rr.target.files).map((function(rr) {
+         return nr(rr)
+       }))
+     }
+ 
+     function Nr(rr) {
+       return Zr(this, void 0, void 0, (function() {
+         return dr(this, (function(Wr) {
+           switch (Wr.label) {
+             case 0:
+               return [4, Promise.all(rr.map((function(rr) {
+                 return rr.getFile()
+               })))];
+             case 1:
+               return [2, Wr.sent().map((function(rr) {
+                 return nr(rr)
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L269-L270` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L295-L296) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L269-L270)

```diff
-         })
-       })
+         }))
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L272-L281` → after: `L298-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L298-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L298-L316) · [Before (L272-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L272-L281)

```diff
-     async function ot() {
-       const tt = kt.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await tt.getResult() && (0, mt.reloadBloxd)()
+ 
+     function Ur(rr, Wr) {
+       return Zr(this, void 0, void 0, (function() {
+         var or;
+         return dr(this, (function(mr) {
+           switch (mr.label) {
+             case 0:
+               return rr.items ? (or = Dr(rr.items).filter((function(rr) {
+                 return "file" === rr.kind
+               })), "drop" !== Wr ? [2, or] : [4, Promise.all(or.map(pr))]) : [3, 2];
+             case 1:
+               return [2, zr(Kr(mr.sent()))];
+             case 2:
+               return [2, zr(Dr(rr.files).map((function(rr) {
+                 return nr(rr)
+               })))]
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L285-L306` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L320-L322) · [Before (L285-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L285-L306)

```diff
-       let {
-         label: pt,
-         options: ht,
-         value: Lt,
-         onChange: Rt,
-         circleInfoText: At
-       } = tt;
-       return (0, Ot.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, Ot.jsxs)("div", {
-           className: "SliderText",
-           children: [pt, At && (0, Ot.jsx)(bt.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: At
-           })]
-         }), (0, Ot.jsx)(Ut.c, {
- ... (6 more removed lines; see GitHub link above)
+       return rr.filter((function(rr) {
+         return -1 === Sr.indexOf(rr.name)
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L343-L367` → after: `L326-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L326-L329) · [Before (L343-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L343-L367)

```diff
-       let {
-         details: pt,
-         owner: ht,
-         onChanged: Rt
-       } = tt;
-       const {
-         t: bt
-       } = (0, It.A)(), Ut = (0, kt.useNavigatePreserveSearch)(), {
-         userContext: Gt
-       } = (0, it.d)(), [Tt, Ot] = (0, Lt.useState)(!1), [rt, ft] = (0, Lt.useState)(null), [Kt, ot] = (0, Lt.useState)(!1), {
-         packId: Qt,
-         name: Yt,
-         description: Xt,
-         live: st
-       } = pt;
-       async function dt(tt) {
- ... (9 more removed lines; see GitHub link above)
+       if (null === rr) return [];
+       for (var Wr = [], or = 0; or < rr.length; or++) {
+         var mr = rr[or];
+         Wr.push(mr)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L369-L503` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L331) · [Before (L369-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L369-L503)

```diff
-       const Wt = (0, Ct.t)(Gt);
-       return (0, jt.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, jt.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
-           children: bt("general:manage")
-         }), (0, Ct.R)(ht, !(null === st || void 0 === st || !st.renderId), Date.now(), bt).map((tt => (0, jt.jsxs)("div", {
-           className: Bt()("ShaderPackOwnerNotice", {
-             Warning: "warning" === tt.tone
-           }),
-           children: [(0, jt.jsx)(Dt.e, {
-             name: "warning" === tt.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, jt.jsxs)("div", {
-             children: [tt.text, tt.detail && (0, jt.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
-               children: tt.detail
- ... (119 more removed lines; see GitHub link above)
+       return Wr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L515-L588` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L335-L337) · [Before (L515-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L515-L588)

```diff
-       let {
-         item: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, It.A)(), [Rt] = (0, gt.h)(), [bt, Ut] = (0, Lt.useState)(Rt), [Gt, et] = (0, Lt.useState)(!1), [kt, mt] = (0, Lt.useState)(!1), {
-         s3Url: Tt
-       } = Pt.clientSideServerUrls, {
-         width: Ot,
-         height: rt
-       } = At.t.large, ft = (0, At.u)(Tt, pt, bt, "large"), {
-         renderVersion: Kt
-       } = pt;
-       return (0, jt.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, jt.jsx)(nt.e, {
- ... (58 more removed lines; see GitHub link above)
+       if ("function" !== typeof rr.webkitGetAsEntry) return Lr(rr);
+       var Wr = rr.webkitGetAsEntry();
+       return Wr && Wr.isDirectory ? Qr(Wr) : Lr(rr)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L592-L622` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L341-L343) · [Before (L592-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L592-L622)

```diff
-       let {
-         fullUrl: pt,
-         largeUrl: ht,
-         alt: Rt,
-         onClose: At
-       } = tt;
-       const bt = (0, Lt.useRef)(null);
-       return (0, Wt.q)("popup", bt, At), (0, Lt.useEffect)((() => {
-         function tt(tt) {
-           "Escape" === tt.key && (tt.stopPropagation(), At())
-         }
-         return window.addEventListener("keydown", tt, !0), () => {
-           window.removeEventListener("keydown", tt, !0)
-         }
-       }), [At]), (0, st.createPortal)((0, jt.jsxs)("div", {
-         ref: bt,
- ... (15 more removed lines; see GitHub link above)
+       return rr.reduce((function(rr, Wr) {
+         return gr(gr([], Rr(rr), !1), Rr(Array.isArray(Wr) ? Kr(Wr) : [Wr]), !1)
+       }), [])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L627-L637` → after: `L347-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L347-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L347-L351) · [Before (L627-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L627-L637)

```diff
-       let {
-         item: pt,
-         packUrl: ht,
-         baselineUrl: Rt
-       } = tt;
-       const {
-         t: bt
-       } = (0, It.A)(), [Ut, Gt] = (0, Lt.useState)(50), et = (0, Lt.useRef)(!1), kt = (0, Lt.useRef)(null), {
-         width: mt,
-         height: Tt
-       } = At.t.large;
+       var Wr = rr.getAsFile();
+       if (!Wr) return Promise.reject("".concat(rr, " is not a File"));
+       var or = nr(Wr);
+       return Promise.resolve(or)
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L639-L640` → after: `L353-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L353-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L353-L429) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L639-L640)

```diff
-       function Ot(tt) {
-         Gt((pt => (0, dt.c)(pt + tt, 0, 100)))
+     function lr(rr) {
+       return Zr(this, void 0, void 0, (function() {
+         return dr(this, (function(Wr) {
+           return [2, rr.isDirectory ? Qr(rr) : Fr(rr)]
+         }))
+       }))
+     }
+ 
+     function Qr(rr) {
+       var Wr = rr.createReader();
+       return new Promise((function(rr, or) {
+         var mr = [];
+         ! function xr() {
+           var Vr = this;
+           Wr.readEntries((function(Wr) {
+             return Zr(Vr, void 0, void 0, (function() {
+ ... (61 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L643-L645` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L434-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L434-L441) · [Before (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L643-L645)

```diff
-       function rt(tt) {
-         const pt = tt.currentTarget.getBoundingClientRect();
-         Gt((0, dt.c)((tt.clientX - pt.left) / pt.width * 100, 0, 100))
+     function fr(rr) {
+       for (var Wr = 1; Wr < arguments.length; Wr++) {
+         var or = null != arguments[Wr] ? arguments[Wr] : {};
+         Wr % 2 ? Ar(Object(or), !0).forEach((function(Wr) {
+           wr(rr, Wr, or[Wr])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Ar(Object(or)).forEach((function(Wr) {
+           Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L647-L693` → after: `L443-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L443-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L443-L472) · [Before (L647-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L647-L693)

```diff
-       return (0, ut.f)(kt, {
-         adjust: tt => {
-           Ot(tt * yt)
-         },
-         setFraction: tt => {
-           Gt(100 * tt)
-         },
-         endDrag: () => {}
-       }), (0, jt.jsxs)("div", {
-         ref: kt,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
-         "data-pad-focusable": "",
-         role: "slider",
-         tabIndex: 0,
-         "aria-label": bt("shaderPackListing:compare"),
- ... (31 more removed lines; see GitHub link above)
+       return rr
+     }
+ 
+     function wr(rr, Wr, or) {
+       return Wr in rr ? Object.defineProperty(rr, Wr, {
+         value: or,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : rr[Wr] = or, rr
+     }
+ 
+     function Or(rr, Wr) {
+       return function(rr) {
+         if (Array.isArray(rr)) return rr
+       }(rr) || function(rr, Wr) {
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L695-L708` → after: `L474-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L474-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L474-L478) · [Before (L695-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L695-L708)

```diff
-         }), (0, jt.jsx)("div", {
-           className: "ShaderPackCompareLine"
-         }), (0, jt.jsx)("img", {
-           className: "ShaderPackComparePack",
-           src: ht,
-           width: mt,
-           height: Tt,
-           alt: "",
-           draggable: !1
-         }), (0, jt.jsx)(Ft.e, {
-           item: pt,
-           className: "ShaderPackCompareNotice"
-         })]
-       })
+         }
+         return Vr
+       }(rr, Wr) || kr(rr, Wr) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L711-L725` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L481-L486) · [Before (L711-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L711-L725)

```diff
-     function wt(tt) {
-       let {
-         side: pt,
-         onClick: ht,
-         children: Lt
-       } = tt;
-       return (0, jt.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${pt}`,
-         onClick: ht,
-         children: (0, jt.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: Lt
-         })
-       })
+     function kr(rr, Wr) {
+       if (rr) {
+         if ("string" === typeof rr) return hr(rr, Wr);
+         var or = Object.prototype.toString.call(rr).slice(8, -1);
+         return "Object" === or && rr.constructor && (or = rr.constructor.name), "Map" === or || "Set" === or ? Array.from(rr) : "Arguments" === or || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(or) ? hr(rr, Wr) : void 0
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L740-L754` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L489-L503) · [Before (L740-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L740-L754)

```diff
-     function Et(tt) {
-       const {
-         userContext: pt
-       } = (0, it.d)(), [Rt, At] = (0, Lt.useState)(null), [bt, Ut] = (0, Lt.useState)(!1), [Gt, et] = (0, Lt.useState)(!1), [kt, mt] = (0, Lt.useState)(null), Tt = null === tt || void 0 === tt ? void 0 : tt.packId, Ot = null === tt || void 0 === tt ? void 0 : tt.sourceHash;
-       return (0, Lt.useEffect)((() => {
-         if (Ut(!1), mt(null), void 0 === Tt) return;
-         let tt = !1;
-         return Promise.all([(0, ot.hasUsableWebGpuAdapter)(), (0, ct.d)()]).then((pt => {
-           let [ht, Lt] = pt;
-           var Rt;
-           tt || (At(ht), Ut((null === Lt || void 0 === Lt || null === (Rt = Lt.listing) || void 0 === Rt ? void 0 : Rt.packId) === Tt && Lt.listing.sourceHash === Ot))
-         })).catch((pt => {
-           console.error("Failed to check whether this shader pack can be used", pt), tt || At(!1)
-         })), () => {
-           tt = !0
+     function hr(rr, Wr) {
+       (null == Wr || Wr > rr.length) && (Wr = rr.length);
+       for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
+       return mr
+     }
+     var cr = "file-invalid-type",
+       br = "file-too-large",
+       Gr = "file-too-small",
+       tr = "too-many-files",
+       er = function(rr) {
+         rr = Array.isArray(rr) && 1 === rr.length ? rr[0] : rr;
+         var Wr = Array.isArray(rr) ? "one of ".concat(rr.join(", ")) : rr;
+         return {
+           code: cr,
+           message: "File type must be ".concat(Wr)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L756-L783` → after: `L505-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L505-L509) · [Before (L756-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L756-L783)

```diff
-       }), [Tt, Ot]), {
-         webGpuUsable: Rt,
-         inUse: bt,
-         busy: Gt,
-         errorKey: kt,
-         use: () => {
-           null !== tt && async function(tt) {
-             et(!0), mt(null);
-             try {
-               const {
-                 installListedShaderPack: Lt
-               } = await Promise.all([ht.e(101), ht.e(163), ht.e(161), ht.e(341)]).then((() => ht(45343))), Rt = await Lt({
-                 packId: tt.packId,
-                 sourceHash: tt.sourceHash,
-                 name: tt.name,
-                 ownerName: tt.ownerName,
- ... (12 more removed lines; see GitHub link above)
+       },
+       Ir = function(rr) {
+         return {
+           code: br,
+           message: "File is larger than ".concat(rr, " ").concat(1 === rr ? "byte" : "bytes")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L785` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L511-L536) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L785)

```diff
-       }
+       },
+       vr = function(rr) {
+         return {
+           code: Gr,
+           message: "File is smaller than ".concat(rr, " ").concat(1 === rr ? "byte" : "bytes")
+         }
+       },
+       Mr = {
+         code: tr,
+         message: "Too many files"
+       };
+ 
+     function Jr(rr, Wr) {
+       var or = "application/x-moz-file" === rr.type || (0, ar.d)(rr, Wr);
+       return [or, or ? null : er(Wr)]
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L789-L820` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L540) · [Before (L789-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L789-L820)

```diff
-       let {
-         packUse: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, It.A)(), {
-         webGpuUsable: Lt,
-         inUse: Rt,
-         busy: At,
-         errorKey: bt,
-         use: Ut
-       } = pt, Gt = (0, Vt.e)(), et = Rt && !Gt;
-       return (0, jt.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, jt.jsxs)(mt.m, {
-           disabled: !0 !== Lt || Rt || Gt,
- ... (16 more removed lines; see GitHub link above)
+       return void 0 !== rr && null !== rr
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L823-L832` → after: `L543-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L543-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L543-L545) · [Before (L823-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L823-L832)

```diff
-     function Jt() {
-       var tt;
-       const {
-         t: pt
-       } = (0, It.A)(), ht = (0, kt.useNavigatePreserveSearch)(), {
-         packId: At
-       } = (0, Rt.w)(), {
-         userContext: bt,
-         isUserContextUpdating: Ut
-       } = (0, it.d)(), [Tt, rt] = (0, Lt.useState)(null), [ft, ot] = (0, Lt.useState)(null), [Qt, Yt] = (0, Lt.useState)(0), Bt = (0, Lt.useRef)(0);
+     function ur(rr) {
+       return "function" === typeof rr.isPropagationStopped ? rr.isPropagationStopped() : "undefined" !== typeof rr.cancelBubble && rr.cancelBubble
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L834-L845` → after: `L547-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L547-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L547-L562) · [Before (L834-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L834-L845)

```diff
-       function Dt() {
-         var tt;
-         null !== (tt = (0, kt.getPreviousLocation)()) && void 0 !== tt && tt.startsWith(Ct.Q) ? ht(-1) : ht(Ct.Q)
-       }(0, Kt.c)(Dt), (0, gt.e)(), (0, Lt.useEffect)((() => {
-         if (Ut || void 0 === At) return;
-         const tt = ++Bt.current;
-         ot(null), qt.d.getShaderPack(bt, At).then((pt => {
-           Bt.current === tt && rt(pt)
-         })).catch((pt => {
-           Bt.current === tt && (console.error("Failed to get the shader pack", pt), rt(null), ot({
-             error: pt
-           }))
+     function Tr(rr) {
+       return rr.dataTransfer ? Array.prototype.some.call(rr.dataTransfer.types, (function(rr) {
+         return "Files" === rr || "application/x-moz-file" === rr
+       })) : !!rr.target && !!rr.target.files
+     }
+ 
+     function Yr(rr) {
+       rr.preventDefault()
+     }
+ 
+     function sr() {
+       for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+       return function(rr) {
+         for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
+         return Wr.some((function(Wr) {
+           return !ur(rr) && Wr && Wr.apply(void 0, [rr].concat(mr)), ur(rr)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L847-L896` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L564) · [Before (L847-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L847-L896)

```diff
-       }), [At, bt, Ut, Qt]);
-       const Mt = () => {
-           Yt((tt => tt + 1))
-         },
-         lt = (null === Tt || void 0 === Tt ? void 0 : Tt.packId) === At ? Tt : null,
-         st = (0, gt.i)(),
-         dt = Et(null !== (tt = null === lt || void 0 === lt ? void 0 : lt.live) && void 0 !== tt ? tt : null),
-         Wt = null !== lt && void 0 !== lt && lt.live ? (0, jt.jsx)(tp, {
-           item: lt.live,
-           favourites: st,
-           packUse: dt
-         }) : null;
-       return (0, jt.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== lt && (0, jt.jsx)(Ot.e, {
-           meta: (0, Gt.Z)(lt.name)
- ... (34 more removed lines; see GitHub link above)
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L900-L918` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L568) · [Before (L900-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L900-L918)

```diff
-       let {
-         item: pt,
-         favourites: ht,
-         packUse: Lt
-       } = tt;
-       const Rt = ht.isFavourite(pt.packId);
-       return (0, jt.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [ot.featureFlags.settings.canUseShaderPacks && (0, jt.jsx)(St, {
-           packUse: Lt
-         }), (0, jt.jsx)(mt.v, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             ht.toggle(pt.packId)
-           },
-           isLiked: !0 === Rt,
- ... (3 more removed lines; see GitHub link above)
+       return "audio/*" === rr || "video/*" === rr || "image/*" === rr || "text/*" === rr || /\w+\/[-+.\w]+/g.test(rr)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L922-L1010` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L572) · [Before (L922-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L922-L1010)

```diff
-       let {
-         item: pt,
-         ownerPreview: ht,
-         bloxdhubSlug: Lt,
-         actions: Rt
-       } = tt;
-       const {
-         t: Ut
-       } = (0, It.A)(), Gt = (0, ft.m)(), et = null === Lt ? null : (0, At.c)(Lt);
-       return (0, jt.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [pt.description && (0, jt.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: pt.description
-         }), (0, jt.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (73 more removed lines; see GitHub link above)
+       return /^.*\.[\w]+$/.test(rr)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1014-L1028` → after: `L580-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L580-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L580-L619) · [Before (L1014-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1014-L1028)

```diff
-       let {
-         label: pt,
-         time: ht,
-         now: Lt
-       } = tt;
-       const {
-         t: Rt,
-         selectedLanguage: At
-       } = (0, It.A)(), bt = new Date(ht);
-       let Gt = bt.toLocaleDateString();
-       if (Lt - ht <= 30 * Ut.g) {
-         const tt = (0, It.p)(At.code, "shaderPackListing:timeAgo");
-         Gt = Rt("shaderPackListing:timeAgo", {
-           time: (0, Ut.ib)(tt, ht, Lt)
-         })
+       return function(rr) {
+         if (Array.isArray(rr)) return VW(rr)
+       }(rr) || function(rr) {
+         if ("undefined" !== typeof Symbol && null != rr[Symbol.iterator] || null != rr["@@iterator"]) return Array.from(rr)
+       }(rr) || xW(rr) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function mW(rr, Wr) {
+       return function(rr) {
+         if (Array.isArray(rr)) return rr
+       }(rr) || function(rr, Wr) {
+         var or = null == rr ? null : "undefined" !== typeof Symbol && rr[Symbol.iterator] || rr["@@iterator"];
+         if (null == or) return;
+         var mr, xr, Vr = [],
+ ... (24 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1051-L1064` → after: `L623-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L623-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L623-L637) · [Before (L1051-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1051-L1064)

```diff
-     function Ut(tt) {
-       let {
-         item: pt,
-         className: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, At.A)();
-       return null === pt.renderId || pt.previewsOutdated ? (0, bt.jsx)("div", {
-         className: Rt()("ShaderPackPreviewsNotice", ht),
-         children: (0, bt.jsx)("span", {
-           children: Lt(null === pt.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+     function VW(rr, Wr) {
+       (null == Wr || Wr > rr.length) && (Wr = rr.length);
+       for (var or = 0, mr = new Array(Wr); or < Wr; or++) mr[or] = rr[or];
+       return mr
+     }
+ 
+     function ZW(rr, Wr) {
+       var or = Object.keys(rr);
+       if (Object.getOwnPropertySymbols) {
+         var mr = Object.getOwnPropertySymbols(rr);
+         Wr && (mr = mr.filter((function(Wr) {
+           return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
+         }))), or.push.apply(or, mr)
+       }
+       return or
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1079-L1109` → after: `L641-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L641-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L641-L646) · [Before (L1079-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1079-L1109)

```diff
-       let {
-         selected: pt,
-         onSelect: ht,
-         imageUrl: Lt
-       } = tt;
-       const {
-         t: et
-       } = (0, bt.A)();
-       return (0, Gt.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: At.F.map((tt => {
-           const At = Lt(tt);
-           return (0, Gt.jsxs)("button", {
-             type: "button",
-             "aria-pressed": tt === pt,
-             className: Rt()("ShaderPackViewOption", {
- ... (15 more removed lines; see GitHub link above)
+       for (var Wr = 1; Wr < arguments.length; Wr++) {
+         var or = null != arguments[Wr] ? arguments[Wr] : {};
+         Wr % 2 ? ZW(Object(or), !0).forEach((function(Wr) {
+           RW(rr, Wr, or[Wr])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : ZW(Object(or)).forEach((function(Wr) {
+           Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1111` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L648-L649) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1111)

```diff
-       })
+       }
+       return rr
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1113-L1124` → after: `L651-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L651-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L651-L701) · [Before (L1113-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1113-L1124)

```diff
-   },
-   7347: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => At,
-       f: () => bt
-     });
-     var Lt = ht(64);
-     const Rt = new WeakMap,
-       At = tt => {
-         var pt;
-         const ht = tt.closest("[data-pad-slider]");
-         return ht && null !== (pt = Rt.get(ht)) && void 0 !== pt ? pt : null
+ 
+     function RW(rr, Wr, or) {
+       return Wr in rr ? Object.defineProperty(rr, Wr, {
+         value: or,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : rr[Wr] = or, rr
+     }
+ 
+     function gW(rr, Wr) {
+       if (null == rr) return {};
+       var or, mr, xr = function(rr, Wr) {
+         if (null == rr) return {};
+         var or, mr, xr = {},
+           Vr = Object.keys(rr);
+ ... (35 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1126-L1139` → after: `L703-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L703-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L703-L886) · [Before (L1126-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1126-L1139)

```diff
-       bt = (tt, pt) => {
-         const ht = (0, Lt.useRef)(pt);
-         ht.current = pt, (0, Lt.useEffect)((() => {
-           if (tt.current) return ((tt, pt) => (Rt.set(tt, pt), () => {
-             Rt.get(tt) === pt && Rt.delete(tt)
-           }))(tt.current, {
-             adjust: tt => {
-               ht.current.adjust(tt)
-             },
-             setFraction: tt => {
-               ht.current.setFraction(tt)
-             },
-             endDrag: () => {
-               ht.current.endDrag()
+       maxSize: 1 / 0,
+       minSize: 0,
+       multiple: !0,
+       maxFiles: 0,
+       preventDropOnDocument: !0,
+       noClick: !1,
+       noKeyboard: !1,
+       noDrag: !1,
+       noDragEventsBubbling: !1,
+       validator: null,
+       useFsAccessApi: !0,
+       autoFocus: !1
+     };
+     XW.defaultProps = nW, XW.propTypes = {
+       children: Vr().func,
+       accept: Vr().objectOf(Vr().arrayOf(Vr().string)),
+ ... (168 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L1142` → after: `L952-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L952-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/141.js#L952-L1111) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/141.js#L1142)

```diff
-         }), [tt])
+         }), [Vr, pW, EW, Fr]),
+         LW = (0, mr.useCallback)((function() {
+           if (xW.current) {
+             vr({
+               type: "openDialog"
+             }), cr();
+             var rr = {
+               multiple: Rr,
+               types: hr
+             };
+             window.showOpenFilePicker(rr).then((function(rr) {
+               return Vr(rr)
+             })).then((function(rr) {
+               pW(rr, null), vr({
+                 type: "closeDialog"
+               })
+ ... (144 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L2)

```diff
- export const ids = [142];
+ export const ids = [142, 150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   7362: (tt, pt, ht) => {
+   7176: (rr, Wr, or) => {
+     var mr = or(7179);
+ 
+     function xr() {}
+ 
+     function Vr() {}
+     Vr.resetWarningCache = xr, rr.exports = function() {
+       function rr(rr, Wr, or, xr, Vr, Zr) {
+         if (Zr !== mr) {
+           var dr = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dr.name = "Invariant Violation", dr
+         }
+       }
+ 
+       function Wr() {
+         return rr
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L7` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L57) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L7)

```diff
-       f: () => et
+       d: () => gr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L14` → after: `L59-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L59-L64) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L9-L14)

```diff
-     var Lt = ht(64),
-       Rt = ht(1762),
-       At = ht(1418),
-       bt = ht(97),
-       Ut = ht(5502),
-       Gt = ht(1504);
+     var mr = or(68),
+       xr = or(1733),
+       Vr = or(1329),
+       Zr = or(103),
+       dr = or(5465),
+       Rr = or(1425);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L28` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L78) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L28)

```diff
-       } = (0, At.A)(), mt = (0, Lt.useRef)(null);
+       } = (0, Vr.v)(), nr = (0, mr.useRef)(null);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L48` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L98) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L48)

```diff
-             (0, Ut.f)(mt.current)
+             (0, dr.g)(nr.current)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L55` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L105) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L55)

```diff
-   8979: (tt, pt, ht) => {
+   8812: (rr, Wr, or) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L58` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L108) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L58)

```diff
-       e: () => Gt
+       h: () => Rr
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L60-L62` → after: `L110-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L110-L112) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L60-L62)

```diff
-     var Lt = ht(1679),
-       Rt = ht(7360),
-       At = ht(1504);
+     var mr = or(1644),
+       xr = or(7210),
+       Vr = or(1425);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L83` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L133) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L83)

```diff
-               const ht = (0, Rt.e)(null !== tt && void 0 !== tt ? tt : []);
+               const or = (0, xr.d)(null !== rr && void 0 !== rr ? rr : []);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L126` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L176) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L126)

```diff
-   8982: (tt, pt, ht) => {
+   8817: (rr, Wr, or) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L129` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L179) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L129)

```diff
-       e: () => Kt
+       f: () => Ur
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L131-L132` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L181-L182) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L131-L132)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
+     var mr = or(68),
+       xr = or(1247),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L134-L142` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L184-L192) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L134-L142)

```diff
-       bt = ht(7298),
-       Ut = ht(1771),
-       Gt = ht(1679),
-       et = ht(1418),
-       kt = ht(8985),
-       mt = ht(5549),
-       Tt = ht(7360),
-       Ot = ht(7362),
-       rt = ht(1504);
+       Zr = or(7172),
+       dr = or(1743),
+       Rr = or(1644),
+       gr = or(1329),
+       Xr = or(8821),
+       nr = or(5515),
+       Sr = or(7210),
+       Er = or(7218),
+       Br = or(1425);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L152` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L202) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L152)

```diff
-       } = (0, et.A)(), {
+       } = (0, gr.v)(), {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L157` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L207) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L157)

```diff
-       } = (0, bt.d)({
+       } = (0, Zr.e)({
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L175` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L225) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L175)

```diff
-         }), pt && (0, rt.jsx)(Ut.b, {}), !pt && (0, rt.jsxs)(rt.Fragment, {
+         }), Wr && (0, Br.jsx)(dr.d, {}), !Wr && (0, Br.jsxs)(Br.Fragment, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L183` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L233) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L183)

```diff
-             children: Rt((0, Ot.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             children: xr((0, Er.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L196` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L246) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L196)

```diff
-       } = (0, et.A)(), [ht, Rt] = (0, Lt.useState)(!1), [At, bt] = (0, Lt.useState)(null), Ut = (0, Lt.useRef)(!1);
+       } = (0, gr.v)(), [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(!1);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L207` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L257) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L207)

```diff
-               Lt instanceof mt.c ? bt((0, Tt.i)(pt, Lt.translationKey, Lt.params)) : (console.error("Failed to load the shader pack", Lt), bt(pt("shaderPack:unexpectedError")))
+               mr instanceof nr.b ? Zr((0, Sr.i)(Wr, mr.translationKey, mr.params)) : (console.error("Failed to load the shader pack", mr), Zr(Wr("shaderPack:unexpectedError")))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L216` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L266) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L216)

```diff
-   7360: (tt, pt, ht) => {
+   7210: (rr, Wr, or) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L218` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L268) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L218)

```diff
-       e: () => Ut,
+       d: () => dr,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L222` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L272) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L222)

```diff
-     var Lt = ht(5203);
+     var mr = or(5205);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L228` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L278) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L228)

```diff
-       for (const Rt in ht) Lt[Rt] = `\0${Rt}\0`;
+       for (const xr in or) mr[xr] = `\0${xr}\0`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L233` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L283) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L233)

```diff
-       return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
+       return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L246` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L296) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L246)

```diff
-     const et = Rt.map((tt => new Set(Lt.e.map(tt)).size));
+     const gr = xr.map((rr => new Set(mr.f.map(rr)).size));
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L267` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L317) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L267)

```diff
-         ht.set(tt, [...null !== (Lt = ht.get(tt)) && void 0 !== Lt ? Lt : [], Rt])
+         or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L272` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L322) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L272)

```diff
-   8973: (tt, pt, ht) => {
+   8807: (rr, Wr, or) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L276-L291` → after: `L326-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L326-L342) · [Before (L276-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L276-L291)

```diff
-     var Lt = ht(64),
-       Rt = ht(8950),
-       At = ht(388),
-       bt = ht(5210),
-       Ut = ht(1679),
-       Gt = ht(1762),
-       et = ht(2084),
-       kt = ht(1345),
-       mt = ht(8979),
-       Tt = ht(8982),
-       Ot = ht(1823),
-       rt = ht(1418),
-       ft = ht(8993),
-       Kt = ht(9016),
-       it = ht(8947),
-       qt = ht(1504);
+     var mr = or(68),
+       xr = or(8783),
+       Vr = or(380),
+       Zr = or(5211),
+       dr = or(1644),
+       Rr = or(1733),
+       gr = or(2016),
+       Xr = or(1267),
+       nr = or(8812),
+       Sr = or(8817),
+       Er = or(1793),
+       Br = or(1329),
+       Nr = or(2026),
+       Ur = or(8823),
+       zr = or(8858),
+       Dr = or(8778),
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L301` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L352) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L301)

```diff
-       } = (0, rt.A)(), {
+       } = (0, Br.v)(), {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L304` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L355) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L304)

```diff
-       } = (0, kt.d)(), [Ct, jt] = (0, Lt.useState)(null), [lt, Xt] = (0, Lt.useState)(0), [st, dt] = (0, Lt.useState)(null !== (pt = null === ot || void 0 === ot ? void 0 : ot.name) && void 0 !== pt ? pt : ""), Wt = (0, Lt.useRef)(st), ut = (0, Lt.useRef)(""), Pt = tt => {
+       } = (0, Xr.d)(), [Cr, Ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(0), [Or, kr] = (0, mr.useState)(null !== (Wr = null === Nr || void 0 === Nr ? void 0 : Nr.name) && void 0 !== Wr ? Wr : ""), hr = (0, mr.useRef)(Or), cr = (0, mr.useRef)(""), br = rr => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L306` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L357) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L306)

```diff
-       }, [gt, Ft] = (0, Lt.useState)(null !== (ht = null === ot || void 0 === ot ? void 0 : ot.description) && void 0 !== ht ? ht : ""), nt = (0, Lt.useRef)(gt), vt = (0, Lt.useRef)(""), Zt = tt => {
+       }, [Gr, tr] = (0, mr.useState)(null !== (or = null === Nr || void 0 === Nr ? void 0 : Nr.description) && void 0 !== or ? or : ""), er = (0, mr.useRef)(Gr), Ir = (0, mr.useRef)(""), vr = rr => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L313` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L364) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L313)

```diff
-       } = (0, Tt.e)((async tt => {
+       } = (0, Sr.f)((async rr => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L316` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L367) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L316)

```diff
-         const ht = await (0, Kt.h)(pt, tt.files, !1);
+         const or = await (0, zr.g)(Wr, rr.files, !1);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L320` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L371) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L320)

```diff
-             sourceBytes: (0, bt.G)(tt.files)
+             sourceBytes: (0, Zr.v)(rr.files)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L323` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L374) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L323)

```diff
-           if ("" !== Wt.current.trim() && Wt.current !== ut.current || (ut.current = (0, Rt.R)(tt.manifest.name.trim(), Rt.z), Pt(ut.current)), "" === nt.current.trim() || nt.current === vt.current) vt.current = (0, Rt.R)((null !== (Lt = tt.manifest.description) && void 0 !== Lt  … [truncated]
+           if ("" !== hr.current.trim() && hr.current !== cr.current || (cr.current = (0, xr.T)(rr.manifest.name.trim(), xr.E), br(cr.current)), "" === er.current.trim() || er.current === Ir.current) Ir.current = (0, xr.T)((null !== (mr = rr.manifest.description) && void 0 !== mr  … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L326` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L377) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L326)

```diff
-       })), ct = !Mt && !Dt.isLoggedIn() && !At.d.offlineMode, zt = st.trim(), Et = zt.length < Rt.B, St = null !== Ct && !1 !== (null === (mt = Ct.validation) || void 0 === mt ? void 0 : mt.ok) && !wt && !Et && !ct && !Mt;
+       })), Yr = !ar && !Fr.isLoggedIn() && !Vr.d.offlineMode, sr = Or.trim(), yr = sr.length < xr.G, ir = null !== Cr && !1 !== (null === (nr = Cr.validation) || void 0 === nr ? void 0 : nr.ok) && !qr && !yr && !Yr && !ar;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L332` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L383) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L332)

```diff
-             minutes: String(Rt.I / 6e4)
+             minutes: String(xr.K / 6e4)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L351` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L402) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L351)

```diff
-               kilobytes: String((0, it.K)(Ct.sourceBytes))
+               kilobytes: String((0, Dr.H)(Cr.sourceBytes))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L363` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L414) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L363)

```diff
-             }), (0, qt.jsx)(et.b, {
+             }), (0, pr.jsx)(gr.e, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L366` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L417) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L366)

```diff
-               maxLength: Rt.z,
+               maxLength: xr.E,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L371` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L422) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L371)

```diff
-                 min: String(Rt.B)
+                 min: String(xr.G)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L378` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L429) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L378)

```diff
-             }), (0, qt.jsx)(et.b, {
+             }), (0, pr.jsx)(gr.e, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L381` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L432) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L381)

```diff
-               maxLength: Rt.s,
+               maxLength: xr.u,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L389` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L440) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L389)

```diff
-         }), (0, qt.jsxs)(Gt.m, {
+         }), (0, pr.jsxs)(Rr.n, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L400` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L451) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L400)

```diff
-               } = null !== ot && void 0 !== ot ? ot : {
+               } = null !== Nr && void 0 !== Nr ? Nr : {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L404` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L455) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L404)

```diff
-                 packId: null !== (tt = null === ot || void 0 === ot ? void 0 : ot.packId) && void 0 !== tt ? tt : null,
+                 packId: null !== (rr = null === Nr || void 0 === Nr ? void 0 : Nr.packId) && void 0 !== rr ? rr : null,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L408` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L459) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L408)

```diff
-                 files: (0, bt.C)(Ct.pack.files),
+                 files: (0, Zr.r)(Cr.pack.files),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L417` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L468) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L417)

```diff
-                   Qt(await Ot.d.publishShaderPack(Dt, Lt))
+                   Kr(await Er.e.publishShaderPack(Fr, mr))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L419` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L470) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L419)

```diff
-                   console.error("Failed to publish the shader pack", At), Ht((0, it.v)(At, Bt, "shaderPackListing:publishFailed"))
+                   console.error("Failed to publish the shader pack", Vr), ur((0, Dr.t)(Vr, Qr, "shaderPackListing:publishFailed"))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L440` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L491) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L440)

```diff
-       } = (0, rt.A)(), {
+       } = (0, Br.v)(), {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L452` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L503) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L452)

```diff
-         } = (0, Kt.c)(Rt);
+         } = (0, zr.d)(xr);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L463` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L514) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L463)

```diff
-           }), (0, qt.jsx)(mt.e, {
+           }), (0, pr.jsx)(nr.h, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L477` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L528) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L477)

```diff
-         }), (0, qt.jsx)(mt.e, {
+         }), (0, pr.jsx)(nr.h, {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L482` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L533) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L482)

```diff
-         }), (0, qt.jsx)(mt.e, {
+         }), (0, pr.jsx)(nr.h, {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L485` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L536) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L485)

```diff
-           diagnostics: null !== (pt = Rt.warnings) && void 0 !== pt ? pt : [],
+           diagnostics: null !== (Wr = xr.warnings) && void 0 !== Wr ? Wr : [],
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L495-L497` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L545) · [Before (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L495-L497)

```diff
-       } = (0, rt.A)(), [pt, ht] = tt("shaderPackListing:bloxdhubHelp", {
-         site: Qt
-       }).split(Qt);
+       } = (0, Br.v)(), [Wr, or] = (0, Nr.e)(rr, "shaderPackListing:bloxdhubHelp", "site");
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L502` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L550) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L502)

```diff
-           href: Rt.g,
+           href: xr.h,
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L505` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/142.js#L553) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/142.js#L505)

```diff
-           children: Rt.b
+           children: xr.c
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (995 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L1)

```diff
- /*! For license information please see 8wx45.143.2a4e83ba.chunk.js.LICENSE.txt */
+ /*! For license information please see u5xdw.143.aacd9637.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L5)

```diff
-   8576: function(tt, pt, ht) {
+   8421: function(rr, Wr, or) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L63)

```diff
-         for (pt = 0, ht = (Lt = At.d.length) < (Rt = tt.d.length) ? Lt : Rt; pt < ht; ++pt)
+         for (Wr = 0, or = (mr = Vr.d.length) < (xr = rr.d.length) ? mr : xr; Wr < or; ++Wr)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L133)

```diff
-         return tt && pt > ht ? pt : ht
+         return rr && Wr > or ? Wr : or
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L141)

```diff
-         for (tt = Bt(et), Ut = !1, 0 == (Rt = Math.sqrt(+et)) || Rt == 1 / 0 ? (((pt = It(et.d)).length + tt) % 2 == 0 && (pt += "0"), Rt = Math.sqrt(pt), tt = mt((tt + 1) / 2) - (tt < 0 || tt % 2), Lt = new kt(pt = Rt == 1 / 0 ? "1e" + tt : (pt = Rt.toExponential()).slice(0, pt. … [truncated]
+         for (rr = Qr(gr), dr = !1, 0 == (xr = Math.sqrt(+gr)) || xr == 1 / 0 ? (((Wr = Kr(gr.d)).length + rr) % 2 == 0 && (Wr += "0"), xr = Math.sqrt(Wr), rr = nr((rr + 1) / 2) - (rr < 0 || rr % 2), mr = new Xr(Wr = xr == 1 / 0 ? "1e" + rr : (Wr = xr.toExponential()).slice(0, Wr. … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L163)

```diff
-         return pt ? ++ht : At.shift(), tt.d = At, tt.e = ht, Ut ? lt(tt, Tt.precision) : tt
+         return Wr ? ++or : Vr.shift(), rr.d = Vr, rr.e = or, dr ? fr(rr, Sr.precision) : rr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L167)

```diff
-         return ht = new Lt(ht), void 0 === tt ? ht : (ot(tt, 0, At), void 0 === pt ? pt = Lt.rounding : ot(pt, 0, 8), lt(ht, tt + Bt(ht) + 1, pt))
+         return or = new mr(or), void 0 === rr ? or : (pr(rr, 0, Vr), void 0 === Wr ? Wr = mr.rounding : pr(Wr, 0, 8), fr(or, rr + Qr(or) + 1, Wr))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L175)

```diff
-         return void 0 === tt ? st(Rt) : (ot(tt, 0, At), void 0 === pt ? pt = bt.rounding : ot(pt, 0, 8), ht = st((Lt = lt(new bt(Rt), tt + Bt(Rt) + 1, pt)).abs(), !1, tt + Bt(Lt) + 1), Rt.isneg() && !Rt.isZero() ? "-" + ht : ht)
+         return void 0 === rr ? Or(xr) : (pr(rr, 0, Vr), void 0 === Wr ? Wr = Zr.rounding : pr(Wr, 0, 8), or = Or((mr = fr(new Zr(xr), rr + Qr(xr) + 1, Wr)).abs(), !1, rr + Qr(mr) + 1), xr.isneg() && !xr.isZero() ? "-" + or : or)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L194)

```diff
-           if ((ht = Ot < 0 ? -Ot : Ot) <= ft) {
+           if ((or = Er < 0 ? -Er : Er) <= Nr) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L252)

```diff
-               mt = 0, (Ut = pt(Wt, it, Ct, qt)) < 0 ? (ot = it[0], Ct != qt && (ot = ot * rt + (it[1] || 0)), (mt = ot / Mt | 0) > 1 ? (mt >= rt && (mt = rt - 1), 1 == (Ut = pt(Tt = tt(Wt, mt), it, Ot = Tt.length, qt = it.length)) && (mt--, ht(Tt, Ct < Ot ? jt : Wt, Ot))) : (0 == … [truncated]
+               nr = 0, (dr = Wr(hr, zr, Cr, Dr)) < 0 ? (pr = zr[0], Cr != Dr && (pr = pr * Br + (zr[1] || 0)), (nr = pr / ar | 0) > 1 ? (nr >= Br && (nr = Br - 1), 1 == (dr = Wr(Sr = rr(hr, nr), zr, Er = Sr.length, Dr = zr.length)) && (nr--, or(Sr, Cr < Er ? Ar : hr, Er))) : (0 == … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L333)

```diff
-         if (0 == Lt ? (it.length = ft, At = 1, ft--) : (it.length = ft + 1, At = Tt(10, 7 - Lt), it[ft] = Rt > 0 ? (Ot / Tt(10, bt - Rt) % Tt(10, Rt) | 0) * At : 0), et)
+         if (0 == mr ? (zr.length = Nr, Vr = 1, Nr--) : (zr.length = Nr + 1, Vr = Sr(10, 7 - mr), zr[Nr] = xr > 0 ? (Er / Sr(10, Zr - xr) % Sr(10, xr) | 0) * Vr : 0), gr)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L378)

```diff
-         return pt ? (ht && (Lt = ht - bt) > 0 ? At = At.charAt(0) + "." + At.slice(1) + Mt(Lt) : bt > 1 && (At = At.charAt(0) + "." + At.slice(1)), At = At + (Rt < 0 ? "e" : "e+") + Rt) : Rt < 0 ? (At = "0." + Mt(-Rt - 1) + At, ht && (Lt = ht - bt) > 0 && (At += Mt(Lt))) : Rt >=  … [truncated]
+         return Wr ? (or && (mr = or - Zr) > 0 ? Vr = Vr.charAt(0) + "." + Vr.slice(1) + ar(mr) : Zr > 1 && (Vr = Vr.charAt(0) + "." + Vr.slice(1)), Vr = Vr + (xr < 0 ? "e" : "e+") + xr) : xr < 0 ? (Vr = "0." + ar(-xr - 1) + Vr, or && (mr = or - Zr) > 0 && (Vr += ar(mr))) : xr >=  … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L426-L427` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L426-L427) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L426-L427)

```diff
-   8127: (tt, pt, ht) => {
-     var Lt = ht(7616)(ht(7439), "DataView");
+   7984: (rr, Wr, or) => {
+     var mr = or(7444)(or(7297), "DataView");
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L430-L435` → after: `L430-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L430-L435) · [Before (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L430-L435)

```diff
-   7599: (tt, pt, ht) => {
-     var Lt = ht(7606),
-       Rt = ht(7653),
-       At = ht(7655),
-       bt = ht(7658),
-       Ut = ht(7660);
+   7432: (rr, Wr, or) => {
+     var mr = or(7438),
+       xr = or(7484),
+       Vr = or(7486),
+       Zr = or(7495),
+       dr = or(7501);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L447-L452` → after: `L447-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L447-L452) · [Before (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L447-L452)

```diff
-   7662: (tt, pt, ht) => {
-     var Lt = ht(7669),
-       Rt = ht(7676),
-       At = ht(7684),
-       bt = ht(7689),
-       Ut = ht(7693);
+   7509: (rr, Wr, or) => {
+     var mr = or(7518),
+       xr = or(7522),
+       Vr = or(7540),
+       Zr = or(7544),
+       dr = or(7551);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L464-L465) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L464-L465)

```diff
-   7697: (tt, pt, ht) => {
-     var Lt = ht(7616)(ht(7439), "Map");
+   7553: (rr, Wr, or) => {
+     var mr = or(7444)(or(7297), "Map");
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L468-L473` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L468-L473) · [Before (L468-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L468-L473)

```diff
-   7582: (tt, pt, ht) => {
-     var Lt = ht(7591),
-       Rt = ht(7704),
-       At = ht(7731),
-       bt = ht(7739),
-       Ut = ht(7741);
+   7417: (rr, Wr, or) => {
+     var mr = or(7423),
+       xr = or(7555),
+       Vr = or(7575),
+       Zr = or(7581),
+       dr = or(7590);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L485-L486` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L485-L486) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L485-L486)

```diff
-   8133: (tt, pt, ht) => {
-     var Lt = ht(7616)(ht(7439), "Promise");
+   7989: (rr, Wr, or) => {
+     var mr = or(7444)(or(7297), "Promise");
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L489-L490` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L489-L490) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L489-L490)

```diff
-   8136: (tt, pt, ht) => {
-     var Lt = ht(7616)(ht(7439), "Set");
+   7992: (rr, Wr, or) => {
+     var mr = or(7444)(or(7297), "Set");
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L493-L496` → after: `L493-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L493-L496) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L493-L496)

```diff
-   7954: (tt, pt, ht) => {
-     var Lt = ht(7582),
-       Rt = ht(7959),
-       At = ht(7964);
+   7820: (rr, Wr, or) => {
+     var mr = or(7417),
+       xr = or(7826),
+       Vr = or(7828);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L505-L511` → after: `L505-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L505-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L505-L511) · [Before (L505-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L505-L511)

```diff
-   7908: (tt, pt, ht) => {
-     var Lt = ht(7662),
-       Rt = ht(7913),
-       At = ht(7917),
-       bt = ht(7922),
-       Ut = ht(7927),
-       Gt = ht(7932);
+   7769: (rr, Wr, or) => {
+     var mr = or(7509),
+       xr = or(7772),
+       Vr = or(7775),
+       Zr = or(7779),
+       dr = or(7787),
+       Rr = or(7792);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L519-L520` → after: `L519-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L519-L520) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L519-L520)

```diff
-   7471: (tt, pt, ht) => {
-     var Lt = ht(7439).Symbol;
+   7338: (rr, Wr, or) => {
+     var mr = or(7297).Symbol;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L523-L524` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L523-L524) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L523-L524)

```diff
-   7990: (tt, pt, ht) => {
-     var Lt = ht(7439).Uint8Array;
+   7850: (rr, Wr, or) => {
+     var mr = or(7297).Uint8Array;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L527-L528` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L527-L528) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L527-L528)

```diff
-   8143: (tt, pt, ht) => {
-     var Lt = ht(7616)(ht(7439), "WeakMap");
+   7994: (rr, Wr, or) => {
+     var mr = or(7444)(or(7297), "WeakMap");
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L531)

```diff
-   8282: tt => {
+   8122: rr => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L546)

```diff
-   8639: tt => {
+   8476: rr => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L553)

```diff
-   8035: tt => {
+   7900: rr => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L562-L563` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L562-L563) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L562-L563)

```diff
-   8349: (tt, pt, ht) => {
-     var Lt = ht(8358);
+   8196: (rr, Wr, or) => {
+     var mr = or(8200);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L568)

```diff
-   8392: tt => {
+   8215: rr => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L575-L581` → after: `L575-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L575-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/143.js#L575-L581) · [Before (L575-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/143.js#L575-L581)

```diff
-   8056: (tt, pt, ht) => {
-     var Lt = ht(8060),
-       Rt = ht(7872),
-       At = ht(7511),
-       bt = ht(8069),
-       Ut = ht(7846),
-       Gt = ht(8079),
+   7911: (rr, Wr, or) => {
+     var mr = or(7917),
+       xr = or(7745),
+       Vr = or(7368),
+       Zr = or(7922),
+       dr = or(7708),
+       Rr = or(7926),
```
