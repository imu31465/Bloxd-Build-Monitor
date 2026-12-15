# Changed — Bundle Modifications Report (Part 006 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `6 / 80` (**268** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 45. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L801-L807` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L590-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L590-L612) · [Before (L801-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L801-L807)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == op && (op = pp, pp = 0);
-       let Zp = pp => pp < op;
-       gp < 0 && (Zp = pp => op < pp);
-       let Tp = [];
-       for (let zp = pp; Zp(zp); zp += gp) Tp.push(zp);
-       return Tp
+       return function(DD) {
+         if (Array.isArray(DD)) return DD
+       }(DD) || function(DD, JD) {
+         var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
+         if (null == FD) return;
+         var kD, sD, UD = [],
+           xD = !0,
+           dD = !1;
+         try {
+           for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
+         } catch (uD) {
+           dD = !0, sD = uD
+         } finally {
+           try {
+             xD || null == FD.return || FD.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L811-L813` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L616-L620) · [Before (L811-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L811-L813)

```diff
-       let gp = {};
-       for (let Zp of op) void 0 !== pp[Zp] && (gp[Zp] = pp[Zp]);
-       return gp
+       if (DD) {
+         if ("string" === typeof DD) return UJ(DD, JD);
+         var FD = Object.prototype.toString.call(DD).slice(8, -1);
+         return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? UJ(DD, JD) : void 0
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L817-L821` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L624-L626) · [Before (L817-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L817-L821)

```diff
-       let gp;
-       return gp = "string" == typeof op ? pp => pp[op] : op, Object.entries(pp).reduce(((pp, op) => {
-         let [Zp, Tp] = op;
-         return pp[Zp] = gp(Tp, Zp), pp
-       }), {})
+       (null == JD || JD > DD.length) && (JD = DD.length);
+       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
+       return kD
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L825-L842` → after: `L629-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L629-L637) · [Before (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L825-L842)

```diff
-     function zo(pp, op, gp) {
-       var Zp, Tp, zp, Op, Dp, ap;
-       if (!(pp && op && gp && "edge" === op.dummy && "edge" === gp.dummy && op.edgeObj && gp.edgeObj && pp[op.edgeObj.v] && pp[gp.edgeObj.v] && pp[op.edgeObj.w] && pp[gp.edgeObj.w])) return 0;
-       let Bp = !0;
-       op.edgeObj.w === gp.edgeObj.w && (Bp = !1);
-       let Ip = Bp ? null != (Tp = null == (Zp = pp[op.edgeObj.v]) ? void 0 : Zp.rank) ? Tp : NaN : null != (Op = null == (zp = pp[op.edgeObj.w]) ? void 0 : zp.rank) ? Op : NaN,
-         lp = Object.entries(pp).find((pp => {
-           var gp, Zp;
-           return (null == (gp = pp[1].edgeObj) ? void 0 : gp.v) === op.edgeObj.v && (null == (Zp = pp[1].edgeObj) ? void 0 : Zp.w) === op.edgeObj.w && pp[1].rank === Ip
-         })),
-         bp = Object.entries(pp).find((pp => {
-           var op, Zp;
-           return (null == (op = pp[1].edgeObj) ? void 0 : op.v) === gp.edgeObj.v && (null == (Zp = pp[1].edgeObj) ? void 0 : Zp.w) === gp.edgeObj.w && pp[1].rank === Ip
-         }));
-       if (!lp || !bp) return 0;
-       let jp = null != (Dp = lp[1].order) ? Dp : NaN,
- ... (2 more removed lines; see GitHub link above)
+     function xJ(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+         }))), FD.push.apply(FD, kD)
+       }
+       return FD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L847-L947` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L641-L649) · [Before (L847-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L847-L947)

```diff
-       pp._prev._next = pp._next, pp._next._prev = pp._prev, delete pp._next, delete pp._prev
-     }
- 
-     function ao(pp, op) {
-       if ("_next" !== pp && "_prev" !== pp) return op
-     }
-     var Bo = class {
-         constructor() {
-           Tp(this, "_sentinel");
-           let pp = {};
-           pp._next = pp._prev = pp, this._sentinel = pp
-         }
-         dequeue() {
-           let pp = this._sentinel,
-             op = pp._prev;
-           if (op !== pp) return Do(op), op
- ... (85 more removed lines; see GitHub link above)
+       for (var JD = 1; JD < arguments.length; JD++) {
+         var FD = null != arguments[JD] ? arguments[JD] : {};
+         JD % 2 ? xJ(Object(FD), !0).forEach((function(JD) {
+           uJ(DD, JD, FD[JD])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : xJ(Object(FD)).forEach((function(JD) {
+           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+         }))
+       }
+       return DD
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L951-L1030` → after: `L653-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L653-L658) · [Before (L951-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L951-L1030)

```diff
-       var Zp, Tp, zp;
-       gp.out ? gp.in ? null == (zp = pp[gp.out - gp.in + op]) || zp.enqueue(gp) : null == (Tp = pp[pp.length - 1]) || Tp.enqueue(gp) : null == (Zp = pp[0]) || Zp.enqueue(gp)
-     }
- 
-     function Co(pp, op) {
-       var gp;
-       ("greedy" === pp.graph().acyclicer ? bo(pp, (gp = pp, pp => gp.edge(pp).weight)) : function(pp, op) {
-         let gp = [],
-           Zp = {},
-           Tp = {};
- 
-         function zp(op) {
-           Object.hasOwn(Tp, op) || (Tp[op] = !0, Zp[op] = !0, pp.outEdges(op).forEach((pp => {
-             Object.hasOwn(Zp, pp.w) ? gp.push(pp) : zp(pp.w)
-           })), delete Zp[op])
-         }
- ... (64 more removed lines; see GitHub link above)
+       return JD in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : DD[JD] = FD, DD
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1034-L1044` → after: `L662-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L662-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L662-L673) · [Before (L1034-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1034-L1044)

```diff
-       return pp.node(op.w).rank - pp.node(op.v).rank - pp.edge(op).minlen
-     }
-     var Vo = function(pp) {
-       let op = new Pp({
-           directed: !1
-         }),
-         gp = pp.nodes();
-       if (0 === gp.length) throw new Error("Graph must have at least one node");
-       let Zp, Tp, zp = gp[0],
-         Op = pp.nodeCount();
-       for (op.setNode(zp, {}); vo(op, pp) < Op && (Zp = So(op, pp), Zp);) Tp = op.hasNode(Zp.v) ? ro(pp, Zp) : -ro(pp, Zp), Ro(op, pp, Tp);
+       if (null == DD) return {};
+       var FD, kD, sD = function(DD, JD) {
+         if (null == DD) return {};
+         var FD, kD, sD = {},
+           UD = Object.keys(DD);
+         for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || (sD[FD] = DD[FD]);
+         return sD
+       }(DD, JD);
+       if (Object.getOwnPropertySymbols) {
+         var UD = Object.getOwnPropertySymbols(DD);
+         for (kD = 0; kD < UD.length; kD++) FD = UD[kD], JD.indexOf(FD) >= 0 || Object.prototype.propertyIsEnumerable.call(DD, FD) && (sD[FD] = DD[FD])
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1153-L1166` → after: `L676-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L676-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L676-L699) · [Before (L1153-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1153-L1166)

```diff
- 
-     function mo(pp, op, gp, Zp) {
-       let Tp = gp.v,
-         zp = gp.w;
-       pp.removeEdge(Tp, zp), pp.setEdge(Zp.v, Zp.w, {}), ko(pp), Jo(pp, op),
-         function(pp, op) {
-           let gp = pp.nodes().find((op => !pp.node(op).parent));
-           if (!gp) return;
-           let Zp = Fo(pp, [gp]);
-           Zp = Zp.slice(1), Zp.forEach((gp => {
-             let Zp = pp.node(gp).parent,
-               Tp = op.edge(gp, Zp),
-               zp = !1;
-             Tp || (Tp = op.edge(Zp, gp), zp = !0), op.node(gp).rank = op.node(Zp).rank + (zp ? Tp.minlen : -Tp.minlen)
+     var zJ = (0, kD.forwardRef)((function(DD, JD) {
+       var FD = DD.children,
+         sD = eJ(pJ(DD, WD)),
+         UD = sD.open,
+         xD = pJ(sD, AD);
+       return (0, kD.useImperativeHandle)(JD, (function() {
+         return {
+           open: UD
+         }
+       }), [UD]), kD.createElement(kD.Fragment, null, FD(dJ(dJ({}, xD), {}, {
+         open: UD
+       })))
+     }));
+     zJ.displayName = "Dropzone";
+     var jJ = {
+       disabled: !1,
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1168-L1191` → after: `L701-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L701-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L701-L714) · [Before (L1168-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1168-L1191)

```diff
-         }(pp, op)
-     }
- 
-     function Wo(pp, op, gp) {
-       return gp.low <= op.lim && op.lim <= gp.lim
-     }
-     so.initLowLimValues = ko, so.initCutValues = Jo, so.calcCutValue = Lo, so.leaveEdge = no, so.enterEdge = Xo, so.exchangeEdges = mo;
-     var co = function(pp) {
-       let op = pp.graph().ranker;
-       if ("function" == typeof op) return op(pp);
-       switch (op) {
-         case "network-simplex":
-         default:
-           wo(pp);
-           break;
-         case "tight-tree":
- ... (8 more removed lines; see GitHub link above)
+         }))
+       },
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
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1193-L1252` → after: `L716-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L716-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L716-L741) · [Before (L1193-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1193-L1252)

```diff
-     var Go = Uo;
- 
-     function wo(pp) {
-       yo(pp)
-     }
-     var Po = function(pp) {
-       let op = function(pp) {
-           let op = {},
-             gp = 0;
- 
-           function Zp(Tp) {
-             let zp = gp;
-             pp.children(Tp).forEach(Zp), op[Tp] = {
-               low: zp,
-               lim: gp++
-             }
- ... (44 more removed lines; see GitHub link above)
+     zJ.defaultProps = jJ, zJ.propTypes = {
+       children: UD().func,
+       accept: UD().objectOf(UD().arrayOf(UD().string)),
+       multiple: UD().bool,
+       preventDropOnDocument: UD().bool,
+       noClick: UD().bool,
+       noKeyboard: UD().bool,
+       noDrag: UD().bool,
+       noDragEventsBubbling: UD().bool,
+       minSize: UD().number,
+       maxSize: UD().number,
+       maxFiles: UD().number,
+       disabled: UD().bool,
+       getFilesFromEvent: UD().func,
+       onFileDialogCancel: UD().func,
+       onFileDialogOpen: UD().func,
+ ... (10 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1254-L1318` → after: `L743-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L743-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L743-L750) · [Before (L1254-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1254-L1318)

```diff
- 
-     function Ho(pp) {
-       let op = Hp(pp, "root", {}, "_root"),
-         gp = function(pp) {
-           let op = {};
- 
-           function gp(Zp, Tp) {
-             let zp = pp.children(Zp);
-             zp && zp.length && zp.forEach((pp => gp(pp, Tp + 1))), op[Zp] = Tp
-           }
-           return pp.children(To).forEach((pp => gp(pp, 1))), op
-         }(pp),
-         Zp = Object.values(gp),
-         Tp = tp(Math.max, Zp) - 1,
-         zp = 2 * Tp + 1;
-       pp.graph().nestingRoot = op, pp.edges().forEach((op => pp.edge(op).minlen *= zp));
- ... (49 more removed lines; see GitHub link above)
+     var tJ = {
+       gC: !1,
+       isFileDialogActive: !1,
+       isDragActive: !1,
+       isDragAccept: !1,
+       isDragReject: !1,
+       acceptedFiles: [],
+       fileRejections: []
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1321-L1459` → after: `L753-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L753-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L753-L835) · [Before (L1321-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1321-L1459)

```diff
-     function xo(pp, op, gp, Zp, Tp, zp) {
-       let Op = {
-           width: 0,
-           height: 0,
-           rank: zp,
-           borderType: op
-         },
-         Dp = Tp[op][zp - 1],
-         ap = Hp(pp, "border", Op, gp);
-       Tp[op][zp] = ap, pp.setParent(ap, Zp), Dp && pp.setEdge(Dp, ap, {
-         weight: 1
-       })
-     }
- 
-     function Qo(pp) {
-       var op;
- ... (123 more removed lines; see GitHub link above)
+     function eJ() {
+       var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         JD = dJ(dJ({}, jJ), DD),
+         FD = JD.accept,
+         sD = JD.disabled,
+         UD = JD.getFilesFromEvent,
+         xD = JD.maxSize,
+         dD = JD.minSize,
+         uD = JD.multiple,
+         pD = JD.maxFiles,
+         zD = JD.onDragEnter,
+         jD = JD.onDragLeave,
+         tD = JD.onDragOver,
+         eD = JD.onDrop,
+         yD = JD.onDropAccepted,
+         hD = JD.onDropRejected,
+ ... (67 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1461-L1494` → after: `L837-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L837-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L837-L845) · [Before (L1461-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1461-L1494)

```diff
-           return op.filter((pp => !pp.merged)).map((pp => go(pp, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(gp).filter((pp => !pp.indegree)))
-     }
- 
-     function og(pp, op, gp, Zp, Tp) {
-       let zp = {},
-         Op = null,
-         Dp = null,
-         ap = Tp;
-       "boolean" == typeof op ? (ap = op, zp = {}) : op && (zp = op, Op = null != gp ? gp : null, Dp = null != Zp ? Zp : null);
-       let Bp = function(pp, op) {
-           let gp = {
-             lhs: [],
-             rhs: []
-           };
-           return pp.forEach((pp => {
- ... (18 more removed lines; see GitHub link above)
+       }), [MD, AD, ED, sJ]);
+       var xJ = (0, kD.useRef)([]),
+         zJ = function(DD) {
+           YD.current && YD.current.contains(DD.target) || (DD.preventDefault(), xJ.current = [])
+         };
+       (0, kD.useEffect)((function() {
+         return SD && (document.addEventListener("dragover", OD, !1), document.addEventListener("drop", zJ, !1)),
+           function() {
+             SD && (document.removeEventListener("dragover", OD), document.removeEventListener("drop", zJ))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1496-L1550` → after: `L847-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L847-L886) · [Before (L1496-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1496-L1550)

```diff
-           return gp ? Tp.i - Zp.i : Zp.i - Tp.i
-         }
-       }(Dp, Op, !!ap));
-       for (let [Up, rp] of Object.entries(zp)) {
-         let pp = Ip.findIndex((pp => pp.vs[0] === Up));
-         Ip.splice(pp + 1, 0, rp)
-       }
-       Cp = gg(bp, lp, Cp), Ip.forEach((pp => {
-         Cp += pp.vs.length, bp.push(pp.vs), jp += pp.barycenter * pp.weight, qp += pp.weight, Cp = gg(bp, lp, Cp)
-       }));
-       let ip = {
-         vs: bp.flat(1)
-       };
-       return qp && (ip.barycenter = jp / qp, ip.weight = qp), ip
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+       }), [YD, SD]), (0, kD.useEffect)((function() {
+         return !sD && LD && YD.current && YD.current.focus(),
+           function() {}
+       }), [YD, LD, sD]);
+       var eJ = (0, kD.useCallback)((function(DD) {
+           cD ? cD(DD) : console.error(DD)
+         }), [cD]),
+         rJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD), xJ.current = [].concat(FJ(xJ.current), [DD.target]), lD(DD) && Promise.resolve(UD(DD)).then((function(JD) {
+             if (!PD(DD) || ID) {
+               var FD = JD.length,
+                 kD = FD > 0 && function(DD) {
+                   var JD = DD.files,
+                     FD = DD.accept,
+                     kD = DD.minSize,
+                     sD = DD.maxSize,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1552-L1634` → after: `L888-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L888-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L888-L936) · [Before (L1552-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1552-L1634)

```diff
-           }
-         }))
-       }(pp, rp);
-       Rp.forEach((op => {
-         if (pp.children(op.v).length) {
-           let {
-             result: Zp
-           } = Zg(pp, op.v, gp, ip, Up);
-           Sp[op.v] = Zp, Object.hasOwn(Zp, "barycenter") && function(pp, op) {
-             void 0 !== pp.barycenter ? (pp.barycenter = (pp.barycenter * pp.weight + op.barycenter * op.weight) / (pp.weight + op.weight), pp.weight += op.weight) : (pp.barycenter = op.barycenter, pp.weight = op.weight)
-           }(op, Zp)
-         }
-       }));
-       let Fp = pg(Rp, gp);
-       ! function(pp, op) {
-         pp.forEach((pp => {
- ... (67 more removed lines; see GitHub link above)
+           })).catch((function(DD) {
+             return eJ(DD)
+           }))
+         }), [UD, zD, eJ, ID, iD, dD, xD, uD, pD, ZD]),
+         GJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD);
+           var JD = lD(DD);
+           if (JD && DD.dataTransfer) try {
+             DD.dataTransfer.dropEffect = "copy"
+           } catch (FD) {}
+           return JD && tD && tD(DD), !1
+         }), [tD, ID]),
+         BJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD);
+           var JD = xJ.current.filter((function(DD) {
+               return YD.current && YD.current.contains(DD)
+ ... (33 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1636-L1638` → after: `L938-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L938-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L938-L950) · [Before (L1636-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1636-L1638)

```diff
-           })), Object.hasOwn(Op, "minRank") && zp.setNode(Zp, {
-             borderLeft: Op.borderLeft[op],
-             borderRight: Op.borderRight[op]
+           })), FD.splice(0)), RD({
+             acceptedFiles: FD,
+             fileRejections: kD,
+             type: "setFiles"
+           }), eD && eD(FD, kD, JD), kD.length > 0 && hD && hD(kD, JD), FD.length > 0 && yD && yD(FD, JD)
+         }), [RD, uD, iD, dD, xD, pD, eD, yD, hD, ZD]),
+         SJ = (0, kD.useCallback)((function(DD) {
+           DD.preventDefault(), DD.persist(), bJ(DD), xJ.current = [], lD(DD) && Promise.resolve(UD(DD)).then((function(JD) {
+             PD(DD) && !ID || LJ(JD, DD)
+           })).catch((function(DD) {
+             return eJ(DD)
+           })), RD({
+             type: "reset"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1640-L1765` → after: `L952-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L952-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L952-L974) · [Before (L1640-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1640-L1765)

```diff
-         }
-       })), zp
-     }
- 
-     function zg(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof op.customOrder) return void op.customOrder(pp, zg);
-       let Zp = ep(pp),
-         Tp = Og(pp, oo(1, Zp + 1), "inEdges"),
-         zp = Og(pp, oo(Zp - 1, -1, -1), "outEdges"),
-         Op = fo(pp, gp);
-       if (ag(pp, Op), op.disableOptimalOrderHeuristic) return;
-       let Dp, ap = Number.POSITIVE_INFINITY,
-         Bp = op.constraints || [];
-       for (let Ip = 0, lp = 0; lp < 4; ++Ip, ++lp) {
- ... (110 more removed lines; see GitHub link above)
+         }), [UD, LJ, eJ, ID]),
+         fJ = (0, kD.useCallback)((function() {
+           if (sJ.current) {
+             RD({
+               type: "openDialog"
+             }), KD();
+             var DD = {
+               multiple: uD,
+               types: mD
+             };
+             window.showOpenFilePicker(DD).then((function(DD) {
+               return UD(DD)
+             })).then((function(DD) {
+               LJ(DD, null), RD({
+                 type: "closeDialog"
+               })
+ ... (7 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1767-L1779` → after: `L976-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L976-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L976-L1042) · [Before (L1767-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1767-L1779)

```diff
-           })), Tp
-         }(pp, op, gp, Tp),
-         Dp = Tp ? "borderLeft" : "borderRight";
- 
-       function ap(pp, op) {
-         let gp = Op.nodes().slice(),
-           Zp = {},
-           Tp = gp.pop();
-         for (; Tp;) {
-           if (Zp[Tp]) pp(Tp);
-           else {
-             Zp[Tp] = !0, gp.push(Tp);
-             for (let pp of op(Tp)) gp.push(pp)
+           } else MD.current && (RD({
+             type: "openDialog"
+           }), KD(), MD.current.value = null, MD.current.click())
+         }), [RD, KD, ED, BD, LJ, eJ, mD, uD]),
+         nJ = (0, kD.useCallback)((function(DD) {
+           YD.current && YD.current.isEqualNode(DD.target) && (" " !== DD.key && "Enter" !== DD.key && 32 !== DD.keyCode && 13 !== DD.keyCode || (DD.preventDefault(), fJ()))
+         }), [YD, fJ]),
+         qJ = (0, kD.useCallback)((function() {
+           RD({
+             type: "focus"
+           })
+         }), []),
+         IJ = (0, kD.useCallback)((function() {
+           RD({
+             type: "blur"
+           })
+ ... (51 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1781-L1854` → after: `L1044-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1044-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L1044-L1066) · [Before (L1781-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1781-L1854)

```diff
-           Tp = gp.pop()
-         }
-       }
-       return ap((function(pp) {
-         let op = Op.inEdges(pp);
-         zp[pp] = op ? op.reduce(((pp, op) => {
-           var gp;
-           let Zp = null != (gp = zp[op.v]) ? gp : 0,
-             Tp = Op.edge(op);
-           return Math.max(pp, Zp + (void 0 !== Tp ? Tp : 0))
-         }), 0) : 0
-       }), (function(pp) {
-         return Op.predecessors(pp) || []
-       })), ap((function(op) {
-         let gp = Op.outEdges(op),
-           Zp = Number.POSITIVE_INFINITY;
- ... (58 more removed lines; see GitHub link above)
+         }), [YD, nJ, qJ, IJ, cJ, rJ, GJ, BJ, SJ, nD, qD, sD]),
+         iJ = (0, kD.useCallback)((function(DD) {
+           DD.stopPropagation()
+         }), []),
+         mJ = (0, kD.useMemo)((function() {
+           return function() {
+             var DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               JD = DD.refKey,
+               FD = void 0 === JD ? "ref" : JD,
+               kD = DD.onChange,
+               sD = DD.onClick,
+               UD = pJ(DD, JJ);
+             return dJ(dJ({}, uJ({
+               accept: iD,
+               multiple: uD,
+               type: "file",
+ ... (7 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1856-L1977` → after: `L1068-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1068-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L1068-L1076) · [Before (L1856-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1856-L1977)

```diff
-           return op.length && op.reduce((function(op, gp) {
-             let Tp = -1,
-               zp = -1,
-               Op = 0;
-             return gp.forEach(((Dp, ap) => {
-               if ("border" === pp.node(Dp).dummy) {
-                 let op = pp.predecessors(Dp);
-                 if (op && op.length) {
-                   let Dp = op[0];
-                   if (void 0 === Dp) return;
-                   zp = pp.node(Dp).order, Zp(gp, Op, ap, Tp, zp), Op = ap, Tp = zp
-                 }
-               }
-               Zp(gp, Op, gp.length, zp, op.length)
-             })), gp
-           })), gp
- ... (106 more removed lines; see GitHub link above)
+         }), [MD, FD, uD, SJ, sD]);
+       return dJ(dJ({}, aD), {}, {
+         gC: WD && !sD,
+         getRootProps: TJ,
+         getInputProps: mJ,
+         rootRef: YD,
+         inputRef: MD,
+         open: CJ(fJ)
+       })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1981-L2027` → after: `L1080-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1080-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L1080-L1083) · [Before (L1981-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L1981-L2027)

```diff
-       (function(pp) {
-         let op = Qp(pp),
-           gp = pp.graph(),
-           Zp = gp.ranksep,
-           Tp = gp.rankalign,
-           zp = 0;
-         op.forEach((op => {
-           let gp = op.reduce(((op, gp) => {
-             var Zp;
-             let Tp = null != (Zp = pp.node(gp).height) ? Zp : 0;
-             return op > Tp ? op : Tp
-           }), 0);
-           op.forEach((op => {
-             let Zp = pp.node(op);
-             Zp.y = "top" === Tp ? zp + Zp.height / 2 : "bottom" === Tp ? zp + gp - Zp.height / 2 : zp + gp / 2
-           })), zp += gp + Zp
- ... (31 more removed lines; see GitHub link above)
+       switch (JD.type) {
+         case "focus":
+           return dJ(dJ({}, DD), {}, {
+             gC: !0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2029-L2030` → after: `L1085-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L1085-L1087) · [Before (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L2029-L2030)

```diff
-           Op.setGraph({
-             rankdir: Tp.rankdir
+         case "blur":
+           return dJ(dJ({}, DD), {}, {
+             gC: !1
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2032-L2099` → after: `L1089-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1089-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L1089-L1110) · [Before (L2032-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L2032-L2099)

```diff
-           let Dp = pp.children(Zp);
-           Dp.forEach((op => {
-             let gp = {
-               ...pp.node(op)
-             };
-             Op.setNode(op, gp);
-             let Tp = pp.parent(op);
-             Tp && Tp !== Zp && Dp.includes(Tp) && Op.setParent(op, Tp)
-           }));
-           let ap = new Set;
-           pp.edges().forEach((op => {
-             let gp = Ug(pp, op.v, Zp),
-               Tp = Ug(pp, op.w, Zp);
-             if (gp && Tp && gp !== Tp) {
-               let Zp = `${gp}\0${Tp}`;
-               ap.has(Zp) || (ap.add(Zp), Op.setEdge(gp, Tp, {
- ... (52 more removed lines; see GitHub link above)
+         case "openDialog":
+           return dJ(dJ({}, tJ), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return dJ(dJ({}, DD), {}, {
+             isFileDialogActive: !1
+           });
+         case "setDraggedFiles":
+           return dJ(dJ({}, DD), {}, {
+             isDragActive: JD.isDragActive,
+             isDragAccept: JD.isDragAccept,
+             isDragReject: JD.isDragReject
+           });
+         case "setFiles":
+           return dJ(dJ({}, DD), {}, {
+ ... (6 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L2497-L2596` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L1115) · [Before (L2497-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L2497-L2596)

```diff
-     function Vg(pp, op) {
-       pp.nodes().forEach((gp => {
-         let Zp = pp.node(gp),
-           Tp = op.node(gp);
-         Zp && (Zp.x = Tp.x, Zp.y = Tp.y, Zp.order = Tp.order, Zp.rank = Tp.rank, op.children(gp).length && (Zp.width = Tp.width, Zp.height = Tp.height))
-       })), pp.edges().forEach((gp => {
-         let Zp = pp.edge(gp),
-           Tp = op.edge(gp);
-         Zp.points = Tp.points, Object.hasOwn(Tp, "x") && (Zp.x = Tp.x, Zp.y = Tp.y)
-       })), pp.graph().width = op.graph().width, pp.graph().height = op.graph().height
-     }
-     var vg = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
-       Sg = {
-         ranksep: 50,
-         edgesep: 20,
-         nodesep: 50,
- ... (84 more removed lines; see GitHub link above)
+     function hJ() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L8-L180` → after: `L19472-L19486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19472-L19486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19472-L19486) · [Before (L8-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L8-L180)

```diff
-     const Zp = {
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
- ... (157 more removed lines; see GitHub link above)
+     var kD = function(DD, JD) {
+       var FD = DD.alwaysShow,
+         kD = DD.ifOverflow;
+       return FD && (kD = "extendDomain"), kD === JD
+     }
+   },
+   8189: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     var kD = function(DD, JD) {
+       for (var FD = arguments.length, kD = new Array(FD > 2 ? FD - 2 : 0), sD = 2; sD < FD; sD++) kD[sD - 2] = arguments[sD]
+     }
+   },
+   8964: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L186-L188` → after: `L19638-L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19638-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19638-L19644) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L186-L188)

```diff
-       i: () => Bp,
-       l: () => Zp,
-       o: () => Dp
+       j: () => VD,
+       m: () => qD,
+       n: () => ND,
+       r: () => mD,
+       s: () => ED,
+       u: () => aD,
+       y: () => MD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L190-L195` → after: `L19646-L19704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19646-L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19646-L19704) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L190-L195)

```diff
-     let Zp = function(pp) {
-         return pp[pp.DEFAULT = 0] = "DEFAULT", pp[pp.BOAT = 1] = "BOAT", pp[pp.GLIDER = 2] = "GLIDER", pp[pp.BALLOON = 3] = "BALLOON", pp[pp.SLEEPING = 4] = "SLEEPING", pp[pp.RIDING_MOB = 5] = "RIDING_MOB", pp[pp.CAR = 6] = "CAR", pp[pp.HOVERCRAFT = 7] = "HOVERCRAFT", pp
-       }({}),
-       Tp = function(pp) {
-         return pp[pp.WOOD = 0] = "WOOD", pp[pp.OBSIDIAN = 1] = "OBSIDIAN", pp[pp.SPEED = 2] = "SPEED", pp
-       }({}),
+     var kD = FD(7959),
+       sD = FD.n(kD),
+       UD = FD(8183),
+       xD = FD.n(UD),
+       dD = FD(7935),
+       uD = FD.n(dD),
+       pD = FD(8038),
+       zD = FD.n(pD),
+       jD = FD(7847),
+       tD = FD.n(jD),
+       eD = FD(66),
+       yD = FD(8201),
+       hD = FD(7928),
+       rD = FD(8208),
+       GD = FD(8214),
+       BD = ["children"],
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L197-L198` → after: `L19706-L19739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19706-L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19706-L19739) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L197-L198)

```diff
-         return pp[pp.WOOD = 0] = "WOOD", pp[pp.IRON = 1] = "IRON", pp[pp.GOLD = 2] = "GOLD", pp[pp.DIAMOND = 3] = "DIAMOND", pp
-       }({}),
+         return "string" === typeof DD ? DD : DD ? DD.displayName || DD.name || "Component" : ""
+       },
+       ID = null,
+       cD = null,
+       CD = function DD(JD) {
+         if (JD === ID && Array.isArray(cD)) return cD;
+         var FD = [];
+         return eD.Children.forEach(JD, (function(JD) {
+           xD()(JD) || ((0, yD.isFragment)(JD) ? FD = FD.concat(DD(JD.props.children)) : FD.push(JD))
+         })), cD = FD, ID = JD, FD
+       };
+ 
+     function ZD(DD, JD) {
+       var FD = [],
+         kD = [];
+       return kD = Array.isArray(JD) ? JD.map((function(DD) {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L200-L201` → after: `L19741-L19742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19741-L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19741-L19742) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L200-L201)

```diff
-         return pp[pp.YELLOW = 0] = "YELLOW", pp[pp.WHITE = 1] = "WHITE", pp[pp.RED = 2] = "RED", pp[pp.PURPLE = 3] = "PURPLE", pp[pp.PINK = 4] = "PINK", pp[pp.ORANGE = 5] = "ORANGE", pp[pp.MAGENTA = 6] = "MAGENTA", pp[pp.LIME = 7] = "LIME", pp[pp.LIGHT_GRAY = 8] = "LIGHT_GRAY", p … [truncated]
-       }({}),
+         return DD && DD.type && uD()(DD.type) && TD.indexOf(DD.type) >= 0
+       },
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L203-L204` → after: `L19744-L19803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19744-L19803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19744-L19803) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L203-L204)

```diff
-         return pp[pp.ROTATION_1 = 0] = "ROTATION_1", pp[pp.ROTATION_2 = 1] = "ROTATION_2", pp[pp.ROTATION_3 = 2] = "ROTATION_3", pp[pp.ROTATION_4 = 3] = "ROTATION_4", pp
-       }({}),
+         return DD && "object" === fD(DD) && "clipDot" in DD
+       },
+       KD = function(DD, JD, FD) {
+         if (!DD || "function" === typeof DD || "boolean" === typeof DD) return null;
+         var kD = DD;
+         if ((0, eD.isValidElement)(DD) && (kD = DD.props), !tD()(kD)) return null;
+         var sD = {};
+         return Object.keys(kD).forEach((function(DD) {
+           var UD;
+           (function(DD, JD, FD, kD) {
+             var sD, UD = null !== (sD = null === GD.h || void 0 === GD.h ? void 0 : GD.h[kD]) && void 0 !== sD ? sD : [];
+             return JD.startsWith("data-") || !zD()(DD) && (kD && UD.includes(JD) || GD.j.includes(JD)) || FD && GD.e.includes(JD)
+           })(null === (UD = kD) || void 0 === UD ? void 0 : UD[DD], DD, JD, FD) && (sD[DD] = kD[DD])
+         })), sD
+       },
+       ED = function DD(JD, FD) {
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L206-L211` → after: `L19805-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R19805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L19805-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/154.js#L19805-L20390) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/154.js#L206-L211)

```diff
-         return pp[pp.KART = 0] = "KART", pp[pp.OFF_ROADER = 1] = "OFF_ROADER", pp[pp.CAR = 2] = "CAR", pp[pp.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", pp[pp.ARMORED_CAR = 4] = "ARMORED_CAR", pp[pp.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", pp[pp.DIAMOND_MINING_DRILL = 6] = … [truncated]
-       }({});
-     Zp.DEFAULT, Zp.BOAT, Tp.SPEED, Zp.GLIDER, zp.DIAMOND, Zp.BALLOON, Op.BLACK, Zp.SLEEPING, Dp.ROTATION_4, Zp.RIDING_MOB, Zp.CAR, ap.MOONSTONE_MINING_DRILL, Zp.HOVERCRAFT;
-     let Bp = function(pp) {
-       return pp[pp.NORMAL = 0] = "NORMAL", pp[pp.GLIDING = 1] = "GLIDING", pp[pp.FLOATING = 2] = "FLOATING", pp
-     }({})
+         var JD = DD && DD.type;
+         return JD && nD[JD] ? nD[JD] : null
+       },
+       aD = function(DD, JD) {
+         return CD(JD).indexOf(DD)
+       }
+   },
+   8208: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       for (var FD in DD)
+         if ({}.hasOwnProperty.call(DD, FD) && (!{}.hasOwnProperty.call(JD, FD) || DD[FD] !== JD[FD])) return !1;
+       for (var kD in JD)
+         if ({}.hasOwnProperty.call(JD, kD) && !{}.hasOwnProperty.call(DD, kD)) return !1;
+       return !0
+     }
+     FD.d(JD, {
+ ... (570 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 255];
+ export const ids = [155, 724];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L7` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L56) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L7)

```diff
-   41524: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => ip,
-       i: () => Fp
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
+ 
+     function sD() {}
+ 
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
+ 
+       function JD() {
+         return DD
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L9-L89` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/155.js#L58-L64) · [Before (L9-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L89)

```diff
-     gp(38115);
-     var Zp = gp(64),
-       Tp = gp(1946),
-       zp = gp(2611),
-       Op = gp(2670),
-       Dp = gp(18),
-       ap = gp(4239),
-       Bp = gp(41531),
-       Ip = gp(41537),
-       lp = gp(38078),
-       bp = gp(38111),
-       jp = gp(38140),
-       qp = gp(38132);
-     var Cp = gp(1620);
-     const ip = (0, Zp.memo)((function() {
-       var pp;
- ... (65 more removed lines; see GitHub link above)
+     var kD = FD(1942),
+       sD = FD(6352),
+       UD = FD(1447),
+       xD = FD(9462),
+       dD = FD(9436),
+       uD = FD(7630),
+       pD = FD(1349);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L92-L214` → after: `L67-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L67-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/155.js#L67-L89) · [Before (L92-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/155.js#L92-L214)

```diff
-       return zp.gameBridge.lookup("cameraZoom", null)
-     }
-     const rp = [{
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }, {
-         current: null
-       }],
-       dp = {
-         current: null
-       },
-       Vp = {
-         current: null
- ... (107 more removed lines; see GitHub link above)
+       const {
+         t: DD
+       } = (0, UD.I)(), JD = (0, kD.useNavigatePreserveSearch)();
+       return (0, dD.b)(), (0, pD.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, pD.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, pD.jsx)(sD.d, {
+             onClick: () => {
+               JD(uD.$)
+             },
+             children: DD("shaderPackListing:backToPacks")
+           })
+         }), (0, pD.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: DD("shaderPackListing:publishTitle")
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L26` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L35) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L26)

```diff
-   41736: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => vp,
-       f: () => Vp
-     });
-     var Zp = gp(3991),
-       Tp = gp(1946),
-       zp = gp(64),
-       Op = gp(9068),
-       Dp = gp(3953),
-       ap = gp(1662),
-       Bp = gp(2611),
-       Ip = gp(2552),
-       lp = gp(1954),
-       bp = gp(1521),
-       jp = gp(41740),
- ... (7 more removed lines; see GitHub link above)
+   9557: (DD, JD, FD) => {
+     function kD(DD) {
+       return kD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
+         return typeof DD
+       } : function(DD) {
+         return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
+       }, kD(DD)
+     }
+     Object.defineProperty(JD, "__esModule", {
+       value: !0
+     }), JD.default = void 0;
+     var sD = jD(FD(1319)),
+       UD = function(DD, JD) {
+         if (!JD && DD && DD.__esModule) return DD;
+         if (null === DD || "object" !== kD(DD) && "function" !== typeof DD) return {
+           default: DD
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L28-L31` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L37-L44) · [Before (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L28-L31)

```diff
-     function vp() {
-       const {
-         t: pp
-       } = (0, bp.D)(), [op, gp] = (0, zp.useState)(!1), [qp, vp] = (0, zp.useState)(null), [Rp, Fp] = (0, zp.useState)(1), [Ap, yp] = (0, zp.useState)(!1), [sp, Jp] = (0, zp.useState)(!1), Lp = (0, zp.useRef)(0), kp = (0, zp.useRef)(!1), Mp = (0, zp.useRef)(!1), np = (0, zp.useRe … [truncated]
+     function zD(DD) {
+       if ("function" !== typeof WeakMap) return null;
+       var JD = new WeakMap,
+         FD = new WeakMap;
+       return (zD = function(DD) {
+         return DD ? FD : JD
+       })(DD)
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L33-L35` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L46-L48) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L33-L35)

```diff
-       function mp() {
-         const pp = null !== qp && void 0 !== qp ? qp : "Rested Speed";
-         Bp.gameBridge.send("wakeUp", sp ? pp : null), Xp.current = null, gp(!1), vp(null), Fp(1), yp(!1), Jp(!1)
+     function jD(DD) {
+       return DD && DD.__esModule ? DD : {
+         default: DD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L46` → after: `L52-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L52-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L52-L79) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L38-L46)

```diff
-       function Wp() {
-         return !Ap && (mp(), !0)
-       }
-       return (0, Tp.f)("PlayerPhysicsTypeUpdate", (pp => {
-         pp !== Xp.current && (Xp.current = pp, pp === Op.l.SLEEPING ? (Mp.current || (Lp.current = Bp.gameBridge.lookup("cameraZoom", null), Mp.current = !0), kp.current = !0, Bp.gameBridge.send("setCameraZoom", 3), gp(!0), Fp(function() {
-           for (const pp of Bp.gameBridge.lookup("blocksStandingOn", null)) {
-             if (jp.e.leafBeds.includes(pp)) return console.log(`Found leaf bed: ${pp}`), 1;
-             if (jp.e.woolBeds.includes(pp)) return console.log(`Found woold bed: ${pp}`), 2;
-             if (jp.e.strongBeds.includes(pp)) return console.log(`Found strong bed ${pp}`), 3
+     function tD(DD, JD) {
+       var FD = "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
+       if (!FD) {
+         if (Array.isArray(DD) || (FD = function(DD, JD) {
+             if (!DD) return;
+             if ("string" === typeof DD) return eD(DD, JD);
+             var FD = Object.prototype.toString.call(DD).slice(8, -1);
+             "Object" === FD && DD.constructor && (FD = DD.constructor.name);
+             if ("Map" === FD || "Set" === FD) return Array.from(DD);
+             if ("Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD)) return eD(DD, JD)
+           }(DD)) || JD && DD && "number" === typeof DD.length) {
+           FD && (DD = FD);
+           var kD = 0,
+             sD = function() {};
+           return {
+             s: sD,
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L246-L256` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L82-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L82-L88) · [Before (L246-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L246-L256)

```diff
-       }, {
-         isOpen: Vp.e,
-         openButton: () => (0, Dp.i)("chat"),
-         aim: pp => {
-           Tp.e.Zl(Vp.f, pp)
-         },
-         commit: pp => {
-           Tp.e.Zl(Vp.i, pp)
-         },
-         close: () => {
-           Tp.e.Zl(Vp.h)
+         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }
+       var UD, xD = !0,
+         dD = !1;
+       return {
+         s: function() {
+           FD = FD.call(DD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L258-L263` → after: `L90-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L90-L92) · [Before (L258-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L258-L263)

```diff
-         keptOpenBy: [Fp]
-       }, {
-         isOpen: vp.q,
-         openButton: () => (0, Dp.i)("actionButton"),
-         aim: pp => {
-           Tp.e.Zl(vp.c, pp)
+         n: function() {
+           var DD = FD.next();
+           return xD = DD.done, DD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L265-L266` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L94-L95) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L265-L266)

```diff
-         commit: pp => {
-           Tp.e.Zl(vp.h, pp)
+         e: function(DD) {
+           dD = !0, UD = DD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L268-L389` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L97-L101) · [Before (L268-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L268-L389)

```diff
-         close: () => {
-           Tp.e.Zl(vp.d)
-         }
-       }],
-       sp = () => {
-         var pp;
-         return null !== (pp = yp.find((pp => pp.isOpen()))) && void 0 !== pp ? pp : null
-       },
-       Jp = pp => (0, Dp.L)(pp.openButton()),
-       Lp = (pp, op) => !(0, Ip.G)(pp.frame.values, op);
-     var kp = gp(18),
-       Mp = gp(2147),
-       np = gp(6381),
-       Xp = gp(11625),
-       mp = gp(11140),
-       Wp = gp(1894),
- ... (106 more removed lines; see GitHub link above)
+         f: function() {
+           try {
+             xD || null == FD.return || FD.return()
+           } finally {
+             if (dD) throw UD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L927-L963` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L108-L110) · [Before (L927-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L927-L963)

```diff
-       const gp = pp.queries.entityName(op);
-       if (gp === Tp.Ec) return;
-       const Op = pp.memoryData(pp.scratch(), 4 + gp, 4, "entity_name's answer");
-       if (!Op) return;
-       const Dp = Op.getUint32(0, !0),
-         ap = zp.decode(new Uint8Array(Op.buffer, Op.byteOffset + 4, gp));
-       return (0, Zp.d)(ap, !1, Dp === Tp.Id ? null : Dp)
-     }
- 
-     function ap(pp, op, gp) {
-       const Zp = Op.encode(gp);
-       if (Zp.length > Tp.yb) return !1;
-       const zp = pp.memoryView(Uint8Array, pp.scratch(), Zp.length, "has_effect's name");
-       return !!zp && (zp.set(Zp), 1 === pp.queries.hasEffect(op, Zp.length))
-     }
- 
- ... (21 more removed lines; see GitHub link above)
+       (null == JD || JD > DD.length) && (JD = DD.length);
+       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
+       return kD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L966-L968` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L113-L117) · [Before (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L966-L968)

```diff
-     function Op() {
-       var pp;
-       null === (pp = Zp) || void 0 === pp || pp()
+     function yD(DD, JD) {
+       for (var FD = 0; FD < JD.length; FD++) {
+         var kD = JD[FD];
+         kD.enumerable = kD.enumerable || !1, kD.configurable = !0, "value" in kD && (kD.writable = !0), Object.defineProperty(DD, kD.key, kD)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1031` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L121-L123) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1031)

```diff
-       return !ArrayBuffer.isView(pp) || pp instanceof DataView ? Array.isArray(pp) ? pp.map((pp => op(pp))) : pp : Array.from(pp, (pp => op(pp)))
+       return hD = Object.setPrototypeOf || function(DD, JD) {
+         return DD.__proto__ = JD, DD
+       }, hD(DD, JD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1035-L1038` → after: `L127-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L127-L147) · [Before (L1035-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1035-L1038)

```diff
-       if ("string" !== typeof pp) return pp;
-       for (let op = 0; op < pp.length; op++) {
-         const gp = pp.charCodeAt(op);
-         if (gp >= 55296 && gp <= 57343) return ap.decode(Dp.encode(pp))
+       var JD = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (DD) {
+           return !1
+         }
+       }();
+       return function() {
+         var FD, sD = BD(DD);
+         if (JD) {
+           var UD = BD(this).constructor;
+           FD = Reflect.construct(sD, arguments, UD)
+         } else FD = sD.apply(this, arguments);
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1103-L1104` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L157-L159) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1103-L1104)

```diff
-       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.tD), Op(op.eD), Op(op.policy), Op(op.fD), zp(op.KD, (pp => Op(pp)))];
-       var op
+       return BD = Object.setPrototypeOf ? Object.getPrototypeOf : function(DD) {
+         return DD.__proto__ || Object.getPrototypeOf(DD)
+       }, BD(DD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1107-L1127` → after: `L162-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L162-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L162-L200) · [Before (L1107-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1107-L1127)

```diff
-     function Rp(pp) {
-       return lp(pp)
-     }
- 
-     function Fp(pp) {
-       return lp(pp)
-     }
- 
-     function Ap(pp) {
-       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.zD)];
-       var op
-     }
- 
-     function yp(pp) {
-       return pp
-     }
- ... (5 more removed lines; see GitHub link above)
+     function LD(DD, JD, FD) {
+       return JD in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : DD[JD] = FD, DD
+     }
+     var SD = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+           },
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1129-L1130` → after: `L202-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L202-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L202-L465) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1129-L1130)

```diff
-     function Jp(pp) {
-       return Op(pp)
+         function xD(DD, JD) {
+           var FD;
+           return function(DD, JD) {
+             if (!(DD instanceof JD)) throw new TypeError("Cannot call a class as a function")
+           }(this, xD), LD(GD(FD = UD.call(this, DD, JD)), "handleFormat", (function(DD) {
+             var JD = FD.props.format;
+             return JD ? JD(DD) : DD
+           })), LD(GD(FD), "handleUpdate", (function() {
+             if (FD.slider) {
+               var DD = FD.props.orientation,
+                 JD = (0, uD.capitalize)(SD.orientation[DD].dimension),
+                 kD = FD.slider["offset".concat(JD)],
+                 sD = FD.handle["offset".concat(JD)];
+               FD.setState({
+                 limit: kD - sD,
+                 grab: sD / 2
+ ... (248 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1133-L1135` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L471) · [Before (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1133-L1135)

```diff
-     function Lp(pp) {
-       return bp(pp)
-     }
+     function sD() {}
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1137-L1139` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L473-L480) · [Before (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1137-L1139)

```diff
-     function kp(pp) {
-       return bp(pp)
-     }
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1141-L1143` → after: `L482-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L482-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L482-L509) · [Before (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1141-L1143)

```diff
-     function Mp(pp) {
-       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.OD)];
-       var op
+       function JD() {
+         return DD
+       }
+       DD.isRequired = DD;
+       var FD = {
+         array: DD,
+         bigint: DD,
+         bool: DD,
+         func: DD,
+         number: DD,
+         object: DD,
+         string: DD,
+         symbol: DD,
+         any: DD,
+         arrayOf: JD,
+         element: DD,
+ ... (12 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1146-L1151` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L581-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L581-L583) · [Before (L1146-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1146-L1151)

```diff
-     function np(pp) {
-       return (Ip ??= (0, Zp.d)().map((pp => pp.name)), Ip).map((op => {
-         return "string" === typeof(gp = pp[op]) ? Op(gp) : zp(gp, Bp);
-         var gp
-       }))
-     }
+             function UD() {
+               FD && (FD = !1, DD()), kD && uD()
+             }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1153-L1155` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L585-L587) · [Before (L1153-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1153-L1155)

```diff
-     function Xp(pp) {
-       return Op(pp)
-     }
+             function dD() {
+               xD(UD)
+             }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1157-L1160` → after: `L589-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L589-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L589-L649) · [Before (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1157-L1160)

```diff
-     function mp(pp) {
-       return null === (op = pp) || "object" !== typeof op ? op : [Op(op.Ea), Op(op.ha)];
-       var op
-     }
+             function uD() {
+               var DD = Date.now();
+               if (FD) {
+                 if (DD - sD < 2) return;
+                 kD = !0
+               } else FD = !0, kD = !1, setTimeout(dD, JD);
+               sD = DD
+             }
+             return uD
+           }(this.refresh.bind(this), 20)
+         }
+         return DD.prototype.addObserver = function(DD) {
+           ~this.observers_.indexOf(DD) || this.observers_.push(DD), this.connected_ || this.connect_()
+         }, DD.prototype.removeObserver = function(DD) {
+           var JD = this.observers_,
+             FD = JD.indexOf(DD);
+ ... (45 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1163-L1169` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L652) · [Before (L1163-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1163-L1169)

```diff
-       return null === (op = pp) || "object" !== typeof op ? op : [op.oa, op.ga, op.Ta];
-       var op
-     }
-   },
-   41747: (pp, op, gp) => {
-     function Zp(pp) {
-       return pp.includes("Leaf Bed")
+       return parseFloat(DD) || 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1173` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L656-L659) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1173)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
+       for (var JD = [], FD = 1; FD < arguments.length; FD++) JD[FD - 1] = arguments[FD];
+       return JD.reduce((function(JD, FD) {
+         return JD + eD(DD["border-" + FD + "-width"])
+       }), 0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1177` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L663-L686) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1177)

```diff
-       return pp.includes(" Strongbed")
+       var JD = DD.clientWidth,
+         FD = DD.clientHeight;
+       if (!JD && !FD) return tD;
+       var kD = jD(DD).getComputedStyle(DD),
+         sD = function(DD) {
+           for (var JD = {}, FD = 0, kD = ["top", "right", "bottom", "left"]; FD < kD.length; FD++) {
+             var sD = kD[FD],
+               UD = DD["padding-" + sD];
+             JD[sD] = eD(UD)
+           }
+           return JD
+         }(kD),
+         UD = sD.left + sD.right,
+         xD = sD.top + sD.bottom,
+         dD = eD(kD.width),
+         uD = eD(kD.height);
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1181` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L695-L698) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1181)

```diff
-       return Zp(pp) || Tp(pp) || zp(pp)
+       return sD ? rD(DD) ? function(DD) {
+         var JD = DD.getBBox();
+         return BD(0, 0, JD.width, JD.height)
+       }(DD) : hD(DD) : tD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1198-L1211` → after: `L701-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L701-L707) · [Before (L1198-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1198-L1211)

```diff
-     function Op() {
-       if (null !== zp) return zp;
-       const pp = [],
-         op = [],
-         gp = [],
-         Op = [];
-       for (const zp of Object.keys(Tp.q))(0, Zp.e)(zp) ? pp.push(zp) : (0, Zp.l)(zp) && op.push(zp), (0, Zp.i)(zp) && gp.push(zp), (zp.includes(" Bed Head") || zp.includes(" Strongbed Head")) && Op.push(zp);
-       return zp = {
-         leafBeds: pp,
-         woolBeds: op,
-         strongBeds: gp,
-         beds: [...pp, ...op, ...gp],
-         bedHeads: Op
-       }, zp
+     function BD(DD, JD, FD, kD) {
+       return {
+         x: DD,
+         y: JD,
+         width: FD,
+         height: kD
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1213-L1227` → after: `L709-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L709-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L709-L743) · [Before (L1213-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1213-L1227)

```diff
-     const Dp = {
-       get leafBeds() {
-         return Op().leafBeds
-       },
-       get woolBeds() {
-         return Op().woolBeds
-       },
-       get strongBeds() {
-         return Op().strongBeds
-       },
-       get beds() {
-         return Op().beds
-       },
-       get bedHeads() {
-         return Op().bedHeads
+     var LD = function() {
+         function DD(DD) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = BD(0, 0, 0, 0), this.target = DD
+         }
+         return DD.prototype.isActive = function() {
+           var DD = GD(this.target);
+           return this.contentRect_ = DD, DD.width !== this.broadcastWidth || DD.height !== this.broadcastHeight
+         }, DD.prototype.broadcastRect = function() {
+           var DD = this.contentRect_;
+           return this.broadcastWidth = DD.width, this.broadcastHeight = DD.height, DD
+         }, DD
+       }(),
+       SD = function(DD, JD) {
+         var FD = function(DD) {
+           var JD = DD.x,
+             FD = DD.y,
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1229-L1280` → after: `L745-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L745-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/156.js#L745-L799) · [Before (L1229-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/156.js#L1229-L1280)

```diff
-       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
-     }
-   },
-   42964: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => zp,
-       e: () => Dp
-     });
-     var Zp = gp(441),
-       Tp = gp(12454);
-     const zp = new Set(Tp.o),
-       Op = new Map;
- 
-     function Dp(pp, op) {
-       let gp = Op.get(op);
-       void 0 === gp && (gp = new Map, Op.set(op, gp));
- ... (36 more removed lines; see GitHub link above)
+       fD = function() {
+         function DD(DD, JD, FD) {
+           if (this.activeObservations_ = [], this.observations_ = new kD, "function" !== typeof DD) throw new TypeError("The callback provided as parameter 1 is not a function.");
+           this.callback_ = DD, this.controller_ = JD, this.callbackCtx_ = FD
+         }
+         return DD.prototype.observe = function(DD) {
+           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+           if ("undefined" !== typeof Element && Element instanceof Object) {
+             if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
+             var JD = this.observations_;
+             JD.has(DD) || (JD.set(DD, new LD(DD)), this.controller_.addObserver(this), this.controller_.refresh())
+           }
+         }, DD.prototype.unobserve = function(DD) {
+           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
+           if ("undefined" !== typeof Element && Element instanceof Object) {
+             if (!(DD instanceof jD(DD).Element)) throw new TypeError('parameter 1 is not of type "Element".');
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L21` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L5-L14) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L4-L21)

```diff
-   9408: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op,
-       f: () => Dp
-     });
-     var Zp = gp(106);
-     const Tp = "AW-16469618203",
-       zp = !(0, Zp.isMobileApp)();
- 
-     function Op() {
-       zp && window.gtag("config", Tp)
-     }
- 
-     function Dp() {
-       zp && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Tp}/ipUBCJKWoJUZEJvcqa09`
- ... (2 more removed lines; see GitHub link above)
+   41276: (DD, JD) => {
+     var FD = "anchor",
+       kD = [9875],
+       sD = "f13d",
+       UD = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     JD.e = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [576, 512, kD, sD, UD]
+     }, JD.h = JD.e
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L23-L27` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L16-L18) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L23-L27)

```diff
-   41261: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp,
-       h: () => Op,
-       l: () => Dp
+   9838: (DD, JD) => {
+     Object.defineProperty(JD, "__esModule", {
+       value: !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L29-L45` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L20-L28) · [Before (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L29-L45)

```diff
-     let Zp = !1;
-     const Tp = [];
- 
-     function zp() {
-       return Zp
-     }
- 
-     function Op(pp) {
-       if (Zp === pp) return !1;
-       Zp = pp;
-       for (const op of Tp) op();
-       return !0
-     }
- 
-     function Dp(pp) {
-       Tp.push(pp)
- ... (1 more removed lines; see GitHub link above)
+     var FD = "bolt",
+       kD = [9889, "zap"],
+       sD = "f0e7",
+       UD = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     JD.definition = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [448, 512, kD, sD, UD]
+     }, JD.faBolt = JD.definition, JD.prefix = "fas", JD.iconName = FD, JD.width = 448, JD.height = 512, JD.ligatures = kD, JD.unicode = sD, JD.svgPathData = UD, JD.aliases = kD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L47-L80` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L30-L39) · [Before (L47-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L47-L80)

```diff
-   41244: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp,
-       h: () => Op,
-       i: () => ap
-     });
-     var Zp = gp(41246);
-     let Tp = 0;
-     const zp = new Set;
- 
-     function Op(pp) {
-       Tp++;
-       const op = (0, Zp.f)(),
-         gp = () => {
-           if (op(), Tp--, 0 === Tp)
-             for (const pp of [...zp]) pp()
- ... (18 more removed lines; see GitHub link above)
+   9929: (DD, JD) => {
+     var FD = "circle",
+       kD = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       sD = "f111",
+       UD = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     JD.b = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [512, 512, kD, sD, UD]
+     }, JD.f = JD.b
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L82-L102` → after: `L41-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L41-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L41-L105) · [Before (L82-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L82-L102)

```diff
-   41227: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op,
-       i: () => zp
-     });
-     const Zp = 2;
- 
-     function Tp(pp) {
-       var op;
-       return !0 !== (null === pp || void 0 === pp ? void 0 : pp.saveData) && !/2g$/.test(null !== (op = null === pp || void 0 === pp ? void 0 : pp.effectiveType) && void 0 !== op ? op : "")
-     }
- 
-     function zp() {
-       return Tp(navigator.connection)
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+   41285: (DD, JD) => {
+     var FD = "cloud",
+       kD = [9729],
+       sD = "f0c2",
+       UD = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     JD.d = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [576, 512, kD, sD, UD]
+     }, JD.h = JD.d
+   },
+   41287: (DD, JD) => {
+     var FD = "club",
+       kD = [9827],
+       sD = "f327",
+       UD = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L104-L111` → after: `L107-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L107-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L107-L120) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L104-L111)

```diff
-   41224: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       loadCharacterCustomisationUI: () => co,
-       loadCharacterPreview: () => Go,
-       loadGameAheadOfCode: () => Wo,
-       matchmakeAndPlay: () => uo,
-       matchmakeForAhead: () => Oo,
-       setUpGame: () => wo
+   10605: (DD, JD) => {
+     var FD = "moon",
+       kD = [127769, 9214],
+       sD = "f186",
+       UD = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     JD.e = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [512, 512, kD, sD, UD]
+     }, JD.f = JD.e
+   },
+   9711: (DD, JD) => {
+     Object.defineProperty(JD, "__esModule", {
+       value: !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L113-L313` → after: `L122-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L122-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L122-L196) · [Before (L113-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L113-L313)

```diff
-     var Zp = gp(1571),
-       Tp = gp(762),
-       zp = gp(18),
-       Op = gp(6898),
-       Dp = gp(41227),
-       ap = gp(1050),
-       Bp = gp(6298),
-       Ip = gp(5604),
-       lp = gp(5614),
-       bp = gp(5574),
-       jp = gp(5626);
-     var qp = gp(106),
-       Cp = gp(33),
-       ip = gp(5617);
-     const Up = "shaderPackListingCheckedAt",
-       rp = 36e5;
- ... (185 more removed lines; see GitHub link above)
+     var FD = "plus",
+       kD = [10133, 61543, "add"],
+       sD = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     JD.definition = {
+       prefix: "fas",
+       iconName: FD,
+       icon: [448, 512, kD, "2b", sD]
+     }, JD.faPlus = JD.definition, JD.prefix = "fas", JD.iconName = FD, JD.width = 448, JD.height = 512, JD.ligatures = kD, JD.unicode = "2b", JD.svgPathData = sD, JD.aliases = kD
+   },
+   10872: (DD, JD) => {
+     var FD = "snowflake",
+       kD = [10052, 10054],
+       sD = "f2dc",
+       UD = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     JD.c = {
+       prefix: "fas",
+ ... (59 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L315-L345` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L198-L200) · [Before (L315-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L315-L345)

```diff
-       const op = Xp.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(pp);
-       return op.isError() ? Zp.b.errorWithCode(op.asError().message, Tp.o.CONNECT_TO_GAME_SERVER, {
-         severity: "medium"
-       }) : Zp.b.value(op.getValue())
-     }
-     window.leaveGame = () => {
-       (0, Mp.m)("/")
-     };
-     var ao = gp(2637),
-       Bo = gp(432),
-       Io = gp(41261),
-       bo = gp(2353),
-       jo = gp(2147),
-       qo = gp(2573);
- 
-     function Co() {
- ... (15 more removed lines; see GitHub link above)
+       if (DD && "object" === typeof DD) {
+         var JD = DD.which || DD.keyCode || DD.charCode;
+         JD && (DD = JD)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L347-L397` → after: `L202-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L202-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L202-L294) · [Before (L347-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L347-L397)

```diff
-     }
- 
-     function yo() {
-       return new Promise((pp => {
-         (0, Uo.r)(pp)
-       }))
-     }
- 
-     function so() {
-       (0, Op.d)() || (0, Ro.loadWasmPlayAhead)().catch((pp => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", pp)
-       }))
-     }
- 
-     function Jo(pp) {
-       Fo || (0, vo.c)({
- ... (35 more removed lines; see GitHub link above)
+       if ("number" === typeof DD) return xD[DD];
+       var FD, UD = String(DD);
+       return (FD = kD[UD.toLowerCase()]) ? FD : (FD = sD[UD.toLowerCase()]) || (1 === UD.length ? UD.charCodeAt(0) : void 0)
+     }
+     FD.isEventKey = function(DD, JD) {
+       if (DD && "object" === typeof DD) {
+         var FD = DD.which || DD.keyCode || DD.charCode;
+         if (null === FD || void 0 === FD) return !1;
+         if ("string" === typeof JD) {
+           var UD;
+           if (UD = kD[JD.toLowerCase()]) return UD === FD;
+           if (UD = sD[JD.toLowerCase()]) return UD === FD
+         } else if ("number" === typeof JD) return JD === FD;
+         return !1
+       }
+     };
+ ... (77 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L399-L401` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L296) · [Before (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L399-L401)

```diff
-     function co() {
-       return Promise.all([gp.e(277), gp.e(284)]).then((() => gp(54565)))
-     }
+     function sD() {}
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L403-L611` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L298-L303) · [Before (L403-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L403-L611)

```diff
-     function Go() {
-       return gp.e(277).then((() => gp(54572)))
-     }
-     async function wo() {
-       return await async function() {
-         if ((0, Uo.f)()) {
-           if ((0, Dp.i)()) try {
-             await (0, Uo.n)("wasm loads ahead");
-             const pp = await (0, Ro.importClientLoad)();
-             Fo = !0, await Promise.race([pp.startLoadAheadOfJoin(Ao()), yo()]), await (0, Uo.n)("wasm previews");
-             const {
-               pagePreviews: op
-             } = await Promise.all([gp.e(199), gp.e(104), gp.e(119), gp.e(273), gp.e(292), gp.e(179), gp.e(125), gp.e(270), gp.e(271), gp.e(107), gp.e(56), gp.e(178), gp.e(295), gp.e(82)]).then((() => gp(54578)));
-             op().prefetch((0, Uo.f)() ? Uo.n : void 0)
-           } catch (pp) {
-             console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", pp)
- ... (193 more removed lines; see GitHub link above)
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L663-L684` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L307-L308) · [Before (L663-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L663-L684)

```diff
-     function uo() {
-       return (0, Ro.loadWasmPlay)().catch((() => {})), Ho(...arguments)
-     }
-   },
-   9088: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Ip,
-       f: () => jp
-     });
-     var Zp = gp(9096),
-       Tp = gp(33),
-       zp = gp(848),
-       Op = gp(1549),
-       Dp = gp(2478),
-       ap = gp(9091),
-       Bp = gp(2425);
- ... (6 more removed lines; see GitHub link above)
+       function JD() {
+         return DD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L686-L687` → after: `L310-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L310-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L310-L334) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L686-L687)

```diff
-       const op = await pp.json().catch((() => null));
-       return "object" === typeof op && null !== op && Number.isFinite(op.version) ? "ours" : "other"
+       DD.isRequired = DD;
+       var FD = {
+         array: DD,
+         bigint: DD,
+         bool: DD,
+         func: DD,
+         number: DD,
+         object: DD,
+         string: DD,
+         symbol: DD,
+         any: DD,
+         arrayOf: JD,
+         element: DD,
+         elementType: DD,
+         instanceOf: JD,
+         node: DD,
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L857-L911` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L337-L338) · [Before (L857-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L857-L911)

```diff
-   41241: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => bp,
-       e: () => Ip,
-       f: () => jp,
-       h: () => lp
-     });
-     var Zp = gp(441),
-       Tp = gp(1184),
-       zp = gp(1274),
-       Op = gp(33);
-     const Dp = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
- ... (39 more removed lines; see GitHub link above)
+   7727: (DD, JD, FD) => {
+     DD.exports = FD(7736)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L913-L998` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L340-L341) · [Before (L913-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L913-L998)

```diff
-   41232: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Fp,
-       f: () => Ap
-     });
-     var Zp = gp(792),
-       Tp = gp(133),
-       zp = gp(1077),
-       Op = gp(784),
-       Dp = gp(3917),
-       ap = gp(441),
-       Bp = gp(798),
-       Ip = gp(2453),
-       lp = gp(1689),
-       bp = gp(6639),
-       jp = gp(106),
- ... (70 more removed lines; see GitHub link above)
+   7739: DD => {
+     DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L1000` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L343) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L1000)

```diff
-   41265: (pp, op, gp) => {
+   42176: (DD, JD, FD) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L1004-L1045` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L347-L366) · [Before (L1004-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L1004-L1045)

```diff
-     var Zp = gp(1682);
- 
-     function Tp(pp) {
-       const op = Math.round(performance.now());
-       if ("finish" === pp.step) {
-         const {
-           tookMs: gp,
-           ...Tp
-         } = pp;
-         (0, Zp.logClientMeasurement)("wasm_load_ahead", {
-           ms: op,
-           took: Math.round(gp)
-         }, Tp)
-       } else(0, Zp.logClientMeasurement)("wasm_load_ahead", {
-         ms: op
-       }, pp)
- ... (26 more removed lines; see GitHub link above)
+     var kD = FD(66);
+     const sD = kD.useLayoutEffect;
+     const UD = function(DD) {
+       var JD = (0, kD.useRef)(DD);
+       return sD((function() {
+         JD.current = DD
+       })), JD
+     };
+     var xD = function(DD) {
+       var JD = UD(DD);
+       (0, kD.useEffect)((function() {
+         var DD = function(DD) {
+           var FD;
+           if (null != JD.current && (FD = JD.current(DD)), DD.defaultPrevented && (DD.returnValue = ""), "string" === typeof FD) return DD.returnValue = FD, FD
+         };
+         return window.addEventListener("beforeunload", DD),
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L1049-L1058` → after: `L369-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L369-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/157.js#L369-L482) · [Before (L1049-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/157.js#L1049-L1058)

```diff
-   41252: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Tp
-     });
-     var Zp = gp(129);
- 
-     function Tp(pp) {
-       var op, gp;
-       return null !== (op = null === (gp = (0, Zp.o)(pp)) || void 0 === gp ? void 0 : gp.defaultListedVariation) && void 0 !== op ? op : pp
-     }
+   42104: DD => {
+     var JD, FD = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       kD = /OS X/.test(FD),
+       sD = /Opera/.test(FD),
+       UD = !/like Gecko/.test(FD) && !sD,
+       xD = DD.exports = {
+         0: kD ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+         12: "<clear>",
+ ... (98 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158];
+ export const ids = [158, 159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   9091: (pp, op, gp) => {
+   7748: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L6-L64` → after: `L6-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L6-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L6-L27) · [Before (L6-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L6-L64)

```diff
-       d: () => Op,
-       g: () => Tp,
-       h: () => zp
-     });
-     var Zp = gp(1190);
-     class Tp extends Error {
-       constructor(pp) {
-         super("The game server didn't answer in time"), this.leg = pp, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const zp = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
- ... (43 more removed lines; see GitHub link above)
+       b: () => xD,
+       d: () => UD
+     });
+     var kD = FD(1455),
+       sD = FD(1927);
+     async function UD(DD, JD) {
+       try {
+         return await sD.b.getGame(DD, JD, !0)
+       } catch (FD) {
+         if ((0, sD.e)(FD)) throw FD;
+         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
+       }
+     }
+     async function xD(DD) {
+       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
+         headers: {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L67` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L30) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L67)

```diff
-   40561: (pp, op, gp) => {
+   12317: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L70-L77` → after: `L33-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L33-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L33-L128) · [Before (L70-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L70-L77)

```diff
-       f: () => Tp,
-       j: () => zp
-     });
-     const Zp = 1024,
-       Tp = 1024 * Zp;
- 
-     function zp(pp) {
-       return (pp / Tp).toFixed(1)
+       e: () => uD,
+       g: () => pD,
+       k: () => jD,
+       m: () => eD
+     });
+     var kD = FD(708),
+       sD = FD(1490),
+       UD = FD(2514);
+     const xD = 5e3;
+ 
+     function dD(DD) {
+       return DD.code !== kD.g.REQUEST_TO_MATCHMAKING || !0 === DD.debugResult.yD ? null : void 0 !== DD.debugResult.error ? (0, UD.f)(DD.debugResult.error) ? "unreachable" : null : DD.message === kD.i || DD.message === kD.f ? "noServer" : null
+     }
+ 
+     function uD(DD, JD) {
+       return sD.d.errorWithCode(DD, kD.g.REQUEST_TO_MATCHMAKING, {
+ ... (80 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L80-L110` → after: `L131-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L131-L137) · [Before (L80-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L80-L110)

```diff
-   40835: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp,
-       f: () => ap,
-       g: () => Dp,
-       h: () => Op,
-       j: () => Bp,
-       m: () => Ip
-     });
-     var Zp = gp(937);
-     const Tp = 32 * gp(40561).f,
-       zp = 6144,
-       Op = 4608,
-       Dp = 512,
-       ap = function() {
-         const pp = bp(Zp.e.maxChunkHorizAddDistance + 1, Zp.e.maxChunkVertAddDistance + 1);
- ... (15 more removed lines; see GitHub link above)
+   44226: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       gamePackSource: () => sD
+     });
+     var kD = FD(7748);
+ 
+     function sD(DD) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L112-L133` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L139-L141) · [Before (L112-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L112-L133)

```diff
-         horizontal: gp,
-         vertical: Tp
-       }
-     }
- 
-     function lp(pp) {
-       return pp - Math.floor(pp / 6)
-     }
- 
-     function bp(pp, op) {
-       const gp = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && op >= 2 && pp >= 2.5,
-         Zp = Math.max(pp, op);
-       let Tp = 0;
-       for (let zp = -Zp; zp <= Zp; zp++)
-         for (let Op = -Zp; Op <= Zp; Op++)
-           for (let Dp = -Zp; Dp <= Zp; Dp++) jp(pp, op, zp, gp && 1 === Math.abs(Op) ? 0 : Op, Dp) && Tp++;
- ... (6 more removed lines; see GitHub link above)
+         packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
+         fetchPack: kD.b
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L136-L177` → after: `L144-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L144-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L144-L238) · [Before (L136-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L136-L177)

```diff
-   40843: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Ap,
-       k: () => vp,
-       n: () => rp,
-       r: () => Rp,
-       w: () => bp
-     });
-     var Zp = gp(40561),
-       Tp = gp(40835);
-     const zp = 64 * Zp.c,
-       Op = 40 * Zp.f,
-       Dp = 36 * Zp.f,
-       ap = 20 * Zp.f,
-       Bp = 2 * Zp.f,
-       Ip = 5 * Zp.f;
- ... (26 more removed lines; see GitHub link above)
+   56451: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       fetchGuestContext: () => yD,
+       guestJoinTarget: () => fD,
+       guestJoinWithPack: () => rD,
+       guestPackForGame: () => hD,
+       invalidateGuestTrafficCode: () => SD
+     });
+     var kD = FD(1490),
+       sD = FD(1455),
+       UD = FD(1927),
+       xD = FD(105),
+       dD = FD(41842),
+       uD = FD(12317),
+       pD = FD(1393),
+       zD = FD(41482),
+ ... (79 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L179-L401` → after: `L240-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L240-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/158.js#L240-L247) · [Before (L179-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/158.js#L179-L401)

```diff
- 
-     function vp(pp) {
-       return pp >= Tp.e ? dp : Vp
-     }
-     const Sp = 2 * zp;
- 
-     function Rp(pp, op, gp) {
-       return pp + op + Sp > gp
-     }
-     const Fp = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? pp => {
-         requestIdleCallback(pp)
-       } : null
-     };
-     class Ap {
- ... (207 more removed lines; see GitHub link above)
+       return {
+         target: {
+           ...await (0, tD.g)(zD, rD, FD, !1),
+           postCookies: LD
+         },
+         matchedAt: yD,
+         freshMs: tD.d
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   41018: (pp, op, gp) => {
+   7748: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L8-L669` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L16) · [Before (L8-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L8-L669)

```diff
-     var Zp = gp(1607),
-       Tp = gp(1390),
-       zp = gp(1396),
-       Op = gp.n(zp),
-       Dp = gp(64),
-       ap = gp(2011),
-       Bp = gp(4861),
-       Ip = gp(1521),
-       lp = gp(4036),
-       bp = gp(1962),
-       jp = gp(4782),
-       qp = gp(4537),
-       Cp = gp(4904),
-       ip = gp(1437),
-       Up = gp(1620);
-     const rp = 15e3,
- ... (646 more removed lines; see GitHub link above)
+     var kD = FD(1455),
+       sD = FD(1927);
+     async function UD(DD, JD) {
+       try {
+         return await sD.b.getGame(DD, JD, !0)
+       } catch (FD) {
+         if ((0, sD.e)(FD)) throw FD;
+         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L672-L965` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L19-L22) · [Before (L672-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L672-L965)

```diff
- 
-     function Go(pp) {
-       var op, gp, Zp;
-       return null !== (op = null !== (gp = (0, no.j)() ? function(pp) {
-         for (const [op, gp] of Object.entries(Xo)) {
-           const Zp = [op, ...gp.map((pp => (0, oo.Mb)(op, pp)))];
-           if (Zp.includes(pp)) return Zp
-         }
-         return null
-       }(pp) : null) && void 0 !== gp ? gp : null === (Zp = ao.e[pp]) || void 0 === Zp ? void 0 : Zp.listedVariations) && void 0 !== op ? op : null
-     }
-     const wo = (0, Bo.c)() ? (0, Up.lazy)((() => Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(282)]).then((() => gp(54237))))) : null;
- 
-     function Po() {
-       const {
-         gameNameWithVariation: pp
- ... (278 more removed lines; see GitHub link above)
+     async function xD(DD) {
+       const JD = await fetch(`${kD.clientSideServerUrls.s3Url}/${DD}`, {
+         headers: {
+           Accept: "application/json"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L991-L1423` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L25-L27) · [Before (L991-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L991-L1423)

```diff
-       return (0, mp.jsx)(mp.Fragment, {
-         children: (0, mp.jsxs)("article", {
-           className: Cp()("GameInformation", {
-             GameInformationFadeIn: pg,
-             GameInformationReleaseCountdown: "releaseCountdown" === (null === (qp = No.countdownInformation) || void 0 === qp ? void 0 : qp.type)
-           }),
-           children: [Jg && (0, mp.jsx)(vp.c, {
-             meta: Jg
-           }), (0, mp.jsxs)("div", {
-             className: "GameInformationInner",
-             children: [(0, mp.jsxs)("div", {
-               className: "GameInformationTop",
-               children: [(0, mp.jsxs)("div", {
-                 className: "GameInformationTopBackgroundContainer",
-                 children: [(0, mp.jsx)("div", {
-                   className: "GameInformationTopBackgroundColor"
- ... (417 more removed lines; see GitHub link above)
+       if (404 === JD.status || 403 === JD.status) return null;
+       if (!JD.ok) throw new Error(`Failed to download the texture pack (${JD.status})`);
+       return await JD.json()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1426-L1428` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L30-L32) · [Before (L1426-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L1426-L1428)

```diff
-   9112: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => dp
+   44226: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       gamePackSource: () => sD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1430-L1500` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L34) · [Before (L1430-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L1430-L1500)

```diff
-     var Zp = gp(64),
-       Tp = gp(1954),
-       zp = gp(2011),
-       Op = gp(2958),
-       Dp = gp(1437),
-       ap = gp(1962),
-       Bp = gp(1847),
-       Ip = gp(1875),
-       lp = gp(1396),
-       bp = gp.n(lp),
-       jp = gp(9105),
-       qp = gp(1620);
- 
-     function Cp(pp) {
-       let {
-         info: op,
- ... (55 more removed lines; see GitHub link above)
+     var kD = FD(7748);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1618-L1771` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/159.js#L38-L39) · [Before (L1618-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/159.js#L1618-L1771)

```diff
-         statusText: op => pp(zp[op]),
-         rowText: gp => {
-           const zp = (pp, gp) => (0, Zp.bb)((0, Tp.o)(op.code, pp), 0, gp),
-             Op = (op, gp) => null === gp ? op : pp("studio:approvalWithMinDays", {
-               value: op,
-               days: gp
-             });
-           switch (gp.kind) {
-             case "ownerAccountAge": {
-               const op = gp.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: pp("studio:approvalAccountAgeLabel"),
-                 value: Op(pp(op, {
-                   age: zp(op, gp.accountAgeMs)
-                 }), gp.minAccountAgeDays)
-               }
- ... (138 more removed lines; see GitHub link above)
+         packKey: async JD => (await (0, kD.d)(DD, JD)).customTexturePackKey,
+         fetchPack: kD.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L55) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   37774: (pp, op, gp) => {
+   7781: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD,
+       f: () => pD
+     });
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(5864),
+       uD = FD(1349);
+ 
+     function pD() {
+       return !(0, xD.isMobile)()
+     }
+ 
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L7-L11` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L58) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L7-L11)

```diff
-       g: () => bp,
-       i: () => Ip,
-       k: () => Dp,
-       l: () => lp,
-       n: () => Op
+       g: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L13-L43` → after: `L60-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L60-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L60-L123) · [Before (L13-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L13-L43)

```diff
-     var Zp = gp(2348);
-     let Tp = !1;
-     const zp = [];
- 
-     function Op(pp) {
-       if (pp !== Tp) {
-         Tp = pp;
-         for (const pp of zp) pp()
-       }
-     }
- 
-     function Dp(pp) {
-       zp.push(pp)
-     }
- 
-     function ap() {
- ... (15 more removed lines; see GitHub link above)
+     var kD = FD(1788),
+       sD = FD(7772),
+       UD = FD(1349);
+     const xD = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function dD(DD) {
+       let {
+         diagnostics: JD,
+         more: FD = 0,
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L46-L538` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L126) · [Before (L46-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L46-L538)

```diff
-   11696: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op,
-       d: () => zp
-     });
-     var Zp = gp(2581);
-     const Tp = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       zp = pp => "string" === typeof pp.icon && "" !== pp.icon && "string" === typeof pp.keycode && Tp.test(pp.keycode),
-       Op = pp => "Space" === pp ? "_" : Zp.g[pp]
-   },
-   41261: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp,
-       h: () => Op,
-       l: () => Dp
-     });
- ... (477 more removed lines; see GitHub link above)
+   9471: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L543-L544` → after: `L131-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L131-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L131-L224) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L543-L544)

```diff
-     const Zp = .12,
-       Tp = 1 - 2 * Zp
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(7723),
+       dD = FD(1875),
+       uD = FD(1788),
+       pD = FD(1447),
+       zD = FD(9476),
+       jD = FD(5924),
+       tD = FD(7772),
+       eD = FD(7781),
+       yD = FD(1349);
+ 
+     function hD(DD) {
+       let {
+         busy: JD,
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L546-L575` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L226) · [Before (L546-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L546-L575)

```diff
-   41879: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op,
-       f: () => Dp,
-       i: () => ap
-     });
-     const Zp = new Map,
-       Tp = [];
- 
-     function zp() {
-       for (const pp of Tp) pp()
-     }
- 
-     function Op(pp) {
-       var op;
-       return Zp.set(pp, (null !== (op = Zp.get(pp)) && void 0 !== op ? op : 0) + 1), zp(), () => {
- ... (14 more removed lines; see GitHub link above)
+   7772: (DD, JD, FD) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L579-L583` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L230) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L579-L583)

```diff
-       e: () => lp,
-       h: () => Bp,
-       j: () => Op,
-       k: () => Ip,
-       o: () => ap
+       f: () => UD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L585-L593` → after: `L232-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L232-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L232-L268) · [Before (L585-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L585-L593)

```diff
-     let Zp = null,
-       Tp = null,
-       zp = null;
- 
-     function Op(pp) {
-       Zp = pp
-     }
- 
-     function Dp() {
+     var kD = FD(5579);
+     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
+ 
+     function UD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kD = {};
+       for (const sD in FD) kD[sD] = `\0${sD}\0`;
+       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     }
+ 
+     function xD(DD) {
+       return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+     }
+ 
+     function dD(DD) {
+       const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L597-L615` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L272-L279) · [Before (L597-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L597-L615)

```diff
-     function ap(pp) {
-       Tp = pp
-     }
- 
-     function Bp() {
-       return Tp
-     }
- 
-     function Ip(pp) {
-       zp = pp
-     }
- 
-     function lp() {
-       return zp
-     }
- 
- ... (3 more removed lines; see GitHub link above)
+     function jD(DD, JD) {
+       const FD = new Map;
+       for (const sD of DD) {
+         var kD;
+         const DD = JD(sD);
+         FD.set(DD, [...null !== (kD = FD.get(DD)) && void 0 !== kD ? kD : [], sD])
+       }
+       return [...FD.values()]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L618` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L282) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L618)

```diff
-   9129: (pp, op, gp) => {
+   9526: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L620-L625` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L284) · [Before (L620-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L620-L625)

```diff
-       b: () => Zp,
-       f: () => zp,
-       i: () => Tp,
-       l: () => Op,
-       m: () => ap,
-       q: () => Dp
+       b: () => tD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L627-L637` → after: `L286-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L286-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L286-L330) · [Before (L627-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L627-L637)

```diff
-     const Zp = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       Tp = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       zp = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       Op = 3;
- 
-     function Dp(pp) {
-       return void 0 === pp ? -1 : Tp.indexOf(pp)
-     }
- 
-     function ap(pp, op) {
-       return Dp(op) > Dp(pp) ? op : pp
+     var kD = FD(66),
+       sD = FD(7637),
+       UD = FD(1447),
+       xD = FD(7630),
+       dD = FD(1349);
+     const uD = "\ue000",
+       pD = "\ue001",
+       zD = new RegExp(`([${uD}${pD}])`);
+ 
+     function jD(DD) {
+       let {
+         href: JD,
+         text: FD
+       } = DD;
+       return (0, dD.jsx)("a", {
+         className: "ShaderPackHelpLink",
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L640` → after: `L333-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L333-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L333-L555) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L640)

```diff
-   9145: (pp, op, gp) => {
+   9462: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       ShaderPackPublishForm: () => SD
+     });
+     var kD = FD(66),
+       sD = FD(7637),
+       UD = FD(378),
+       xD = FD(5586),
+       dD = FD(1788),
+       uD = FD(1862),
+       pD = FD(2204),
+       zD = FD(1385),
+       jD = FD(9466),
+       tD = FD(9471),
+       eD = FD(1927),
+       yD = FD(1447),
+ ... (207 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L645` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L559) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L645)

```diff
-       i: () => Bp
+       l: () => jD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L647-L654` → after: `L561-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L561-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L561-L567) · [Before (L647-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L647-L654)

```diff
-     const Zp = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((pp => `Key${pp}`)), ...Array.from({
-         length: 10
-       }, ((pp, op) => `Digit${op}`)), ...Array.from({
-         length: 12
-       }, ((pp, op) => `F${op+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((pp, op) => `Numpad${op}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       Tp = new Map(Zp.map(((pp, op) => [pp, op])));
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L658-L668` → after: `L571-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L571-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/160.js#L571-L660) · [Before (L658-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/160.js#L658-L668)

```diff
-       return null !== (op = Tp.get(pp)) && void 0 !== op ? op : 0
-     }
-     const Op = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- 
-     function Dp(pp) {
-       return /^Key[A-Z]$/.test(pp) ? "letter" : /^(Digit|Numpad)\d$/.test(pp) ? "digit" : Op.has(pp) ? "symbol" : null
-     }
-     const ap = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
- 
-     function Bp(pp) {
-       return 1 << ap.indexOf(pp)
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+         forWarnings: kD,
+         errors: FD,
+         warnings: []
+       } : {
+         forWarnings: kD,
+         errors: DD.errors,
+         warnings: FD
+       }
+     }
+ 
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
+ ... (74 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L7` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L5-L13) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L7)

```diff
-   9174: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Dp,
-       d: () => ap
+   9203: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       Graph: () => RD,
+       debug: () => bF,
+       default: () => iF,
+       graphlib: () => UD,
+       layout: () => eF,
+       util: () => TF,
+       version: () => UJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L24` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L15-L36) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L24)

```diff
-     var Zp = gp(4861),
-       Tp = gp(4031),
-       zp = gp(5030),
-       Op = gp(1620);
- 
-     function Dp(pp) {
-       let {
-         item: op
-       } = pp;
-       if ("giftVoucher" === op.kind) {
-         const pp = (0, Zp.e)(op.pack);
-         return null === pp ? null : (0, Op.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: pp,
-           alt: "",
-           draggable: !1
+     var kD = Object.defineProperty,
+       sD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? kD(DD, JD, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FD
+       }) : DD[JD] = FD)(DD, "symbol" != typeof JD ? JD + "" : JD, FD),
+       UD = {};
+     ((DD, JD) => {
+       for (var FD in JD) kD(DD, FD, {
+         get: JD[FD],
+         enumerable: !0
+       })
+     })(UD, {
+       Graph: () => RD,
+       alg: () => GD
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L26-L31` → after: `L38-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L38-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L161) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L26-L31)

```diff
-       }
-       const gp = function(pp) {
-         switch (pp.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: pp.multiplier
+       },
+       uD = class {
+         constructor(DD) {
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
+         setGraph(DD) {
+           return this._label = DD, this
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L33-L35` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L163-L193) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L33-L35)

```diff
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: pp.currency, amount: pp.amount
+           return this._isCompound && JD.nodes().forEach((DD => JD.setParent(DD, kD(DD)))), JD
+         }
+         setDefaultEdgeLabel(DD) {
+           return this._defaultEdgeLabelFn = "function" != typeof DD ? () => DD : DD, this
+         }
+         edgeCount() {
+           return this._edgeCount
+         }
+         edges() {
+           return Object.values(this._edgeObjs)
+         }
+         setPath(DD, JD) {
+           return DD.reduce(((DD, FD) => (void 0 !== JD ? this.setEdge(DD, FD, JD) : this.setEdge(DD, FD), FD))), this
+         }
+         setEdge(DD, JD, FD, kD) {
+           let sD, UD, xD, dD, uD = !1;
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L37-L38` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L195-L197) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L37-L38)

```diff
-           default:
-             return null
+             return kD && (xD.name = kD), xD
+           }(this._isDirected, sD, UD, xD);
+           return sD = tD.v, UD = tD.w, Object.freeze(tD), this._edgeObjs[zD] = tD, pD(this._preds[UD], sD), pD(this._sucs[sD], UD), this._in[UD][zD] = tD, this._out[sD][zD] = tD, this._edgeCount++, this
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L40-L43` → after: `L199-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L199-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L199-L259) · [Before (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L40-L43)

```diff
-       }(op);
-       return null === gp ? null : (0, Op.jsx)(zp.c, {
-         reward: gp
-       })
+         edge(DD, JD, FD) {
+           let kD = 1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD);
+           return this._edgeLabels[kD]
+         }
+         edgeAsObj(DD, JD, FD) {
+           let kD = 1 === arguments.length ? this.edge(DD) : this.edge(DD, JD, FD);
+           return "object" != typeof kD || null === kD ? {
+             label: kD
+           } : kD
+         }
+         hasEdge(DD, JD, FD) {
+           return (1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD)) in this._edgeLabels
+         }
+         removeEdge(DD, JD, FD) {
+           let kD = 1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD),
+             sD = this._edgeObjs[kD];
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L50` → after: `L263-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L263-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L263-L285) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L47-L50)

```diff
-       switch (pp.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, Tp.k)(pp.pack), detail: op("metaInventory:voucherDetail")
+       return jD(DD, JD.v, JD.w, JD.name)
+     }
+ 
+     function eD(DD) {
+       let JD = {
+           options: {
+             directed: DD.isDirected(),
+             multigraph: DD.isMultigraph(),
+             compound: DD.isCompound()
+           },
+           nodes: yD(DD),
+           edges: hD(DD)
+         },
+         FD = DD.graph();
+       return void 0 !== FD && (JD.value = structuredClone(FD)), JD
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L52-L58` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L287-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L287-L296) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L52-L58)

```diff
-         case "xpBoost":
-           return {
-             title: op("metaInventory:xpBoostTitle", {
-               multiplier: pp.multiplier
-             }), detail: op("metaInventory:xpBoostDetail", {
-               minutes: pp.minutes
-             })
+         return void 0 !== FD && (sD.value = FD), void 0 !== kD && (sD.parent = kD), sD
+       }))
+     }
+ 
+     function hD(DD) {
+       return DD.edges().map((JD => {
+         let FD = DD.edge(JD),
+           kD = {
+             v: JD.v,
+             w: JD.w
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L60-L66` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L298-L299) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L60-L66)

```diff
-         case "gameGold":
-           return {
-             title: op(`metaInventory:goldTitle_${pp.currency}`, {
-               amount: pp.amount
-             }), detail: op(`metaInventory:goldArrives_${pp.currency}`)
-           }
-       }
+         return void 0 !== JD.name && (kD.name = JD.name), void 0 !== FD && (kD.value = FD), kD
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L68-L71` → after: `L301-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L301-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L301-L316) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L68-L71)

```diff
-   },
-   9158: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => cp
+ 
+     function rD(DD) {
+       let JD = new uD(DD.options);
+       return void 0 !== DD.value && JD.setGraph(DD.value), DD.nodes.forEach((DD => {
+         JD.setNode(DD.v, DD.value), DD.parent && JD.setParent(DD.v, DD.parent)
+       })), DD.edges.forEach((DD => {
+         JD.setEdge({
+           v: DD.v,
+           w: DD.w,
+           name: DD.name
+         }, DD.value)
+       })), JD
+     }
+     dD({}, {
+       read: () => rD,
+       write: () => eD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L73-L96` → after: `L318-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L318-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L318-L379) · [Before (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L73-L96)

```diff
-     gp(9166);
-     var Zp = gp(64),
-       Tp = gp(2030),
-       zp = gp(804),
-       Op = gp(2611),
-       Dp = gp(9170),
-       ap = gp(1521),
-       Bp = gp(2167),
-       Ip = gp(1875),
-       lp = gp(1962),
-       bp = gp(2023),
-       jp = gp(1954),
-       qp = gp(6689),
-       Cp = gp(1437),
-       ip = gp(6398),
-       Up = gp(1597),
- ... (8 more removed lines; see GitHub link above)
+     var GD = {};
+     dD(GD, {
+       CycleException: () => bD,
+       bellmanFord: () => LD,
+       components: () => SD,
+       dijkstra: () => qD,
+       dijkstraAll: () => ID,
+       findCycles: () => CD,
+       floydWarshall: () => VD,
+       isAcyclic: () => iD,
+       postorder: () => YD,
+       preorder: () => MD,
+       prim: () => ND,
+       shortestPaths: () => aD,
+       tarjan: () => cD,
+       topsort: () => TD
+ ... (46 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L99-L117` → after: `L382-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L382-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L382-L423) · [Before (L99-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L99-L117)

```diff
-       let {
-         item: op,
-         close: gp
-       } = pp;
-       const {
-         t: Tp
-       } = (0, ap.D)(), {
-         userContext: zp
-       } = (0, Cp.d)(), {
-         friends: Op
-       } = (0, rp.m)(), Dp = (0, Zp.useMemo)((() => (0, rp.h)(Op).slice(0, 5)), [Op]), [lp, bp] = (0, Zp.useState)(""), [qp, ip] = (0, Zp.useState)(null), [dp, yp] = (0, Zp.useState)(null), sp = (0, Zp.useRef)(null), Jp = async pp => {
-         const Zp = pp.trim();
-         if ("" === Zp || null !== qp) return;
-         ip(Zp), yp(null);
-         const Op = await (0, Fp.e)(zp, op.id, Zp);
-         if (ip(null), "gifted" === Op) return Bp.i.showMessage({
- ... (3 more removed lines; see GitHub link above)
+       let JD, FD = {},
+         kD = [];
+ 
+       function sD(kD) {
+         var UD, xD;
+         kD in FD || (FD[kD] = !0, JD.push(kD), null == (UD = DD.successors(kD)) || UD.forEach(sD), null == (xD = DD.predecessors(kD)) || xD.forEach(sD))
+       }
+       return DD.nodes().forEach((function(DD) {
+         JD = [], sD(DD), JD.length && kD.push(JD)
+       })), kD
+     }
+     var fD = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+ ... (26 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L119-L129` → after: `L425-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L425-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L425-L558) · [Before (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L119-L129)

```diff
-         }), void gp();
-         yp(Tp(`metaInventory:giftError_${Op}`))
-       };
-       return (0, Ap.jsxs)("div", {
-         className: "PromptGenericPopup MetaInventoryGiftPopup",
-         children: [(0, Ap.jsxs)("div", {
-           className: "MetaInventoryGiftPopupHead",
-           children: [(0, Ap.jsx)("div", {
-             className: "MetaInventoryItemArt",
-             children: (0, Ap.jsx)(Rp.c, {
-               item: op
+           return !1
+         }
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let DD = this._arr.pop();
+           return delete this._keyIndices[DD.key], this._heapify(0), DD.key
+         }
+         decrease(DD, JD) {
+           let FD = this._keyIndices[DD];
+           if (void 0 === FD) throw new Error(`Key not found: ${DD}`);
+           let kD = this._arr[FD].priority;
+           if (JD > kD) throw new Error(`New priority is greater than current priority. Key: ${DD} Old: ${kD} New: ${JD}`);
+           this._arr[FD].priority = JD, this._decrease(FD)
+         }
+         _heapify(DD) {
+ ... (118 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L131-L168` → after: `L560-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L560-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L560-L565) · [Before (L131-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L131-L168)

```diff
-           }), (0, Ap.jsxs)("div", {
-             children: [(0, Ap.jsx)("div", {
-               className: "PromptGenericPopupTitle SmallTextBold",
-               children: Tp("metaInventory:giftTitle", {
-                 name: (0, Vp.k)(op.pack)
-               })
-             }), (0, Ap.jsx)("div", {
-               className: "MetaInventoryItemDetail",
-               children: Tp("metaInventory:giftFree")
-             })]
-           })]
-         }), Dp.map((pp => pp.isError ? null : (0, Ap.jsx)(vp.i, {
-           playerSocialPreview: pp,
-           isFriend: !0,
-           hideFriendBadge: !0,
-           opensProfileCard: !1,
- ... (22 more removed lines; see GitHub link above)
+           })), FD(DD).forEach((function(FD) {
+             let kD = FD.v === DD ? FD.w : FD.v,
+               sD = JD(FD);
+             UD[kD] = {
+               distance: sD,
+               predecessor: DD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L170-L183` → after: `L567-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L567-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L567-L585) · [Before (L170-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L170-L183)

```diff
-           }), (0, Ap.jsx)(jp.d, {
-             disabled: null !== qp || "" === lp.trim(),
-             loading: null !== qp && qp === lp.trim(),
-             onClick: () => {
-               Jp(lp)
-             },
-             children: Tp("metaInventory:gift")
-           })]
-         }), null !== dp && (0, Ap.jsxs)("div", {
-           className: "MetaInventoryGiftPopupError SmallTextBold",
-           children: [(0, Ap.jsx)(Ip.e, {
-             name: "triangle-exclamation"
-           }), " ", dp]
-         })]
+           }))
+         })), sD.forEach((function(DD) {
+           let JD = kD[DD];
+           JD && sD.forEach((function(FD) {
+             let UD = kD[FD];
+             UD && sD.forEach((function(FD) {
+               let kD = UD[DD],
+                 sD = JD[FD],
+                 xD = UD[FD];
+               if (kD && sD && xD) {
+                 let DD = kD.distance + sD.distance;
+                 DD < xD.distance && (xD.distance = DD, xD.predecessor = sD.predecessor)
+               }
+             }))
+           }))
+         })), kD
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L186` → after: `L588-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L588-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L588-L633) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L186)

```diff
-     var sp = gp(4981);
+     var bD = class extends Error {
+       constructor(DD) {
+         super(DD), this.name = "CycleException"
+       }
+     };
+ 
+     function TD(DD) {
+       let JD = {},
+         FD = {},
+         kD = [];
+       if (DD.sinks().forEach((function sD(UD) {
+           var xD;
+           if (UD in FD) throw new bD;
+           UD in JD || (FD[UD] = !0, JD[UD] = !0, null == (xD = DD.predecessors(UD)) || xD.forEach(sD), delete FD[UD], kD.push(UD))
+         })), Object.keys(JD).length !== DD.nodeCount()) throw new bD;
+       return kD
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L189-L195` → after: `L636-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L636-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L636-L704) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L189-L195)

```diff
-       if (null === pp.expiresAt) return op("metaInventory:noExpiry");
-       if (pp.expiresAt <= gp) return op("metaInventory:expired");
-       const Zp = (0, sp.c)(Math.ceil((pp.expiresAt - gp) / 6e4));
-       return "blockPass" === pp.source ? op("metaInventory:expiresWithSeason", {
-         time: Zp
-       }) : op("metaInventory:expiresIn", {
-         time: Zp
+       return mD(DD, JD, FD, (function(DD, JD) {
+         return DD.push(JD), DD
+       }), [])
+     }
+ 
+     function YD(DD, JD) {
+       return ED(DD, JD, "post")
+     }
+ 
+     function MD(DD, JD) {
+       return ED(DD, JD, "pre")
+     }
+ 
+     function ND(DD, JD) {
+       var FD;
+       let kD, sD = new uD,
+ ... (53 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L198-L199` → after: `L707-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L707-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L707-L713) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L198-L199)

```diff
-     var Lp = gp(9181),
-       kp = gp(9190);
+     var RD = uD;
+ 
+     function HD(DD, JD, FD, kD) {
+       let sD = kD;
+       for (; DD.hasNode(sD);) sD = AD(kD);
+       return FD.dummy = JD, DD.setNode(sD, FD), sD
+     }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L202-L227` → after: `L716-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L716-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L716-L736) · [Before (L202-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L202-L227)

```diff
-       let {
-         item: op,
-         busy: gp,
-         onAct: Zp
-       } = pp;
-       const {
-         t: Tp
-       } = (0, ap.D)(), zp = () => {
-         Zp(op)
-       };
-       switch (op.kind) {
-         case "xpBoost":
-           return (0, Ap.jsx)(jp.m, {
-             className: "MetaInventoryItemAction",
-             disabled: gp,
-             onClick: zp,
- ... (10 more removed lines; see GitHub link above)
+       let JD = new RD({
+         multigraph: DD.isMultigraph()
+       }).setGraph(DD.graph());
+       return DD.nodes().forEach((FD => {
+         DD.children(FD).length || JD.setNode(FD, DD.node(FD))
+       })), DD.edges().forEach((FD => {
+         JD.setEdge(FD, DD.edge(FD))
+       })), JD
+     }
+ 
+     function gD(DD, JD) {
+       let FD, kD, sD = DD.x,
+         UD = DD.y,
+         xD = JD.x - sD,
+         dD = JD.y - UD,
+         uD = DD.width / 2,
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L233-L245` → after: `L741-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L741-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L741-L752) · [Before (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L233-L245)

```diff
-       let {
-         stack: op,
-         busy: gp,
-         newIds: Tp,
-         onAct: zp
-       } = pp;
-       const {
-         t: Op
-       } = (0, ap.D)(), [Dp, Bp] = (0, Zp.useState)(!1), [Ip] = op.items, lp = op.items.some((pp => Tp.has(pp.id))), {
-         title: bp,
-         detail: qp
-       } = (0, Rp.d)(Ip, Op), Cp = () => {
-         Bp((pp => !pp))
+       let JD = DJ(QD(DD) + 1).map((() => []));
+       return DD.nodes().forEach((FD => {
+         let kD = DD.node(FD),
+           sD = kD.rank;
+         void 0 !== sD && (JD[sD] || (JD[sD] = []), JD[sD][kD.order] = FD)
+       })), JD
+     }
+ 
+     function PD(DD, JD, FD, kD) {
+       let sD = {
+         width: 0,
+         height: 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L247-L290` → after: `L754-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L754-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L754-L771) · [Before (L247-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L247-L290)

```diff
-       return (0, Ap.jsxs)("div", {
-         className: "MetaInventoryItem",
-         onClick: Cp,
-         children: [lp && (0, Ap.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: Op("metaInventory:new")
-         }), (0, Ap.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, Ap.jsx)(Rp.c, {
-             item: Ip
-           }), op.items.length > 1 && (0, Ap.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", op.items.length]
-           })]
-         }), (0, Ap.jsxs)("div", {
-           ...(0, jp.fb)(),
- ... (28 more removed lines; see GitHub link above)
+       return arguments.length >= 4 && (sD.rank = FD, sD.order = kD), HD(DD, "border", sD, JD)
+     }
+     var lD = 65535;
+ 
+     function OD(DD, JD) {
+       if (JD.length > lD) {
+         let FD = function(DD) {
+           let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lD,
+             FD = [];
+           for (let kD = 0; kD < DD.length; kD += JD) {
+             let sD = DD.slice(kD, kD + JD);
+             FD.push(sD)
+           }
+           return FD
+         }(JD);
+         return DD(...FD.map((JD => DD(...JD))))
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L294-L306` → after: `L775-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L775-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L775-L788) · [Before (L294-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L294-L306)

```diff
-       let {
-         boost: op
-       } = pp;
-       const {
-         t: gp
-       } = (0, ap.D)();
-       return (0, Ap.jsx)("span", {
-         className: "MetaInventorySectionNote",
-         children: gp("metaInventory:running", {
-           multiplier: op.multiplier,
-           minutes: Math.max(1, Math.ceil(op.endsInMs / 6e4))
-         })
-       })
+       let JD = DD.nodes().map((JD => {
+         let FD = DD.node(JD).rank;
+         return void 0 === FD ? Number.MIN_VALUE : FD
+       }));
+       return OD(Math.max, JD)
+     }
+ 
+     function XD(DD, JD) {
+       let FD = Date.now();
+       try {
+         return JD()
+       } finally {
+         console.log(DD + " time: " + (Date.now() - FD) + "ms")
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L310-L332` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L797) · [Before (L310-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L310-L332)

```diff
-       let {
-         title: op,
-         stacks: gp,
-         busy: Zp,
-         newIds: Tp,
-         onAct: zp,
-         note: Op
-       } = pp;
-       return 0 === gp.length ? null : (0, Ap.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, Ap.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [op, Op]
-         }), (0, Ap.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: gp.map((pp => (0, Ap.jsx)(Xp, {
- ... (7 more removed lines; see GitHub link above)
+       return DD + "" + ++WD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L335-L377` → after: `L800-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L800-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L800-L925) · [Before (L335-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L335-L377)

```diff
-     function cp() {
-       const {
-         t: pp
-       } = (0, ap.D)(), op = (0, bp.useNavigatePreserveSearch)(), gp = (0, Tp.r)(), {
-         userContext: Up,
-         isUserContextUpdating: rp
-       } = (0, Cp.d)(), Vp = (0, Fp.F)(Up), vp = (0, Fp.m)(), [Sp, Rp] = (0, Zp.useState)(!1);
-       (0, Zp.useEffect)((() => {
-         Op.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), (0, Lp.e)()
-       }), [gp.key]);
-       const sp = () => {
-         const pp = (0, bp.getPreviousLocation)();
-         null === pp || pp.startsWith("/play") ? op((0, zp.i)({
-           name: Up.getPlayerName()
- ... (27 more removed lines; see GitHub link above)
+     function DJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == JD && (JD = DD, DD = 0);
+       let kD = DD => DD < JD;
+       FD < 0 && (kD = DD => JD < DD);
+       let sD = [];
+       for (let UD = DD; kD(UD); UD += FD) sD.push(UD);
+       return sD
+     }
+ 
+     function JJ(DD, JD) {
+       let FD = {};
+       for (let kD of JD) void 0 !== DD[kD] && (FD[kD] = DD[kD]);
+       return FD
+     }
+ 
+ ... (110 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L379-L387` → after: `L927-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L927-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L927-L981) · [Before (L379-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L379-L387)

```diff
-             } : {
-               translationKey: `metaInventory:useError_${op}`
-             })
-           } else {
-             const op = await (0, Fp.c)(Up, pp.id);
-             Bp.i.showMessage("claimed" === op ? {
-               translationKey: `metaInventory:goldClaimed_${pp.currency}`,
-               params: {
-                 amount: String(pp.amount)
+         }
+         return UD
+       }(FD.graph, FD.buckets, FD.zeroIdx).flatMap((JD => DD.outEdges(JD.v, JD.w) || []))
+     }
+ 
+     function jJ(DD, JD, FD, kD, sD) {
+       let UD = [],
+         xD = sD ? UD : void 0;
+       return (DD.inEdges(kD.v) || []).forEach((kD => {
+         let xD = DD.edge(kD),
+           dD = DD.node(kD.v);
+         sD && UD.push({
+           v: kD.v,
+           w: kD.w
+         }), dD.out -= xD, tJ(JD, FD, dD)
+       })), (DD.outEdges(kD.v) || []).forEach((kD => {
+ ... (39 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L389-L399` → after: `L983-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L983-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L983-L1085) · [Before (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L389-L399)

```diff
-             } : {
-               translationKey: `metaInventory:claimError_${op}`
-             })
-           }
-           Rp(!1)
-         } else ! function(pp) {
-           dp.NotificationProvider.showCustomPopup({
-             body: op => (0, Ap.jsx)(yp, {
-               item: pp,
-               close: op
-             })
+               return sD(JD)
+             }(DD, sD.w, sD) ? FD.push(sD) : xD(sD.w)
+           })), delete kD[UD])
+         }
+         let dD = UD;
+         return JD && "function" == typeof JD.node && (dD = xD), DD.sources().forEach(dD), DD.nodes().forEach(dD), FD
+       }(DD, null != JD ? JD : null)).forEach((JD => {
+         let FD = DD.edge(JD);
+         DD.removeEdge(JD), FD.forwardName = JD.name, FD.reversed = !0, DD.setEdge(JD.w, JD.v, FD, AD("rev"))
+       }))
+     }
+ 
+     function yJ(DD) {
+       DD.graph().dummyChains = [], DD.edges().forEach((JD => function(DD, JD) {
+         let FD, kD, sD, UD = JD.v,
+           xD = DD.node(UD).rank,
+ ... (87 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L401-L415` → after: `L1087-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1087-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1087-L1207) · [Before (L401-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L401-L415)

```diff
-         }(pp)
-       }, Gp = pp => {
-         cp(pp)
-       }, wp = null === Vp ? [] : (0, kp.c)(Vp.items), Pp = function() {
-         for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
-         return wp.filter((pp => op.includes(pp.items[0].kind)))
-       }, Hp = null === Vp && (!vp || rp), Yp = null !== Mp && void 0 !== Mp ? Mp : np;
-       return (0, Ap.jsxs)("div", {
-         className: "MetaInventoryPage",
-         children: [(0, Ap.jsx)("div", {
-           className: "MetaInventoryPageBackground",
-           children: (0, Ap.jsx)("div", {
-             className: "MetaInventoryPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${Dp})`
+         })), JD
+       }(DD), hJ(DD);
+       let JD, FD, kD = GJ(DD);
+       for (ZJ(kD), cJ(kD, DD); JD = bJ(kD);) FD = TJ(kD, DD, JD), iJ(kD, DD, JD, FD)
+     }
+ 
+     function cJ(DD, JD) {
+       let FD = nJ(DD, DD.nodes());
+       FD = FD.slice(0, FD.length - 1), FD.forEach((FD => function(DD, JD, FD) {
+         let kD = DD.node(FD).parent,
+           sD = DD.edge(FD, kD);
+         sD.cutvalue = CJ(DD, JD, FD)
+       }(DD, JD, FD)))
+     }
+ 
+     function CJ(DD, JD, FD) {
+ ... (105 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L417-L481` → after: `L1209-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1209-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1209-L1307) · [Before (L417-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L417-L481)

```diff
-           })
-         }), (0, Ap.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, Ap.jsx)(jp.b, {
-             onClick: sp,
-             children: pp("general:back")
-           })
-         }), (0, Ap.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, Ap.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, Ap.jsx)(ip.e, {}), pp("metaInventory:title")]
-           }), Hp && (0, Ap.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, Ap.jsx)(lp.d, {})
-           }), null === Vp && !Hp && (0, Ap.jsxs)("div", {
- ... (49 more removed lines; see GitHub link above)
+           }
+           return DD.children(kJ).forEach(kD), JD
+         }(DD),
+         FD = DD.graph();
+       if (!Array.isArray(FD.dummyChains)) return;
+       FD.dummyChains.forEach((FD => {
+         let kD = DD.node(FD),
+           sD = kD.edgeObj,
+           UD = function(DD, JD, FD, kD) {
+             let sD, UD = [],
+               xD = [],
+               dD = Math.min(JD[FD].low, JD[kD].low),
+               uD = Math.max(JD[FD].lim, JD[kD].lim);
+             sD = FD;
+             do {
+               sD = DD.parent(sD), UD.push(sD)
+ ... (83 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L484-L516` → after: `L1310-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1310-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1310-L1331) · [Before (L484-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L484-L516)

```diff
-   },
-   9181: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Ip,
-       g: () => Bp
-     });
-     var Zp = gp(64),
-       Tp = gp(432),
-       zp = gp(1401),
-       Op = gp(1415),
-       Dp = gp(1840),
-       ap = gp(5173);
- 
-     function Bp() {
-       const pp = (0, zp.h)();
-       if (function() {
- ... (17 more removed lines; see GitHub link above)
+     var RJ = function(DD) {
+       DD.children(kJ).forEach((function JD(FD) {
+         let kD = DD.children(FD),
+           sD = DD.node(FD);
+         if (kD.length && kD.forEach(JD), sD && Object.hasOwn(sD, "minRank")) {
+           sD.borderLeft = [], sD.borderRight = [];
+           for (let JD = sD.minRank, kD = sD.maxRank + 1; JD < kD; ++JD) HJ(DD, "borderLeft", "_bl", FD, sD, JD), HJ(DD, "borderRight", "_br", FD, sD, JD)
+         }
+       }))
+     };
+ 
+     function HJ(DD, JD, FD, kD, sD, UD) {
+       let xD = {
+           width: 0,
+           height: 0,
+           rank: UD,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L519-L520` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1334) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L519-L520)

```diff
-   },
-   9190: (pp, op, gp) => {
+ 
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L522-L528` → after: `L1336-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1336-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1336-L1501) · [Before (L522-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L522-L528)

```diff
-       switch (pp.kind) {
-         case "giftVoucher":
-           return `voucher:${pp.pack}`;
-         case "xpBoost":
-           return `boost:${pp.multiplier}:${pp.minutes}`;
-         case "gameGold":
-           return `gold:${pp.currency}:${pp.amount}`
+       var JD;
+       let FD = null == (JD = DD.graph().rankdir) ? void 0 : JD.toLowerCase();
+       ("bt" === FD || "rl" === FD) && function(DD) {
+         DD.nodes().forEach((JD => PJ(DD.node(JD)))), DD.edges().forEach((JD => {
+           var FD;
+           let kD = DD.edge(JD);
+           null == (FD = kD.points) || FD.forEach(PJ), Object.hasOwn(kD, "y") && PJ(kD)
+         }))
+       }(DD), ("lr" === FD || "rl" === FD) && (function(DD) {
+         DD.nodes().forEach((JD => lJ(DD.node(JD)))), DD.edges().forEach((JD => {
+           var FD;
+           let kD = DD.edge(JD);
+           null == (FD = kD.points) || FD.forEach(lJ), Object.hasOwn(kD, "x") && lJ(kD)
+         }))
+       }(DD), gJ(DD))
+     }
+ ... (150 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L533-L537` → after: `L1645-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1645-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1645-L1658) · [Before (L533-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L533-L537)

```diff
-       const op = new Map;
-       for (const Tp of pp) {
-         var gp;
-         const pp = Zp(Tp);
-         op.set(pp, [...null !== (gp = op.get(pp)) && void 0 !== gp ? gp : [], Tp])
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof JD.customOrder) return void JD.customOrder(DD, FF);
+       let kD = QD(DD),
+         sD = kF(DD, DJ(1, kD + 1), "inEdges"),
+         UD = kF(DD, DJ(kD - 1, -1, -1), "outEdges"),
+         xD = OJ(DD, FD);
+       if (UF(DD, xD), JD.disableOptimalOrderHeuristic) return;
+       let dD, uD = Number.POSITIVE_INFINITY,
+         pD = JD.constraints || [];
+       for (let zD = 0, jD = 0; jD < 4; ++zD, ++jD) {
+         sF(zD % 2 ? sD : UD, zD % 4 >= 2, pD, FD), xD = vD(DD);
+         let JD = QJ(DD, xD);
+         JD < uD ? (jD = 0, dD = Object.assign({}, xD), uD = JD) : JD === uD && (dD = structuredClone(xD))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L539-L543` → after: `L1660-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1660-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1660-L1954) · [Before (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L539-L543)

```diff
-       return [...op.entries()].map((pp => {
-         let [op, gp] = pp;
-         return {
-           key: op,
-           items: [...gp].sort(((pp, op) => {
+       UF(DD, dD)
+     }
+ 
+     function kF(DD, JD, FD) {
+       let kD = new Map,
+         sD = (DD, JD) => {
+           kD.has(DD) || kD.set(DD, []), kD.get(DD).push(JD)
+         };
+       for (let UD of DD.nodes()) {
+         let JD = DD.node(UD);
+         if ("number" == typeof JD.rank && sD(JD.rank, UD), "number" == typeof JD.minRank && "number" == typeof JD.maxRank)
+           for (let DD = JD.minRank; DD <= JD.maxRank; DD++) DD !== JD.rank && sD(DD, UD)
+       }
+       return JD.map((function(JD) {
+         return JF(DD, JD, FD, kD.get(JD) || [])
+       }))
+ ... (279 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L545` → after: `L1956-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1956-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L1956-L2151) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L545)

```diff
-             return (null !== (gp = pp.expiresAt) && void 0 !== gp ? gp : 1 / 0) - (null !== (Zp = op.expiresAt) && void 0 !== Zp ? Zp : 1 / 0) || pp.createdAt - op.createdAt
+             if (JD) {
+               let FD = JD.toLowerCase(),
+                 sD = DD[FD];
+               if (sD && void 0 !== sD[kD]) return sD[kD]
+             }
+             let xD = Object.values(DD).map((DD => {
+               let JD = DD[kD];
+               return void 0 !== JD ? JD : 0
+             })).sort(((DD, JD) => DD - JD));
+             return ((null != (sD = xD[1]) ? sD : 0) + (null != (UD = xD[2]) ? UD : 0)) / 2
+           })) : {}
+         }(UD, DD.graph().align)
+     }
+ 
+     function zF(DD, JD, FD) {
+       var kD;
+ ... (180 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L550-L556` → after: `L2218-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2218-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/161.js#L2218-L2596) · [Before (L550-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/161.js#L550-L556)

```diff
-     gp.d(op, {
-       c: () => Tp
-     })
-   },
-   9166: () => {},
-   9170: pp => {
-     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+ 
+     function rF(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       var sD, UD;
+       let xD = !1 !== (null == FD ? void 0 : FD.useDynamic),
+         dD = xD && null != (sD = null == kD ? void 0 : kD.graph) ? sD : null,
+         uD = xD && null != (UD = null == kD ? void 0 : kD.rawNodes) ? UD : null;
+       JD("    makeSpaceForEdgeLabels", (() => function(DD) {
+         let JD = DD.graph();
+         JD.ranksep /= 2, DD.edges().forEach((FD => {
+           var kD;
+           let sD = DD.edge(FD);
+           sD.minlen *= 2, "c" !== (null != (kD = sD.labelpos) ? kD : "r").toLowerCase() && ("TB" === JD.rankdir || "BT" === JD.rankdir ? sD.width += sD.labeloffset : sD.height += sD.labeloffset)
+         }))
+       }(DD))), JD("    removeSelfEdges", (() => function(DD) {
+         DD.edges().forEach((JD => {
+ ... (363 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4-L25` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L28) · [Before (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L25)

```diff
-   9174: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Dp,
-       d: () => ap
-     });
-     var Zp = gp(4861),
-       Tp = gp(4031),
-       zp = gp(5030),
-       Op = gp(1620);
- 
-     function Dp(pp) {
-       let {
-         item: op
-       } = pp;
-       if ("giftVoucher" === op.kind) {
-         const pp = (0, Zp.e)(op.pack);
- ... (6 more removed lines; see GitHub link above)
+     9281: (DD, JD, FD) => {
+       FD.d(JD, {
+         A: () => hD,
+         D: () => TD,
+         c: () => ED,
+         f: () => pD,
+         j: () => tD,
+         l: () => CD,
+         m: () => RD,
+         p: () => GD,
+         t: () => jD,
+         x: () => uD
+       });
+       var kD = FD(9217),
+         sD = FD(9289);
+       const UD = {
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L27-L38` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L30-L44) · [Before (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L27-L38)

```diff
-       const gp = function(pp) {
-         switch (pp.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: pp.multiplier
-             };
-           case "gameGold":
-             return {
-               kind: "gameCurrency", currency: pp.currency, amount: pp.amount
-             };
-           default:
-             return null
+ 
+       function uD(DD, JD) {
+         const FD = [];
+         let kD = 0,
+           sD = null,
+           UD = JD;
+         for (let xD = JD; xD < DD.length; xD++) {
+           const JD = DD[xD];
+           if (null !== sD) "\\" === JD ? xD++ : JD === sD && (sD = null);
+           else if ('"' === JD || "'" === JD || "`" === JD) sD = JD;
+           else if ("([{".includes(JD)) kD++;
+           else if (")]}".includes(JD)) {
+             if (0 === kD) return FD.push(DD.slice(UD, xD).trim()), FD;
+             kD--
+           } else "," === JD && 0 === kD && (FD.push(DD.slice(UD, xD).trim()), UD = xD + 1)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L40-L65` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L46) · [Before (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L40-L65)

```diff
-       }(op);
-       return null === gp ? null : (0, Op.jsx)(zp.c, {
-         reward: gp
-       })
-     }
- 
-     function ap(pp, op) {
-       switch (pp.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, Tp.k)(pp.pack), detail: op("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: op("metaInventory:xpBoostTitle", {
-               multiplier: pp.multiplier
- ... (10 more removed lines; see GitHub link above)
+         return null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L67-L77` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L48-L53) · [Before (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L67-L77)

```diff
-     }
-   },
-   9190: (pp, op, gp) => {
-     function Zp(pp) {
-       switch (pp.kind) {
-         case "giftVoucher":
-           return `voucher:${pp.pack}`;
-         case "xpBoost":
-           return `boost:${pp.multiplier}:${pp.minutes}`;
-         case "gameGold":
-           return `gold:${pp.currency}:${pp.amount}`
+ 
+       function pD(DD, JD) {
+         var FD, kD, sD, UD;
+         const xD = null !== (FD = null !== (kD = null === (sD = /^\[\s*(.*?)\s*\]$/.exec(null !== DD && void 0 !== DD ? DD : "")) || void 0 === sD ? void 0 : sD[1]) && void 0 !== kD ? kD : DD) && void 0 !== FD ? FD : "",
+           dD = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(xD);
+         return null !== dD ? dD[2] : null !== (UD = JD.get(xD)) && void 0 !== UD ? UD : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L81-L86` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L56-L58) · [Before (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L81-L86)

```diff
-     function Tp(pp) {
-       const op = new Map;
-       for (const Tp of pp) {
-         var gp;
-         const pp = Zp(Tp);
-         op.set(pp, [...null !== (gp = op.get(pp)) && void 0 !== gp ? gp : [], Tp])
+       function zD(DD) {
+         const JD = /\bapi\.\w+\s*\(/.exec(DD);
+         return null === JD ? null : uD(DD, JD.index + JD[0].length)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L88-L185` → after: `L60-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L60-L73) · [Before (L88-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L88-L185)

```diff
-       return [...op.entries()].map((pp => {
-         let [op, gp] = pp;
-         return {
-           key: op,
-           items: [...gp].sort(((pp, op) => {
-             var gp, Zp;
-             return (null !== (gp = pp.expiresAt) && void 0 !== gp ? gp : 1 / 0) - (null !== (Zp = op.expiresAt) && void 0 !== Zp ? Zp : 1 / 0) || pp.createdAt - op.createdAt
-           }))
-         }
-       }))
-     }
-     gp.d(op, {
-       c: () => Tp
-     })
-   },
-   41107: (pp, op, gp) => {
- ... (82 more removed lines; see GitHub link above)
+ 
+       function jD(DD, JD, FD, kD) {
+         var sD, UD;
+         const xD = null === (sD = zD(JD)) || void 0 === sD ? void 0 : sD[0];
+         if (void 0 === DD || void 0 === xD) return !1;
+         if (DD.replace(/\s+/g, "") === xD.replace(/\s+/g, "")) return !0;
+         const dD = null === (UD = kD.callbacks.find((DD => {
+             let {
+               name: JD
+             } = DD;
+             return JD === FD
+           }))) || void 0 === UD ? void 0 : UD.params,
+           uD = (null !== dD && void 0 !== dD ? dD : []).filter((DD => null !== DD && /player|id$|^p$/i.test(DD)));
+         return void 0 !== dD && 1 === uD.length
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L187-L225` → after: `L75-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L75-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L75-L112) · [Before (L187-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L187-L225)

```diff
-       return Zp
-     }
-     const xp = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
- 
-     function Qp(pp) {
-       return pp instanceof HTMLElement && void 0 !== pp.dataset.day ? {
-         element: pp,
-         day: Number(pp.dataset.day)
-       } : null
-     }
-     const Ep = (0, Zp.memo)((function(pp) {
-         var op, gp, Tp, Op;
- ... (23 more removed lines; see GitHub link above)
+ 
+       function tD(DD, JD, FD) {
+         let zD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === DD || null === JD || null === FD || void 0 === FD || DD.length > kD.u || /\breplace\b/i.test(JD)) return null;
+         const tD = new Set(FD.callbacks.map((DD => {
+             let {
+               name: JD
+             } = DD;
+             return JD
+           }))),
+           eD = [...JD.matchAll(sD.g)].map((DD => {
+             let [JD] = DD;
+             return JD
+           })).filter((DD => tD.has(DD)));
+         if (1 !== new Set(eD).size) return null;
+         const yD = eD[0],
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L227-L236` → after: `L114-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L114-L119) · [Before (L227-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L227-L236)

```diff
-         }), [Dp, Bp]), Jp = (0, Zp.useMemo)((() => new Set(null === jp || void 0 === jp ? void 0 : jp.savedPlayDays)), [null === jp || void 0 === jp ? void 0 : jp.savedPlayDays]), kp = (0, Zp.useMemo)((() => new Set(null === jp || void 0 === jp ? void 0 : jp.frozenPlayDays)), [nu … [truncated]
-           if (!Ep) return null;
-           const pp = function(pp, op) {
-             let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             for (let Zp = op - 1; Zp >= op - gp; Zp--)
-               if (!pp.has(Zp)) return pp.has(Zp - 1) ? Zp : null;
-             return null
-           }(new Set((0, Wp.p)(Dp)), sp);
-           return null !== pp && null !== Cp && pp >= Cp.first && pp <= Cp.last ? null : pp
-         }), [Ep, Dp, sp, Cp]), tp = null !== hp || null !== mp, [ep, fp] = (0, Zp.useState)(0), Kp = (0, Zp.useMemo)((() => {
+           if (!xD.has(JD)) continue;
+           const fD = tD.flatMap((DD => {
+               const JD = pD(DD, hD);
+               return null === JD ? [] : [JD]
+             })),
+             nD = 0 === fD.length ? void 0 : (null !== (rD = FD.calls) && void 0 !== rD ? rD : []).find((DD => DD.name === JD && (0, sD.k)(DD.where) === yD && DD.strings.join("\n") === fD.join("\n") && (void 0 === DD.line || jD(tD[0], DD.line, yD, FD)) && (zD || void 0 === DD.line … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L238-L250` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L121-L124) · [Before (L238-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L238-L250)

```diff
-           const op = null === Cp ? null : null !== (pp = Cp.endedAt) && void 0 !== pp ? pp : Date.now(),
-             gp = Math.max(Date.now() + qp, null === op ? 0 : op + 3e5);
-           return gp > Date.now() ? gp : null
-         }), [qp, Cp, Dp, ep]);
-         (0, Zp.useEffect)((() => {
-           if (null === Kp || !tp) return;
-           const pp = setTimeout((() => {
-             ip().finally((() => {
-               fp((pp => pp + 1))
-             }))
-           }), Kp - Date.now());
-           return () => {
-             clearTimeout(pp)
+           if (void 0 !== nD) return {
+             where: nD.where,
+             line: null !== (LD = nD.line) && void 0 !== LD ? LD : null,
+             text: nD.strings.join(", ")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L462-L476` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L127) · [Before (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L462-L476)

```diff
-       },
-       tp = (Object.keys(hp), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
- 
-     function ep(pp) {
-       if ("string" !== typeof pp) return null;
-       const op = pp.indexOf(":"),
-         gp = pp.slice(0, op),
-         Zp = pp.slice(op + 1);
-       return op <= 0 || ! function(pp) {
-         return "string" === typeof pp && Object.prototype.hasOwnProperty.call(hp, pp)
-       }(gp) || ! function(pp) {
-         return "string" === typeof pp && tp.test(pp)
-       }(Zp) ? null : {
-         family: gp,
-         month: Zp
+         return null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L478-L515` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L129-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L129-L151) · [Before (L478-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L478-L515)

```diff
-     }
- 
-     function fp(pp) {
-       return null !== ep(pp)
-     }
- 
-     function Kp(pp) {
-       return hp[ep(pp).family]
-     }
- 
-     function Np(pp) {
-       const [op, gp] = pp.split("-").map(Number);
-       return Date.UTC(op, gp - 1, 1)
-     }
-     var po = gp(1840),
-       oo = gp(4838);
- ... (22 more removed lines; see GitHub link above)
+       const eD = /^\s*api\.\w+\s*\(/,
+         yD = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function hD(DD, JD, FD) {
+         if (null === DD || DD.length > kD.u) return null;
+         const sD = DD.split("\n"),
+           UD = [],
+           xD = [];
+         let dD = "";
+         for (const kD of sD) {
+           const DD = rD(kD) && !BD(dD) ? tD(kD, JD, FD) : null;
+           null !== DD && LD(kD, DD, FD) ? UD.push({
+             line: kD.trim(),
+             done: DD
+           }) : xD.push(kD), "" === kD.trim() || /^\s*\/\//.test(kD) || (dD = kD)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L517-L565` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L153-L158) · [Before (L517-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L517-L565)

```diff
-     }
- 
-     function To(pp) {
-       var op;
-       let {
-         profileTags: gp
-       } = pp;
-       const {
-         t: Zp
-       } = (0, Up.D)(), Tp = Zo(), zp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.tags.filter(fp)) && void 0 !== op ? op : [];
-       return gp && 0 !== zp.length ? (0, np.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, np.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: Zp("homePage:profileTagsTitle")
-         }), (0, np.jsx)("div", {
- ... (33 more removed lines; see GitHub link above)
+ 
+       function rD(DD) {
+         const JD = eD.exec(DD);
+         if (null === JD) return !1;
+         const FD = GD(DD, JD[0].length);
+         return null !== FD && /^\s*;?\s*(?:\/\/.*)?$/.test(DD.slice(FD + 1))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L567-L643` → after: `L160-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L160-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L160-L196) · [Before (L567-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L567-L643)

```diff
-     };
- 
-     function Oo(pp) {
-       let {
-         tag: op,
-         holders: gp,
-         detail: Zp
-       } = pp;
-       const {
-         t: Tp
-       } = (0, Up.D)(), zp = Zo(), {
-         rarity: Op,
-         descriptionKey: Dp
-       } = Kp(op), ap = function(pp) {
-         const {
-           t: op
- ... (61 more removed lines; see GitHub link above)
+ 
+       function GD(DD, JD) {
+         let FD = 0,
+           kD = null;
+         for (let sD = JD; sD < DD.length; sD++) {
+           const JD = DD[sD];
+           if (null !== kD) "\\" === JD ? sD++ : JD === kD && (kD = null);
+           else if ('"' === JD || "'" === JD || "`" === JD) kD = JD;
+           else if ("([{".includes(JD)) FD++;
+           else if (")]}".includes(JD)) {
+             if (0 === FD) return sD;
+             FD--
+           }
+         }
+         return null
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L645-L696` → after: `L198-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L198-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L198-L210) · [Before (L645-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L645-L696)

```diff
-             return (0, np.jsxs)("div", {
-               className: "PlayerProfilePrivacySection",
-               children: [(0, np.jsx)("div", {
-                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-                 children: Tp(jo[pp])
-               }), (0, np.jsx)(Io.d, {
-                 options: Op,
-                 value: null !== (op = null === zp || void 0 === zp ? void 0 : zp[pp]) && void 0 !== op ? op : null,
-                 onChange: op => {
-                   gp(pp, op)
-                 },
-                 ariaLabel: Tp(jo[pp])
-               })]
-             }, pp)
-           }))
-         })]
- ... (36 more removed lines; see GitHub link above)
+             return null !== (JD = pD(DD, FD)) && void 0 !== JD ? JD : DD.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let zD = 1; zD < Math.max(DD.length, xD.length); zD++) {
+           var jD, tD;
+           const JD = null !== (jD = DD[zD]) && void 0 !== jD ? jD : dD[zD],
+             kD = null !== (tD = xD[zD]) && void 0 !== tD ? tD : dD[zD];
+           if (void 0 === JD || void 0 === kD) return !1;
+           if ((!UD || null === pD(JD, FD)) && uD(JD) !== uD(kD)) return !1
+         }
+         return !0
+       }
+       const fD = {
+           giveItem: [void 0, void 0, "1"]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L698-L799` → after: `L212-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L212-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L212-L230) · [Before (L698-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L698-L799)

```diff
-         children: [(0, np.jsx)("span", {
-           className: "PlayerProfilePrivacyRowIcon",
-           children: (0, np.jsx)(kp.e, {
-             name: "lock"
-           })
-         }), (0, np.jsxs)("span", {
-           className: "PlayerProfilePrivacyRowText",
-           children: [(0, np.jsx)("span", {
-             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
-             children: Tp("homePage:profilePrivacy")
-           }), (0, np.jsx)("span", {
-             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
-             children: Tp("homePage:profilePrivacyRowSubtitle")
-           })]
-         }), (0, np.jsx)(kp.e, {
-           name: "caret-right",
- ... (86 more removed lines; see GitHub link above)
+         nD = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qD = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         ID = /`([^`\n]+)`/g,
+         cD = 1e3;
+ 
+       function CD(DD, JD) {
+         if (null === JD || void 0 === JD || DD.length > cD || !DD.includes("api.")) return null;
+         const FD = new Set([...DD.matchAll(sD.g)].map((DD => {
+           let [JD] = DD;
+           return JD
+         })));
+         if (FD.size > 1 || 0 === FD.size && !qD.test(DD)) return null;
+         const kD = 1 === FD.size ? [...FD][0] : "onPlayerJoin",
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L801-L810` → after: `L232-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L232-L237) · [Before (L801-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L801-L810)

```diff
-             const zp = (null === (Zp = bp.current) || void 0 === Zp ? void 0 : Zp.userContext) === pp ? bp.current.bySection : {};
-             bp.current = {
-               userContext: pp,
-               bySection: {
-                 ...zp,
-                 [op]: gp
-               }
-             }, Op() && Tp()
-           }), (gp => {
-             if (console.error("Failed to set profile visibility", op, gp), Op()) {
+             const FD = DD[1],
+               jD = Object.hasOwn(nD, FD) ? nD[FD] : void 0,
+               tD = void 0 === jD ? null : uD(zD, DD.index + DD[0].length),
+               eD = null === tD || void 0 === jD ? null : pD(tD[jD], UD);
+             if (null === eD) continue;
+             const yD = (null !== (xD = JD.calls) && void 0 !== xD ? xD : []).find((DD => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L812-L821` → after: `L239-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L239-L245) · [Before (L812-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L812-L821)

```diff
-               if (qp.current) Cp(pp, op, (() => {
-                 var gp;
-                 return (null === (gp = bp.current) || void 0 === gp ? void 0 : gp.userContext) === pp ? bp.current.bySection[op] : void 0
-               })()), po.NotificationProvider.showAlertPopup({
-                 title: null !== (Zp = null === gp || void 0 === gp ? void 0 : gp.errorMessageForUser) && void 0 !== Zp ? Zp : "general:error",
-                 confirmText: "general:ok"
-               });
-               Tp().then((gp => {
-                 gp && qp.current && Op() && Cp(pp, op, void 0)
-               }))
+               return DD.name === FD && (0, sD.k)(DD.where) === kD && (null === (JD = DD.strings[0]) || void 0 === JD ? void 0 : JD.trim().toLowerCase()) === eD.trim().toLowerCase()
+             }));
+             var dD;
+             if (void 0 !== yD) return {
+               where: yD.where,
+               line: null !== (dD = yD.line) && void 0 !== dD ? dD : null,
+               text: yD.strings[0]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L823-L835` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L247-L248) · [Before (L823-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L823-L835)

```diff
-           }))
-         }), [pp, Tp, Cp]);
-       return {
-         privacy: (0, Zp.useMemo)((() => {
-           if (null === gp) return null;
-           const op = {
-               ...gp
-             },
-             Zp = (null === zp || void 0 === zp ? void 0 : zp.userContext) === pp ? zp.bySection : {};
-           for (const [pp, gp] of Object.entries(Zp)) void 0 !== gp && (op[pp] = gp);
-           return op
-         }), [gp, zp, pp]),
-         setVisibility: ip
+           }
+         return null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L837-L864` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L250-L278) · [Before (L837-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L837-L864)

```diff
-     }
-     var Ao = gp(6600),
-       yo = gp(1401),
-       so = gp(2611),
-       Jo = gp(4981),
-       Lo = gp(2662),
-       ko = gp(6336),
-       Mo = gp(106),
-       no = gp(6689),
-       Xo = gp(1407);
-     const mo = [yp],
-       Wo = (0, dp.c)() ? (0, Zp.lazy)((() => Xo.c ? Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(335), gp.e(186)]).then((() => gp(54522))) : Promise.all([gp.e(303), gp.e(334), gp.e(302), gp.e(314), gp.e(337), gp.e(345), gp.e(209)]).then((() => gp(54550 … [truncated]
- 
-     function co(pp) {
-       var op;
-       let {
- ... (12 more removed lines; see GitHub link above)
+       const ZD = 4,
+         VD = 2,
+         bD = 50;
+ 
+       function TD(DD) {
+         var JD, FD;
+         if (null === DD || void 0 === DD) return null;
+         const kD = (null !== (JD = DD.calls) && void 0 !== JD ? JD : []).flatMap((DD => {
+             let {
+               name: JD,
+               strings: FD,
+               where: kD
+             } = DD;
+             return "onPlayerJoin" !== (0, sD.k)(kD) || void 0 === FD[0] ? [] : "giveItem" === JD ? [FD[0]] : "applyEffect" === JD ? [`the ${FD[0]} effect`] : []
+           })),
+           UD = (null !== (FD = DD.messages) && void 0 !== FD ? FD : []).filter((DD => {
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L866-L932` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L280-L281) · [Before (L866-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L866-L932)

```diff
-       let Dp = Zp("homePage:profileUnknown");
-       gp.accountCreatedAt && (Dp = new Date(gp.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const ap = null !== (op = gp.matchesPlayed) && void 0 !== op ? op : 0;
-       return (0, np.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== gp.timePlayedHidden && (0, np.jsx)(Xp, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: Zp("homePage:profileTimePlayed"),
-           value: (0, Jo.c)(gp.totalPlayMinutes)
-         }), (0, np.jsx)(Xp, {
-           tone: "teal",
- ... (51 more removed lines; see GitHub link above)
+ 
+       function iD(DD) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L934-L972` → after: `L283-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L283-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L283-L320) · [Before (L934-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L934-L972)

```diff
-         if (xp) return;
-         if (!Gp) return void po({
-           status: "notFound",
-           playerKey: wp
-         });
-         const op = "urlId" in Gp && (null === (pp = hp.current) || void 0 === pp ? void 0 : pp.urlId) === Gp.urlId && tp.current === Yp;
-         if (op && ep.current) return;
-         const gp = op ? null : Ap.b.peek(Yp, Gp);
-         let Zp = !1;
-         const Tp = pp => "loaded" === pp.status && (pp.playerKey === wp || "urlId" in Gp && pp.profile.urlId === Gp.urlId);
-         return gp ? (tp.current = Yp, ep.current = !1, po({
-           status: "loaded",
-           profile: gp,
-           playerKey: wp
-         }), Ap.b.invalidate(Gp)) : po((pp => Tp(pp) ? pp : {
-           status: "loading"
- ... (23 more removed lines; see GitHub link above)
+         return DD.length <= 1 ? null !== (JD = DD[0]) && void 0 !== JD ? JD : "" : `${DD.slice(0,-1).join(", ")} and ${DD[DD.length-1]}`
+       }
+       const mD = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function KD(DD) {
+         return new Set(DD.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((DD => "" === DD || mD.has(DD) ? [] : /^(?:minutes?|mins?)$/.test(DD) ? ["min"] : /^(?:seconds?|secs?)$/.test(DD) ? ["sec"] : [DD.length > 3 && DD … [truncated]
+       }
+ 
+       function ED(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kD = KD(DD),
+           sD = KD(JD);
+         return kD.size >= 2 && kD.size >= FD * sD.size && [...kD].every((DD => sD.has(DD)))
+       }
+ 
+       function YD(DD) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L974-L982` → after: `L322-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L322-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L322-L335) · [Before (L974-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L974-L982)

```diff
-       }), [xp, wp, Yp, oo]);
-       const zo = "loading" === Np.status || Np.playerKey === wp || "loaded" === Np.status && !!Gp && "urlId" in Gp && Np.profile.urlId === Gp.urlId ? Np : {
-           status: "loading"
-         },
-         Oo = "loaded" === zo.status ? zo.profile : null,
-         Do = "loading" === zo.status ? null : function(pp) {
-           if ("loaded" === pp.status) {
-             const {
-               profile: op
+         if (/\breplace\b/i.test(JD)) {
+           var GD, BD, LD;
+           const DD = null === (GD = /`([^`\n]+)`/.exec(JD)) || void 0 === GD || null === (BD = GD[1]) || void 0 === BD ? void 0 : BD.replace(/\s+/g, " ").trim(),
+             FD = void 0 === DD ? void 0 : yD.find((JD => void 0 !== JD.line && JD.line.replace(/\s+/g, " ").trim() === DD));
+           return void 0 !== FD && 1 === rD.length && YD(FD.line) === rD[0].name && ED(rD[0].text, FD.text, MD) && dD(rD[0].text) !== dD(FD.text) ? {
+             kind: "sameWords",
+             where: FD.where,
+             line: null !== (LD = FD.line) && void 0 !== LD ? LD : null,
+             text: FD.text
+           } : null
+         }
+         const SD = new Set(zD.callbacks.map((DD => {
+             let {
+               name: JD
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L984-L989` → after: `L337-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L337-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L337-L348) · [Before (L984-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L984-L989)

```diff
-             return (0, Bp.U)({
-               urlId: op.urlId,
-               name: op.player.name,
-               ranks: op.player.ranks,
-               socialLinks: op.socialLinks
-             })
+             return JD
+           }))),
+           fD = new Set([...JD.matchAll(sD.g)].map((DD => {
+             let [JD] = DD;
+             return JD
+           })).filter((DD => SD.has(DD))));
+         if (1 !== fD.size) return null;
+         const nD = [...fD][0],
+           qD = yD.filter((DD => (0, sD.k)(DD.where) === nD));
+         for (const {
+             name: kD,
+             text: sD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L991-L1022` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L350-L357) · [Before (L991-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L991-L1022)

```diff
-           return "notFound" === pp.status ? (0, Bp.db)() : null
-         }(zo),
-         ao = null !== Oo && void 0 !== Oo && Oo.urlId ? (0, Op.i)({
-           urlId: Oo.urlId,
-           name: Oo.player.name
-         }) : null;
-       (0, qp.f)(ao);
-       const Bo = null !== Oo && void 0 !== Oo && Oo.player.cosmetics.profileEffect ? sp.d[Oo.player.cosmetics.profileEffect] : void 0,
-         Io = null !== Oo && !xp && Yp.getPlayerName().toLowerCase() === Oo.player.name.toLowerCase(),
-         bo = (0, Lo.c)(null === Oo || void 0 === Oo ? void 0 : Oo.player.name),
-         jo = Io && Yp.playerHasRank("youtuber");
-       hp.current = Oo;
-       const qo = (0, Zp.useCallback)((() => {
-           if (!Gp) return Promise.resolve(!1);
-           Ap.b.invalidate(Gp);
-           const pp = Ap.b.get(Yp, Gp).then((op => {
- ... (16 more removed lines; see GitHub link above)
+           of rD) {
+           const DD = qD.find((DD => YD(DD.line) === kD && ED(sD, DD.text) && dD(sD) !== dD(DD.text)));
+           var ID;
+           if (void 0 !== DD) return {
+             kind: "sameWords",
+             where: DD.where,
+             line: null !== (ID = DD.line) && void 0 !== ID ? ID : null,
+             text: DD.text
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1024-L1033` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L359-L361) · [Before (L1024-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1024-L1033)

```diff
-         }(Oo)), [Oo]),
-         {
-           privacy: Uo,
-           setVisibility: ro
-         } = Fo(Yp, null !== (pp = null === Oo || void 0 === Oo ? void 0 : Oo.player.name) && void 0 !== pp ? pp : null, io, qo),
-         Vo = (0, Zp.useCallback)((pp => {
-           ro("playDays", pp)
-         }), [ro]);
-       (0, Hp.k)(Io ? Oo : null, Yp, qo);
-       const vo = (0, Zp.useCallback)((() => {
+         }
+         const cD = qD.find((DD => void 0 !== DD.line && /\bapi\.sendMessage\b/.test(DD.line))),
+           CD = ND.test(`${null!==FD&&void 0!==FD?FD:""}\n${xD}`);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1035-L1042` → after: `L363-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L363-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L363-L372) · [Before (L1035-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1035-L1042)

```diff
-         const op = hp.current;
-         return !(!op || null === (pp = Qp.current) || void 0 === pp || !pp.isReady()) && (Qp.current.setAllCosmetics(op.player.cosmetics), !0)
-       }), []);
-       return (0, Zp.useEffect)((() => {
-         if (!Oo) return;
-         let pp, op = !1;
-         const gp = () => {
-           op || vo() || (pp = setTimeout(gp, 100))
+         if ("onPlayerJoin" === nD && void 0 !== cD && CD && rD.some((DD => {
+             let {
+               name: JD
+             } = DD;
+             return "sendMessage" === JD
+           }))) return {
+           kind: "secondMessage",
+           where: cD.where,
+           line: null !== (ZD = cD.line) && void 0 !== ZD ? ZD : null,
+           text: cD.text
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1044-L1217` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L374-L379) · [Before (L1044-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1044-L1217)

```diff
-         return gp(), () => {
-           op = !0, clearTimeout(pp)
-         }
-       }), [Oo, vo]), (0, np.jsxs)("div", {
-         className: Lp()("PlayerProfile", {
-           PlayerProfilePortrait: Mp
-         }),
-         children: [Do && (0, np.jsx)(Dp.c, {
-           meta: Do
-         }), (0, np.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [Bo && (0, np.jsx)(Bo, {}), !Bo && (0, np.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${Kp.current})`
-             }
- ... (158 more removed lines; see GitHub link above)
+         const VD = (null !== (eD = zD.calls) && void 0 !== eD ? eD : []).filter((DD => "giveItem" === DD.name && (0, sD.k)(DD.where) === nD && void 0 !== DD.strings[0]));
+         return aD.test(null !== FD && void 0 !== FD ? FD : "") && DD.split("\n").some((DD => /\bapi\.giveItem\s*\(/.test(DD) && null !== tD(DD, JD, zD, !0))) && VD.length > 0 ? {
+           kind: "gives",
+           where: nD,
+           items: [...new Set(VD.map((DD => DD.strings[0])))]
+         } : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1219-L1252` → after: `L381-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L381-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L381-L415) · [Before (L1219-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1219-L1252)

```diff
-     };
- 
-     function Cp(pp) {
-       let {
-         platform: op
-       } = pp;
-       const gp = "youtube" === op;
-       return (0, jp.jsxs)("span", {
-         className: Tp()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: gp
-         }),
-         children: [gp && (0, jp.jsx)(lp.b, {
-           variant: "white"
-         }), !gp && (0, jp.jsx)(Dp.e, {
-           name: qp[op].icon,
-           kit: "brands"
- ... (18 more removed lines; see GitHub link above)
+ 
+       function HD(DD) {
+         return new Map(DD.flatMap((DD => {
+           var JD;
+           let {
+             name: FD,
+             value: kD
+           } = DD;
+           const sD = null === (JD = /^(["'`])(.*)\1$/.exec(kD)) || void 0 === JD ? void 0 : JD[2];
+           return void 0 === sD ? [] : [
+             [FD, sD]
+           ]
+         })))
+       }
+     },
+     9289: (DD, JD, FD) => {
+ ... (19 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1254-L1277` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L417-L423) · [Before (L1254-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1254-L1277)

```diff
-         if (!Tp || !lp) return;
-         Ip.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: Up.name
-             }
-           },
-           prefixText: zp.n[op],
-           placeholderText: "playBloxd",
-           initialValue: null !== (pp = null === gp || void 0 === gp ? void 0 : gp.handle) && void 0 !== pp ? pp : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: gp ? "general:remove" : void 0
-         }).getResult().then((async pp => {
-           if ("notificationTornDown" !== pp && null !== pp) try {
- ... (8 more removed lines; see GitHub link above)
+         const FD = DD.trim(),
+           kD = null === (JD = /^\((.*)\)$/.exec(FD)) || void 0 === JD ? void 0 : JD[1];
+         if (void 0 === kD) return FD;
+         let sD = 0;
+         for (const UD of kD)
+           if (sD += "(" === UD ? 1 : ")" === UD ? -1 : 0, sD < 0) return FD;
+         return kD.trim()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1279-L1323` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L425-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L425-L442) · [Before (L1279-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1279-L1323)

```diff
-       if (gp) {
-         const pp = `@${gp.handle}`;
-         return (0, jp.jsxs)(bp.b, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": Up.color
-           },
-           href: gp.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, jp.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, jp.jsx)(Cp, {
- ... (29 more removed lines; see GitHub link above)
+     },
+     9274: (DD, JD, FD) => {
+       FD.d(JD, {
+         c: () => cD,
+         f: () => CD
+       });
+       var kD = FD(9217),
+         sD = FD(7627);
+       const UD = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         xD = /(<=|>=|<|>)\s*$/,
+         dD = /^\s*(<=|>=|<|>)(?![<>=])/,
+         uD = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         pD = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         zD = 50,
+         jD = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1325-L1332` → after: `L444-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L444-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L444-L467) · [Before (L1325-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1325-L1332)

```diff
-       return (0, jp.jsxs)(bp.b, {
-         as: "button",
-         level: 3,
-         interactive: !0,
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           "--boxBackground": Up.color
+ 
+       function eD(DD, JD, FD) {
+         let kD = 0,
+           sD = JD;
+         for (; sD >= 0 && sD < DD.length; sD += FD) {
+           const JD = DD[sD],
+             UD = 1 === FD ? ")]}" : "([{";
+           if ((1 === FD ? "([{" : ")]}").includes(JD)) kD++;
+           else if (UD.includes(JD)) {
+             if (0 === kD) break;
+             kD--
+           } else if (0 === kD) {
+             const kD = 1 === FD ? DD.slice(sD, sD + 2) : DD.slice(sD - 1, sD + 1),
+               UD = ">" === JD && "=" === DD[sD - 1];
+             if ("&&" === kD || "||" === kD || "?:,;".includes(JD) || "=" === JD && "<=" !== kD && ">=" !== kD || UD) break;
+             if ("!" === JD && -1 === FD && "=" !== DD[sD + 1]) return null
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1334-L1336` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L469-L471) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1334-L1336)

```diff
-         ...(0, ap.fb)(),
-         onClick: () => {
-           rp()
+         hD = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1338-L1393` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L473-L480) · [Before (L1338-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1338-L1393)

```diff
-         children: [(0, jp.jsx)(Cp, {
-           platform: op
-         }), (0, jp.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, jp.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
-             children: Up.name
-           }), (0, jp.jsx)("span", {
-             className: "PlayerProfileSocialLinkCount SmallTextLight",
-             children: ip("homePage:profileSocialLinkAdd")
-           })]
-         }), (0, jp.jsx)(bp.b, {
-           as: "span",
-           level: 3,
-           className: "PlayerProfileSocialLinkEditButton",
-           children: (0, jp.jsx)(Dp.e, {
- ... (40 more removed lines; see GitHub link above)
+         rD = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         GD = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function BD(DD) {
+         return DD.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1395-L1399` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L482-L491) · [Before (L1395-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1395-L1399)

```diff
-       set(pp) {
-         if (pp !== this.value) {
-           this.value = pp;
-           for (const pp of this.listeners) pp()
-         }
+ 
+       function LD(DD) {
+         const JD = BD(DD);
+         return /^(?:cost|price)$/.test(JD.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(JD[0]) || /^(?:needed|required)$/.test(JD.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1401-L1403` → after: `L493-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L493-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L493-L534) · [Before (L1401-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1401-L1403)

```diff
-       claim(pp) {
-         return this.set(pp), () => {
-           this.value === pp && this.set(null)
+       const SD = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const fD = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         nD = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function qD(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           UD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           xD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (JD.length > zD) return null;
+         if (kD) return {
+           hint: `a bigger ${DD} makes \`${JD}\` true later, so it lasts longer`,
+           ...yD
+         };
+         const dD = `a bigger ${DD} makes \`${JD}\` true ${FD?"more":"less"} often`,
+           uD = function(DD, JD, FD, kD) {
+ ... (26 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1406-L1407` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L537-L569) · [Before (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1406-L1407)

```diff
-       get() {
-         return this.value
+ 
+       function ID(DD, JD) {
+         const FD = (0, kD.h)(DD);
+         if (function(DD, JD) {
+             const FD = new RegExp(`^\\s*${(0,kD.h)(DD)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...JD.matchAll(/\bsetTimeout\s*\(/g)].some((DD => {
+               const kD = function(DD, JD) {
+                 let FD = 0,
+                   kD = null,
+                   sD = -1;
+                 for (let UD = JD; UD < DD.length; UD++) {
+                   const JD = DD[UD];
+                   if (null !== kD) "\\" === JD ? UD++ : JD === kD && (kD = null);
+                   else if ('"' === JD || "'" === JD || "`" === JD) kD = JD;
+                   else if ("([{".includes(JD)) FD++;
+                   else if (")]}".includes(JD)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1409-L1412` → after: `L571-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L571-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L571-L602) · [Before (L1409-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1409-L1412)

```diff
-       subscribe(pp) {
-         return this.listeners.add(pp), () => {
-           this.listeners.delete(pp)
-         }
+ 
+       function cD(DD, JD) {
+         var FD;
+         return null !== (FD = function(DD, JD, FD) {
+           const UD = `${(0,kD.h)(DD)}(?![\\w$])`,
+             zD = DD => (0, sD.g)(DD, new RegExp(UD), sD.q).length > 0;
+           for (const kD of (0, sD.g)(JD, new RegExp(UD, "g"), sD.q)) {
+             const UD = JD.slice(0, kD.index),
+               yD = JD.slice(kD.index + DD.length),
+               hD = (0, sD.g)(UD, xD, (0, sD.n)("<>=!"))[0];
+             if (void 0 !== hD && uD.test(yD)) {
+               const kD = hD[1],
+                 sD = eD(JD, UD.length - hD[0].length - 1, -1);
+               if (null !== sD && !zD(sD)) {
+                 const JD = kD.startsWith(">") && tD(DD) && jD.test(sD);
+                 return qD(DD, `${sD} ${kD} ${DD}`, kD.startsWith("<"), JD, sD, FD, SD.test(yD))
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1414-L1429` → after: `L604-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L604-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/162.js#L604-L1193) · [Before (L1414-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/162.js#L1414-L1429)

```diff
-     }
- 
-     function zp(pp) {
-       const [op, gp] = (0, Zp.useState)((() => pp.get()));
-       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
-         gp(pp.get())
-       })))), [pp]), op
-     }
-   },
-   9166: () => {},
-   9170: pp => {
-     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
-   }
- };
- Object.freeze(modules);
- for (const pp in modules) Object.freeze(modules[pp]);
+     },
+     9265: (DD, JD, FD) => {
+         FD.d(JD, {
+           B: () => ED,
+           D: () => hD,
+           F: () => rD,
+           G: () => gD,
+           H: () => BD,
+           e: () => yD,
+           i: () => zD,
+           j: () => HD,
+           k: () => MD,
+           o: () => uD,
+           p: () => bD,
+           q: () => iD,
+           t: () => nD,
+ ... (574 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6)

```diff
-   37779: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       MetaInventoryTutorial: () => Lp
+   9263: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => kD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L26-L28` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L9-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/163.js#L9-L48) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/163.js#L26-L28)

```diff
-         giftVoucher: "metaInventory:tutorialVoucher",
-         xpBoost: "metaInventory:tutorialBoost",
-         gameGold: "metaInventory:tutorialGold"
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
+       musicVolumeLevel: .6,
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L30-L164` → after: `L50-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L50-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/163.js#L50-L177) · [Before (L30-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/163.js#L30-L164)

```diff
-       Vp = ".OwnProfilePreviewCard, .HomeHeaderTopPortrait .MinimalAccountButton, .HomeHeaderAccountIdentity .PlayerNamePreview",
-       vp = ".PauseMenuHub .PauseMenuSettings",
-       Sp = Up.c ? ".EverythingMenuCloseButton" : ".EverythingMenuTabSettings",
-       Rp = ".AccountSettingsViewProfile",
-       Fp = '[data-menu-tab="account"]',
-       Ap = ".MenuBarTabsDropdown",
-       yp = "[data-meta-inventory-row]";
-     let sp = !1;
- 
-     function Jp(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const gp of document.querySelectorAll(pp)) {
-         const pp = gp.getBoundingClientRect(),
-           Zp = pp.width > 0 && pp.height > 0 && (op || pp.bottom > 0 && pp.right > 0 && pp.top < window.innerHeight && pp.left < window.innerWidth),
-           Tp = "function" !== typeof gp.checkVisibility || gp.checkVisibility({
-             opacityProperty: !0,
- ... (119 more removed lines; see GitHub link above)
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L167` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/163.js#L180) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/163.js#L167)

```diff
-   9181: (pp, op, gp) => {
+   9259: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L170` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/163.js#L183-L188) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/163.js#L170)

```diff
-       g: () => Bp
+       i: () => sD,
+       k: () => uD,
+       o: () => UD,
+       r: () => pD,
+       s: () => kD,
+       u: () => dD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L172-L709` → after: `L190-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L190-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/163.js#L190-L212) · [Before (L172-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/163.js#L172-L709)

```diff
-     var Zp = gp(64),
-       Tp = gp(432),
-       zp = gp(1401),
-       Op = gp(1415),
-       Dp = gp(1840),
-       ap = gp(5173);
- 
-     function Bp() {
-       const pp = (0, zp.h)();
-       if (function() {
-           const [pp, op] = (0, Zp.useState)((() => Dp.NotificationProvider.hasPopup()));
-           return (0, Zp.useEffect)((() => {
-             const pp = () => {
-               op(Dp.NotificationProvider.hasPopup())
-             };
-             return pp(), Dp.NotificationProvider.subscribePopupChanges(pp)
- ... (522 more removed lines; see GitHub link above)
+     let kD = function(DD) {
+         return DD[DD.DEFAULT = 0] = "DEFAULT", DD[DD.BOAT = 1] = "BOAT", DD[DD.GLIDER = 2] = "GLIDER", DD[DD.BALLOON = 3] = "BALLOON", DD[DD.SLEEPING = 4] = "SLEEPING", DD[DD.RIDING_MOB = 5] = "RIDING_MOB", DD[DD.CAR = 6] = "CAR", DD[DD.HOVERCRAFT = 7] = "HOVERCRAFT", DD
+       }({}),
+       sD = function(DD) {
+         return DD[DD.WOOD = 0] = "WOOD", DD[DD.OBSIDIAN = 1] = "OBSIDIAN", DD[DD.SPEED = 2] = "SPEED", DD
+       }({}),
+       UD = function(DD) {
+         return DD[DD.WOOD = 0] = "WOOD", DD[DD.IRON = 1] = "IRON", DD[DD.GOLD = 2] = "GOLD", DD[DD.DIAMOND = 3] = "DIAMOND", DD
+       }({}),
+       xD = function(DD) {
+         return DD[DD.YELLOW = 0] = "YELLOW", DD[DD.WHITE = 1] = "WHITE", DD[DD.RED = 2] = "RED", DD[DD.PURPLE = 3] = "PURPLE", DD[DD.PINK = 4] = "PINK", DD[DD.ORANGE = 5] = "ORANGE", DD[DD.MAGENTA = 6] = "MAGENTA", DD[DD.LIME = 7] = "LIME", DD[DD.LIGHT_GRAY = 8] = "LIGHT_GRAY", D … [truncated]
+       }({}),
+       dD = function(DD) {
+         return DD[DD.ROTATION_1 = 0] = "ROTATION_1", DD[DD.ROTATION_2 = 1] = "ROTATION_2", DD[DD.ROTATION_3 = 2] = "ROTATION_3", DD[DD.ROTATION_4 = 3] = "ROTATION_4", DD
+       }({}),
+       uD = function(DD) {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 165];
+ export const ids = [164, 268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   9201: (pp, op, gp) => {
+   42150: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L33-L36` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L7) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L33-L36)

```diff
-       i: () => Ip,
-       j: () => Bp,
-       l: () => ap,
-       o: () => Dp
+       h: () => ID
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L38-L47` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L9-L24) · [Before (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L38-L47)

```diff
-     var Zp = gp(1521),
-       Tp = gp(9201),
-       zp = gp(1620);
-     const Op = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Dp = "https://openai.com/policies/terms-of-use/",
-       ap = "https://openai.com/policies/privacy-policy/",
-       Bp = "https://openai.com/enterprise-privacy/",
-       Ip = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function lp() {
+     FD(38623);
+     var kD = FD(66),
+       sD = FD(1855),
+       UD = FD(2711),
+       xD = FD(2772),
+       dD = FD(18),
+       uD = FD(4150),
+       pD = FD(42157),
+       zD = FD(42159),
+       jD = FD(38585),
+       tD = FD(38617),
+       eD = FD(38652),
+       yD = FD(38644);
+     var hD = FD(1349);
+     const rD = (0, kD.memo)((function() {
+       var DD;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L49-L50` → after: `L26-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L26-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L26-L76) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L49-L50)

```diff
-         t: pp
-       } = (0, Zp.D)();
+         isTouchScreen: JD,
+         clientEscMenuOptions: FD,
+         scriptedCameraFacing: UD,
+         crosshairShownOverride: rD,
+         crosshairGameView: BD
+       } = (0, dD.p)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), LD = (0, uD.n)("gunshotOrigin"), SD = (0, kD.useRef)(null), fD = (0, kD.useRef)(!1), [nD, qD] = (0, kD.useState)(GD);
+       (0, sD.f)("cameraZoomSet", qD), (0, kD.useEffect)((() => {
+         qD(GD())
+       }), []);
+       const cD = (0, xD.l)("heldItemAim"),
+         CD = (0, eD.k)(),
+         ZD = (0, uD.n)("_spectatorHud"),
+         bD = null !== (DD = null === ZD || void 0 === ZD ? void 0 : ZD.watchingId) && void 0 !== DD ? DD : null,
+         TD = !0 === (null === ZD || void 0 === ZD ? void 0 : ZD.close),
+         iD = null === ZD || void 0 === ZD ? void 0 : ZD.viewedCrosshair,
+         mD = null === ZD || void 0 === ZD ? void 0 : ZD.holdsGun,
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L52-L57` → after: `L78-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L78-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L78-L86) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L52-L57)

```diff
-         children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Bp,
-           children: pp("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, zp.jsx)(Tp.d, {
-           href: Ip,
-           children: pp("aiHelperSafetyCheck:privacyPolicy")
+         children: [ED && (0, hD.jsx)(VD, {
+           custom: YD.forGuns && "shapes" === YD.style ? YD : null,
+           touch: JD,
+           watched: null !== KD
+         }), !ED && (0, hD.jsx)(tD.e, {
+           settings: YD,
+           touch: JD,
+           pressRef: SD,
+           pressed: "shapes" === YD.style ? aD : fD.current
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L60` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L89) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L60)

```diff
-     }
+     }));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L63-L71` → after: `L92-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L92-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L92-L114) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L63-L71)

```diff
-       const {
-         t: pp
-       } = (0, Zp.D)();
-       return (0, zp.jsxs)(zp.Fragment, {
-         children: [pp("superBotXd:deepSeekNotice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Op,
-           children: pp("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       return UD.gameBridge.lookup("cameraZoom", null)
+     }
+     const BD = [{
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }],
+       LD = {
+         current: null
+       },
+       SD = {
+         current: null
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L75-L86` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L118) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L75-L86)

```diff
-       const {
-         t: pp
-       } = (0, Zp.D)();
-       return (0, zp.jsxs)(zp.Fragment, {
-         children: [pp("aiHelperChatGpt:notice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Dp,
-           children: pp("aiHelperChatGpt:terms")
-         }), " ", (0, zp.jsx)(Tp.d, {
-           href: ap,
-           children: pp("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       return qD ? 0 : nD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L108-L223` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L122) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: op
-       } = pp;
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, Cp.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, Cp.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, Cp.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, Cp.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, Cp.jsxs)("table", {
-           children: [(0, Cp.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       return ((0, pD.f)(DD) - (0, pD.f)(0)) * window.innerHeight / 100
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L227-L585` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L126-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L126-L131) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: op
-       } = pp;
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, Cp.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, Cp.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, Cp.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, Cp.jsxs)("table", {
-           children: [(0, Cp.jsxs)("tr", {
-             children: [(0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       var JD;
+       if (null === (JD = SD.current) || void 0 === JD || JD.call(SD, CD(DD)), BD[0].current) {
+         const JD = `${(0,pD.f)(DD)}vh`;
+         BD[0].current.style.transform = `translateX(calc(0px - ${JD}))`, BD[1].current.style.transform = `translateX(calc(0px + ${JD}))`, BD[2].current.style.transform = `translateY(calc(0px - ${JD}))`, BD[3].current.style.transform = `translateY(calc(0px + ${JD}))`
+       }
+       LD.current && (LD.current.style.filter = `blur(${Math.round(DD/10)}px)`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L591` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L136-L138) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L591)

```diff
-         allowsPersonalizedAds: op
+         custom: JD,
+         touch: FD,
+         watched: UD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L593-L1035` → after: `L140-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L140-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L140-L165) · [Before (L593-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L593-L1035)

```diff
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, Cp.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, Cp.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, Cp.jsxs)("table", {
-           children: [(0, Cp.jsxs)("tr", {
-             children: [(0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "What They Collect"
- ... (427 more removed lines; see GitHub link above)
+       const xD = (0, sD.i)("aimingOverlay", "none"),
+         dD = "1.2vh",
+         uD = "0.3vh";
+       (0, kD.useEffect)((() => {
+         fD && !qD && ZD(fD)
+       }), []);
+       const pD = (0, kD.useRef)(null !== JD),
+         zD = (0, kD.useRef)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         var DD;
+         (qD = UD, JD) ? null === (DD = SD.current) || void 0 === DD || DD.call(SD, CD(cD())): (pD.current || UD || zD.current) && ZD(cD());
+         pD.current = null !== JD, zD.current = UD
+       }), [JD, UD]), (0, kD.useLayoutEffect)((() => () => {
+         qD = !1
+       }), []), (0, hD.jsxs)(hD.Fragment, {
+         children: ["sniper" === xD && (0, hD.jsxs)("div", {
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1037-L1069` → after: `L167-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L167-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L167-L212) · [Before (L1037-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1037-L1069)

```diff
-         }), (0, Cp.jsx)("h4", {
-           children: "Platform Integrations"
-         }), (0, Cp.jsxs)("table", {
-           children: [(0, Cp.jsxs)("tr", {
-             children: [(0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "Information Processed"
-               })
-             }), (0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "What They Do"
-               })
- ... (17 more removed lines; see GitHub link above)
+         }), (0, hD.jsxs)("div", {
+           className: "GunCrosshairWrapper",
+           style: {
+             opacity: "sniper" === xD ? 0 : 1
+           },
+           children: [JD && (0, hD.jsx)(tD.e, {
+             settings: JD,
+             touch: FD,
+             spreadRef: SD
+           }), !JD && (0, hD.jsxs)(hD.Fragment, {
+             children: [(0, hD.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: dD,
+                 height: uD,
+                 top: "49.85vh",
+ ... (30 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1076-L1251` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L244-L246) · [Before (L1076-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1076-L1251)

```diff
-         CA: {
-           name: "Canada",
-           status: "bySubdivision"
-         },
-         US: {
-           name: "the United States",
-           status: "bySubdivision"
-         },
-         AT: {
-           name: "Austria",
-           status: "off"
-         },
-         AX: {
-           name: "\xc5land",
-           status: "off"
-         },
- ... (160 more removed lines; see GitHub link above)
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1254-L1272` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L249-L251) · [Before (L1254-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1254-L1272)

```diff
-         "CA-QC": {
-           name: "Quebec",
-           status: "linked"
-         },
-         "CA-AB": {
-           name: "Alberta",
-           status: "linked"
-         },
-         "CA-BC": {
-           name: "British Columbia",
-           status: "linked"
-         },
-         "CA-MB": {
-           name: "Manitoba",
-           status: "linked"
-         },
- ... (3 more removed lines; see GitHub link above)
+         crosshairAccuracy: DD => {
+           const JD = sD.crosshairAccuracy.at(-1);
+           JD ? JD.hook(DD) : kD = DD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1274-L1276` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L253-L255) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1274-L1276)

```diff
-         "CA-NL": {
-           name: "Newfoundland and Labrador",
-           status: "linked"
+         turnDamageIndicators: DD => {
+           var JD;
+           null === (JD = sD.turnDamageIndicators.at(-1)) || void 0 === JD || JD.hook(DD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1278-L1508` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L257-L259) · [Before (L1278-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1278-L1508)

```diff
-         "CA-NS": {
-           name: "Nova Scotia",
-           status: "linked"
-         },
-         "CA-NT": {
-           name: "the Northwest Territories",
-           status: "linked"
-         },
-         "CA-NU": {
-           name: "Nunavut",
-           status: "linked"
-         },
-         "CA-ON": {
-           name: "Ontario",
-           status: "linked"
-         },
- ... (215 more removed lines; see GitHub link above)
+         turnSoundCues: DD => {
+           var JD;
+           null === (JD = sD.turnSoundCues.at(-1)) || void 0 === JD || JD.hook(DD)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1514` → after: `L264-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L264-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L264-L274) · [Before (L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1514)

```diff
-       return pp.replace(/^the /, "").localeCompare(op.replace(/^the /, ""))
+       const FD = {
+           hook: JD
+         },
+         xD = sD[DD];
+       if (xD.push(FD), "crosshairAccuracy" === DD && null !== kD) {
+         const DD = kD;
+         kD = null, UD.crosshairAccuracy(DD)
+       }
+       return () => {
+         const DD = xD.indexOf(FD); - 1 !== DD && xD.splice(DD, 1)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1521-L1566` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L278) · [Before (L1521-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1521-L1566)

```diff
-       const {
-         countries: pp,
-         subdivisions: op
-       } = function(pp) {
-         const op = [],
-           gp = [];
-         for (const [Zp, Tp] of Object.entries(Vp))
-           if ("bySubdivision" === Tp.status) {
-             const op = Object.entries(vp).filter((op => {
-               let [gp, Tp] = op;
-               return gp.startsWith(`${Zp}-`) && pp(Tp)
-             })).map((pp => {
-               let [, op] = pp;
-               return op.name
-             }));
-             op.length > 0 && gp.push({
- ... (30 more removed lines; see GitHub link above)
+       return UD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1568-L1603` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L280-L283) · [Before (L1568-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1568-L1603)

```diff
- 
-     function Ap() {
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, Cp.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, Cp.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, Cp.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, Cp.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, Cp.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
- ... (20 more removed lines; see GitHub link above)
+   },
+   12071: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       return 0 === DD.length ? 0 : DD[Math.min(DD.length - 1, Math.floor(JD * DD.length))]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1606-L1615` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L286-L287) · [Before (L1606-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1606-L1615)

```diff
-     function yp() {
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, Cp.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, Cp.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+     function sD(DD) {
+       return DD.toFixed(1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1618-L1698` → after: `L300-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L300-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L300-L469) · [Before (L1618-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1618-L1698)

```diff
-     function sp() {
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Cp.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Cp.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Cp.jsxs)("ul", {
-           children: [(0, Cp.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Cp.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Cp.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Cp.jsx)("li", {
- ... (65 more removed lines; see GitHub link above)
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     }
+   },
+   38034: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       soundManager: () => ZD,
+       soundVolumes: () => ID
+     });
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+ ... (154 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1702-L1741` → after: `L579-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L579-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L579-L593) · [Before (L1702-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1702-L1741)

```diff
-       let {
-         section: op
-       } = pp;
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsxs)("h3", {
-           children: [op, " The AI Helper in the Code Editor"]
-         }), (0, Cp.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Cp.jsxs)("ul", {
-           children: [(0, Cp.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: rp.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Cp.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       return (0, kD.b)(sD, DD)
+     }
+   },
+   42235: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       var FD, kD, sD, UD, xD, dD, uD, pD;
+       return DD.name === JD.name && ((null === (FD = DD.attributes) || void 0 === FD || null === (kD = FD.customAttributes) || void 0 === kD ? void 0 : kD.stackKey) === (null === (sD = JD.attributes) || void 0 === sD || null === (UD = sD.customAttributes) || void 0 === UD ? void  … [truncated]
+     }
+     FD.d(JD, {
+       e: () => kD
+     })
+   },
+   42404: (DD, JD, FD) => {
+     function kD(DD) {
+       return DD.includes("Leaf Bed")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1745-L1833` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L597) · [Before (L1745-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1745-L1833)

```diff
-       let {
-         section: op
-       } = pp;
-       return (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Cp.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Cp.jsxs)("table", {
-           children: [(0, Cp.jsxs)("tr", {
-             children: [(0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Cp.jsx)("td", {
-               children: (0, Cp.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1836-L1995` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L600-L601) · [Before (L1836-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1836-L1995)

```diff
-     function kp() {
-       const {
-         t: pp
-       } = (0, zp.D)(), op = !(0, Dp.shouldUseUkPrivacyPolicy)(), gp = jp.d ? "2.7" : "2.5";
-       return (0, Cp.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Cp.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: pp("homePage:privacyPolicy")
-         }), (0, Cp.jsx)("p", {
-           children: (0, Cp.jsxs)("em", {
-             children: ["Last updated: ", bp.g.toLocaleDateString()]
-           })
-         }), (0, Cp.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Cp.jsx)("h2", {
- ... (144 more removed lines; see GitHub link above)
+     function UD(DD) {
+       return DD.includes(" Strongbed")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L1998-L2015` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L604-L605) · [Before (L1998-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L1998-L2015)

```diff
-     function Mp() {
-       const {
-         adMobPrivacyOptionsRequired: pp
-       } = (0, Ip.m)(["adMobPrivacyOptionsRequired"]);
-       if (!pp) return null;
-       return (0, Cp.jsx)(ap.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await lp.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (pp) {
-               console.error("Failed to open AdMob privacy options:", pp)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function xD(DD) {
+       return kD(DD) || sD(DD) || UD(DD)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2019-L2035` → after: `L623-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L623-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/164.js#L623-L653) · [Before (L2019-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/164.js#L2019-L2035)

```diff
-       return (0, Tp.useEffect)((() => {
-         const pp = window.location.hash.slice(1);
-         var op;
-         "" !== pp && (null === (op = document.getElementById(pp)) || void 0 === op || op.scrollIntoView())
-       }), []), (0, Cp.jsxs)(Cp.Fragment, {
-         children: [(0, Op.isDiscordClient)() && (0, Cp.jsx)(Cp.Fragment, {
-           children: (0, Cp.jsx)(ap.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, Bp.o)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Cp.jsx)(Mp, {}), (0, Cp.jsx)(qp.b, {
-           className: "PrivacyPolicyLinks"
-         }), (0, Cp.jsx)(kp, {})]
- ... (1 more removed lines; see GitHub link above)
+       if (null !== UD) return UD;
+       const DD = [],
+         JD = [],
+         FD = [],
+         xD = [];
+       for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
+       return UD = {
+         leafBeds: DD,
+         woolBeds: JD,
+         strongBeds: FD,
+         beds: [...DD, ...JD, ...FD],
+         bedHeads: xD
+       }, UD
+     }
+     const dD = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   9197: (pp, op, gp) => {
+   42390: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10-L13` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/165.js#L7) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/165.js#L10-L13)

```diff
-       i: () => Ip,
-       j: () => Bp,
-       l: () => ap,
-       o: () => Dp
+       i: () => SD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L15-L22` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/165.js#L9-L26) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/165.js#L15-L22)

```diff
-     var Zp = gp(1521),
-       Tp = gp(9201),
-       zp = gp(1620);
-     const Op = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Dp = "https://openai.com/policies/terms-of-use/",
-       ap = "https://openai.com/policies/privacy-policy/",
-       Bp = "https://openai.com/enterprise-privacy/",
-       Ip = "https://legal.mistral.ai/terms/privacy-policy";
+     var kD = FD(3897),
+       sD = FD(1855),
+       UD = FD(66),
+       xD = FD(9259),
+       dD = FD(3860),
+       uD = FD(1564),
+       pD = FD(2711),
+       zD = FD(2677),
+       jD = FD(1862),
+       tD = FD(1447),
+       eD = FD(42398),
+       yD = FD(1319),
+       hD = FD.n(yD),
+       rD = FD(1710),
+       GD = FD(1788),
+       BD = FD(1536),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L27-L35` → after: `L31-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L31-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/165.js#L31-L157) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/165.js#L27-L35)

```diff
-       } = (0, Zp.D)();
-       return (0, zp.jsxs)(zp.Fragment, {
-         children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Bp,
-           children: pp("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, zp.jsx)(Tp.d, {
-           href: Ip,
-           children: pp("aiHelperSafetyCheck:privacyPolicy")
-         })]
+       } = (0, tD.I)(), [JD, FD] = (0, UD.useState)(!1), [yD, fD] = (0, UD.useState)(null), [qD, ID] = (0, UD.useState)(1), [cD, CD] = (0, UD.useState)(!1), [ZD, VD] = (0, UD.useState)(!1), bD = (0, UD.useRef)(0), TD = (0, UD.useRef)(!1), iD = (0, UD.useRef)(!1), mD = (0, UD.useRe … [truncated]
+ 
+       function ED() {
+         const DD = null !== yD && void 0 !== yD ? yD : "Rested Speed";
+         pD.gameBridge.send("wakeUp", ZD ? DD : null), KD.current = null, FD(!1), fD(null), ID(1), CD(!1), VD(!1)
+       }
+ 
+       function YD() {
+         return !cD && (ED(), !0)
+       }
+       return (0, sD.f)("PlayerPhysicsTypeUpdate", (DD => {
+         DD !== KD.current && (KD.current = DD, DD === xD.s.SLEEPING ? (iD.current || (bD.current = pD.gameBridge.lookup("cameraZoom", null), iD.current = !0), TD.current = !0, pD.gameBridge.send("setCameraZoom", 3), FD(!0), ID(function() {
+           for (const DD of pD.gameBridge.lookup("blocksStandingOn", null)) {
+             if (eD.b.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
+             if (eD.b.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
+             if (eD.b.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
+ ... (111 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L40-L48` → after: `L932-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L932-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/165.js#L932-L1055) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/165.js#L40-L48)

```diff
-       const {
-         t: pp
-       } = (0, Zp.D)();
-       return (0, zp.jsxs)(zp.Fragment, {
-         children: [pp("superBotXd:deepSeekNotice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Op,
-           children: pp("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+       var DD;
+       null === (DD = kD) || void 0 === DD || DD()
+     }
+   },
+   43835: (DD, JD, FD) => {
+     FD.d(JD, {
+       A: () => cD,
+       E: () => qD,
+       F: () => bD,
+       J: () => SD,
+       K: () => fD,
+       N: () => rD,
+       P: () => CD,
+       R: () => iD,
+       S: () => yD,
+       U: () => YD,
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L52-L63` → after: `L1164-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L1164-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/165.js#L1164-L1194) · [Before (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/165.js#L52-L63)

```diff
-       const {
-         t: pp
-       } = (0, Zp.D)();
-       return (0, zp.jsxs)(zp.Fragment, {
-         children: [pp("aiHelperChatGpt:notice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Dp,
-           children: pp("aiHelperChatGpt:terms")
-         }), " ", (0, zp.jsx)(Tp.d, {
-           href: ap,
-           children: pp("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       if (null !== UD) return UD;
+       const DD = [],
+         JD = [],
+         FD = [],
+         xD = [];
+       for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
+       return UD = {
+         leafBeds: DD,
+         woolBeds: JD,
+         strongBeds: FD,
+         beds: [...DD, ...JD, ...FD],
+         bedHeads: xD
+       }, UD
+     }
+     const dD = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [165, 166, 709];
+ export const ids = [166];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   9201: (pp, op, gp) => {
+   9622: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L6)

```diff
-       d: () => Tp
+       e: () => xD,
+       g: () => dD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L10` → after: `L9-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L9-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L9-L635) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L10)

```diff
-     var Zp = gp(1620);
- 
-     function Tp(pp) {
+     var kD = FD(105);
+     const sD = "AW-16469618203",
+       UD = !(0, kD.isMobileApp)();
+ 
+     function xD() {
+       UD && window.gtag("config", sD)
+     }
+ 
+     function dD() {
+       UD && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${sD}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
+     }
+   },
+   41869: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (611 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L12-L13` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L637-L641) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L12-L13)

```diff
-         href: op,
-         children: gp
+         place: FD,
+         userContext: UD,
+         direct: xD,
+         matchedAt: dD,
+         rematch: uD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L15-L24` → after: `L643-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L643-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L643-L665) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L15-L24)

```diff
-       return (0, Zp.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: op,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [gp, " ", (0, Zp.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+       const pD = xD ? 1 / 0 : dD;
+       let zD;
+       try {
+         zD = await (0, fJ.loadWasmPlay)()
+       } catch (jD) {
+         return console.error("The wasm client did not load:", jD), (0, iD.r)({
+           websocketUrl: null
+         }), kD.d.errorWithCode(String(jD), sD.g.CONNECT_TO_GAME_SERVER, {
+           error: jD,
+           severity: JD.aborted ? "low" : "medium",
+           yD: JD.aborted
+         })
+       }
+       return zD.playWasmGame({
+         userContext: UD,
+         place: FD,
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L27` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L668) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L27)

```diff
-   9197: (pp, op, gp) => {
+   9308: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L29-L31` → after: `L670-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L670-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L670-L859) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L29-L31)

```diff
-       WorldCodeAiChatGptNotice: () => jp,
-       WorldCodeAiDeepSeekNotice: () => bp,
-       WorldCodeAiMistralNotice: () => lp,
+       e: () => zD,
+       f: () => eD
+     });
+     var kD = FD(9317),
+       sD = FD(27),
+       UD = FD(791),
+       xD = FD(1473),
+       dD = FD(2278),
+       uD = FD(9311),
+       pD = FD(2547);
+     const zD = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       jD = "gameServerRoute";
+     async function tD(DD) {
+       if (!DD.ok) {
+         const JD = await DD.text().catch((() => ""));
+         return 403 === DD.status && JD === kD.c ? "ipv6Refused" : "other"
+ ... (174 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L35-L36` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L863) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L35-L36)

```diff
-       l: () => ap,
-       o: () => Dp
+       m: () => jD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L38-L86` → after: `L865-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L865-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/166.js#L865-L1058) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/166.js#L38-L86)

```diff
-     var Zp = gp(1521),
-       Tp = gp(9201),
-       zp = gp(1620);
-     const Op = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Dp = "https://openai.com/policies/terms-of-use/",
-       ap = "https://openai.com/policies/privacy-policy/",
-       Bp = "https://openai.com/enterprise-privacy/",
-       Ip = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function lp() {
-       const {
-         t: pp
-       } = (0, Zp.D)();
-       return (0, zp.jsxs)(zp.Fragment, {
-         children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
-           href: Bp,
- ... (33 more removed lines; see GitHub link above)
+     var kD = FD(424),
+       sD = FD(1098),
+       UD = FD(1194),
+       xD = FD(27);
+     const dD = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       uD = "playSessionGameNameWithVariation",
+       pD = "wasMatchmakePlayer";
+ 
+     function zD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
+       (0, UD.h)(DD, dD)
+     }
+ ... (178 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L6)

```diff
-   9204: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => zp
+   9311: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD,
+       g: () => sD,
+       k: () => UD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L8-L22` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/167.js#L10-L39) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L22)

```diff
-     var Zp = gp(1521),
-       Tp = gp(1620);
- 
-     function zp() {
-       const {
-         t: pp
-       } = (0, Zp.D)();
-       return (0, Tp.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Tp.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: pp("homePage:termsOfService")
-         }), (0, Tp.jsx)("p", {
-           children: (0, Tp.jsx)("em", {
-             children: "Last updated: December 1, 2026"
+     var kD = FD(1104);
+     class sD extends Error {
+       constructor(DD) {
+         super("The game server didn't answer in time"), this.leg = DD, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const UD = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L24-L240` → after: `L41-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L41-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/167.js#L41-L401) · [Before (L24-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/167.js#L24-L240)

```diff
-         }), (0, Tp.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Tp.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, Tp.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, Tp.jsx)("h3", {
-           children: "2. Definitions"
-         }), (0, Tp.jsx)("p", {
-           children: (0, Tp.jsxs)("ul", {
-             children: [(0, Tp.jsx)("li", {
-               children: '"Account" means the account you create to access the Services.'
-             }), (0, Tp.jsx)("li", {
-               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
-             }), (0, Tp.jsx)("li", {
-               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
- ... (201 more removed lines; see GitHub link above)
+         }))
+       }
+     };
+     class xD {
+       constructor(DD) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kD.b(45e3, DD), this.slow = new kD.b(8e3, (() => {
+           this.countedSlow = !0, UD.add()
+         }))
+       }
+       restart() {
+         UD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+ ... (345 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   9209: (pp, op, gp) => {
+   42790: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/168.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/168.js#L6)

```diff
-       default: () => bp
+       getShaderKitDownloads: () => zD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L16` → after: `L8-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L79) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L16)

```diff
-     var Zp = gp(1962),
-       Tp = gp(64),
-       zp = gp(120),
-       Op = gp(2030),
-       Dp = gp(430),
-       ap = gp(432),
-       Bp = gp(2453);
-     const Ip = new URL(Dp.r[ap.e.PRODUCTION]).origin;
-     var lp = gp(1620);
+     var kD = FD(9321);
+     const sD = "low high ultra".split(" ");
+ 
+     function UD(DD, JD) {
+       var FD, kD;
+       const sD = null !== (FD = null === (kD = /^\/\/ ?(.*)$/m.exec(JD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : "";
+       return {
+         name: DD,
+         fileName: DD,
+         detail: /^[^.]*\.?/.exec(sD)[0],
+         blob: () => new Blob([JD], {
+           type: "text/plain"
+         })
+       }
+     }
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L19-L25` → after: `L82-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L82-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/168.js#L82-L108) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/168.js#L19-L25)

```diff
-       const pp = (0, Op.x)();
-       return (0, Tp.useEffect)((() => {
-         const op = zp.currentUrl.getSearchParam("code");
-         zp.currentUrl.removeSearchParam("code"), null === op && (console.error("No authorization code found in the URL"), window.close());
-         const gp = {
-           type: `oauth_authentication_${pp.providerName}`,
-           code: op
+       return uD(new Map(pD.keys().filter((DD => DD.startsWith("./"))).sort().map((DD => [DD.slice(2), pD(DD)]))))
+     }
+   },
+   9321: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD
+     });
+     const kD = Array.from({
+       length: 256
+     }, ((DD, JD) => {
+       let FD = JD;
+       for (let kD = 0; kD < 8; kD++) FD = 1 & FD ? 3988292384 ^ FD >>> 1 : FD >>> 1;
+       return FD >>> 0
+     }));
+ 
+     function sD(DD) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L27-L41` → after: `L110-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L110-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/168.js#L110-L193) · [Before (L27-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/168.js#L27-L41)

```diff
-         for (const pp of (Tp = window.location.origin) === Ip ? [Tp, `https://${Bp.d}`] : [Tp]) {
-           var Zp;
-           null === (Zp = window.opener) || void 0 === Zp || Zp.postMessage(gp, pp)
-         }
-         var Tp;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, lp.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, lp.jsx)(Zp.d, {
-           showFace: !0,
-           loading: !0
-         })
-       })
+       var UD;
+       const xD = [],
+         dD = [];
+       let uD = 0;
+       for (const eD of DD) {
+         const DD = FD.encode(eD.name),
+           JD = FD.encode(eD.text),
+           UD = sD(JD),
+           pD = new DataView(new ArrayBuffer(30));
+         pD.setUint32(0, 67324752, !0), pD.setUint16(4, 20, !0), pD.setUint16(6, 2048, !0), pD.setUint16(8, 0, !0), pD.setUint16(10, kD.time, !0), pD.setUint16(12, kD.date, !0), pD.setUint32(14, UD, !0), pD.setUint32(18, JD.length, !0), pD.setUint32(22, JD.length, !0), pD.setUint1 … [truncated]
+         const zD = new DataView(new ArrayBuffer(46));
+         zD.setUint32(0, 33639248, !0), zD.setUint16(4, 20, !0), zD.setUint16(6, 20, !0), zD.setUint16(8, 2048, !0), zD.setUint16(10, 0, !0), zD.setUint16(12, kD.time, !0), zD.setUint16(14, kD.date, !0), zD.setUint32(16, UD, !0), zD.setUint32(20, JD.length, !0), zD.setUint32(24, J … [truncated]
+       }
+       const pD = dD.reduce(((DD, JD) => DD + JD.length), 0),
+         zD = new DataView(new ArrayBuffer(22));
+       zD.setUint32(0, 101010256, !0), zD.setUint16(8, DD.length, !0), zD.setUint16(10, DD.length, !0), zD.setUint32(12, pD, !0), zD.setUint32(16, uD, !0);
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L6)

```diff
-   9218: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => cp
+   41642: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => SD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L10)

```diff
-     var Zp = gp(64),
-       Tp = gp(2030),
-       zp = gp(1396),
+     var kD = FD(1530),
+       sD = FD(1313),
+       UD = FD(1319),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L12-L13` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L12-L16) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L12-L13)

```diff
-       Dp = gp(432),
-       ap = gp(9230),
+       dD = FD(66),
+       uD = FD(1927),
+       pD = FD(4801),
+       zD = FD(1447),
+       jD = FD(3945),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L15-L33` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L18-L24) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L15-L33)

```diff
-       Ip = gp(2023),
-       lp = gp(6694),
-       bp = gp(1954),
-       jp = gp(5319),
-       qp = gp(6697),
-       Cp = gp(2279),
-       ip = gp(6689),
-       Up = gp(1437),
-       rp = gp(1401),
-       dp = gp(2011),
-       Vp = gp(1531),
-       vp = gp(106),
-       Sp = gp(1521),
-       Rp = gp(1962),
-       Fp = gp(421),
-       Ap = gp(9224),
- ... (3 more removed lines; see GitHub link above)
+       eD = FD(4724),
+       yD = FD(4467),
+       hD = FD(4850),
+       rD = FD(1385),
+       GD = FD(1349);
+     const BD = 15e3,
+       LD = 2500;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L37-L40` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L29-L31) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L37-L40)

```diff
-         pack: op,
-         view: gp,
-         favourite: Zp,
-         notice: Tp
+         eventName: FD,
+         inPlace: UD = !1,
+         children: SD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L43-L50` → after: `L34-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L34-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L34-L116) · [Before (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L43-L50)

```diff
-         width: zp,
-         height: Dp
-       } = ap.t.thumb, {
-         live: lp
-       } = op;
-       return (0, Jp.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, Jp.jsxs)(sp.b, {
+         t: nD
+       } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
+         const {
+           userContext: FD,
+           isUserContextUpdating: kD
+         } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
+           requestKey: sD,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, dD.useEffect)((() => {
+           if (kD) return;
+           let UD, dD = !1;
+           const pD = async () => {
+             if ("visible" === document.visibilityState) try {
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L53-L73` → after: `L119-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L119-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L119-L143) · [Before (L53-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L53-L73)

```diff
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: [(0, Jp.jsxs)(Ip.LinkPreserveSearch, {
-             to: (0, Ap.T)(op.packId),
-             className: "ShaderPackCardLink",
-             children: [lp && (0, Jp.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, ap.v)(Vp.clientSideServerUrls.s3Url, lp, gp, "thumb"),
-               width: zp,
-               height: Dp,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), lp && (0, Jp.jsx)(yp.d, {
-               item: lp
- ... (5 more removed lines; see GitHub link above)
+           className: "GameEventPanelCard",
+           children: [(0, GD.jsxs)("div", {
+             className: "GameEventPanelInfo",
+             children: [(0, GD.jsxs)("div", {
+               className: "GameEventPanelStatus",
+               children: [(0, GD.jsxs)("span", {
+                 className: "GameEventPanelLive",
+                 children: [(0, GD.jsx)("span", {
+                   className: "GameEventPanelLiveDot"
+                 }), nD("gameEvents:live")]
+               }), (0, GD.jsxs)("span", {
+                 className: "GameEventPanelEndsIn",
+                 children: [nD("gameEvents:endsIn"), (0, GD.jsx)(yD.d, {
+                   toTime: qD.endsAt,
+                   onReachEndOfCountdown: () => {
+                     cD(!0)
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L75-L83` → after: `L145-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L145-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L145-L167) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L75-L83)

```diff
-               className: "ShaderPackCardText",
-               children: [Tp && (0, Jp.jsx)("div", {
-                 className: Op()("ShaderPackCardNotice", {
-                   Warning: "warning" === Tp.tone
-                 }),
-                 children: Tp.text
-               }), (0, Jp.jsx)("div", {
-                 className: "ShaderPackCardName SmallTextBold",
-                 children: op.name
+               className: "GameEventPanelPrize",
+               children: [(0, GD.jsxs)("div", {
+                 className: "GameEventPanelPrizeSummary",
+                 children: [(iD || mD) && (0, GD.jsxs)("div", {
+                   className: "GameEventPanelPrizePreview",
+                   children: [iD && (0, GD.jsx)(iD, {}), mD && (0, GD.jsx)("img", {
+                     className: "GameEventPanelPrizeImage",
+                     src: mD,
+                     alt: ""
+                   })]
+                 }), (0, GD.jsxs)("div", {
+                   className: "GameEventPanelPrizeText",
+                   children: [(0, GD.jsx)("div", {
+                     className: "GameEventPanelPrizeLabel",
+                     children: nD("gameEvents:prize")
+                   }), (0, GD.jsx)("div", {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L86-L87` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L170-L171) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L86-L87)

```diff
-           }), lp && (0, Jp.jsxs)("div", {
-             className: "ShaderPackCardStats",
+           }), (0, GD.jsxs)("div", {
+             className: "GameEventPanelLeaderboard",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L89-L96` → after: `L173-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L173-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L173-L238) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L89-L96)

```diff
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, Jp.jsx)(Bp.e, {
-                 name: "download"
-               }), (0, Fp.H)(lp.downloads)]
-             }), Zp && (0, Jp.jsx)(bp.B, {
-               onClick: Zp.onToggle,
-               isLiked: !0 === Zp.isFavourite,
-               isLoading: null === Zp.isFavourite
+               className: "GameEventPanelLeaderboardHeader",
+               children: [(0, GD.jsx)("h3", {
+                 className: "GameEventPanelLeaderboardTitle",
+                 children: nD(qD.leaderboard.titleKey)
+               }), (0, GD.jsx)(hD.c, {
+                 ariaLabel: nD("gameEvents:leaderboardScope"),
+                 options: sD.b.map((DD => ({
+                   value: DD,
+                   label: nD(`gameEvents:${DD}Scope`)
+                 }))),
+                 value: CD,
+                 onChange: ZD
+               })]
+             }), "loading" === VD.status && (0, GD.jsx)("div", {
+               className: "GameEventPanelLeaderboardLoader AnimFadeIn",
+               children: (0, GD.jsx)(tD.c, {})
+ ... (50 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L98` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L240) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L98)

```diff
-           })]
+           }), SD]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L106-L111` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L247-L248) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L106-L111)

```diff
-         results: op,
-         loading: gp,
-         failed: Zp,
-         onRetry: Tp,
-         view: zp,
-         previewView: Dp
+         event: JD,
+         progress: FD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L115-L153` → after: `L252-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L252-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L252-L287) · [Before (L115-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L115-L153)

```diff
-       } = (0, Sp.D)(), Bp = (0, kp.n)(), Ip = Date.now(), lp = null === op ? 0 : "owned" === op.kind ? op.packs.length : op.page.results.length;
-       return (0, Jp.jsxs)("div", {
-         className: Op()("ShaderPackBrowseResults", {
-           Loading: gp && null !== op
-         }),
-         children: [gp && null === op && (0, Jp.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, Jp.jsx)(Rp.d, {})
-         }), Zp && (0, Jp.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [ap("shaderPackListing:loadFailed"), (0, Jp.jsx)(bp.d, {
-             onClick: Tp,
-             children: ap("general:tryAgain")
-           })]
-         }), "listing" === (null === op || void 0 === op ? void 0 : op.kind) && lp > 0 && (0, Jp.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
- ... (23 more removed lines; see GitHub link above)
+       } = (0, zD.I)(), sD = null !== FD && JD.prizeGoals.some(((DD, JD) => FD[JD] >= DD.target));
+       let UD = 1 === JD.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return sD && (UD = "gameEvents:prizeEarned"), (0, GD.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, GD.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: kD(UD)
+         }), (0, GD.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JD.prizeGoals.map(((DD, JD) => {
+             const sD = null === FD ? null : Math.min(FD[JD], DD.target);
+             return (0, GD.jsxs)(dD.Fragment, {
+               children: [JD > 0 && (0, GD.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: kD("gameEvents:goalsOr")
+               }), (0, GD.jsxs)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L163` → after: `L473-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L473-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L473-L494) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L163)

```diff
-       return "mine" === pp.section ? "shaderPackListing:noOwnPacks" : (0, Ap.r)(pp) ? "general:noResults" : "favourites" === pp.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       let {
+         preview: JD,
+         isBroken: FD
+       } = DD;
+       const kD = null === JD ? null : (0, xD.f)(JD, "small"),
+         sD = (0, UD.e)(null !== kD && void 0 !== kD ? kD : xD.p);
+       return null === JD ? (0, TD.jsx)("div", {
+         className: hD()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: FD
+         }),
+         children: (0, TD.jsx)(RD.e, {
+           name: FD ? "triangle-exclamation" : "star"
+         })
+       }) : (0, TD.jsx)("div", {
+         className: hD()("FeaturedGamesPopupSlotThumbnail", uD.i),
+         style: (0, uD.h)(sD),
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L165-L169` → after: `L496-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L496-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L496-L521) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L165-L169)

```diff
-     var Xp = gp(9258);
-     const mp = 24,
-       Wp = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
+ 
+     function rJ(DD) {
+       let {
+         schematicId: JD,
+         gameName: FD
+       } = DD;
+       const {
+         userContext: kD
+       } = (0, nD.b)(), UD = (0, eJ.b)(), [xD, dD] = (0, GD.useState)(null), [uD, pD] = (0, GD.useState)(null), [zD, jD] = (0, GD.useState)(!1), tD = (0, GD.useCallback)((() => {
+         pD(null), oD.b.getFeaturedGames(kD).then((DD => {
+           UD.current && dD(DD.slots)
+         })).catch((DD => {
+           console.error("Failed to get featured games", DD), UD.current && pD("Failed to load featured games")
+         }))
+       }), [kD, UD]);
+       (0, GD.useEffect)((() => {
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L173` → after: `L650-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L650-L663) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L173)

```diff
-       var pp, op, gp, zp;
+       const {
+         gameNameWithVariation: DD
+       } = (0, lD.u)();
+       if ((0, GD.useEffect)(ZJ.l, []), DD && (0, DJ.v)(DD)) return (0, TD.jsx)(YJ, {
+         urlId: DD
+       }, DD);
+       const JD = DD && (0, JJ.n)(DD) ? DD : "firstParty";
+       return (0, TD.jsx)(NJ, {}, JD)
+     }
+ 
+     function YJ(DD) {
+       let {
+         urlId: JD
+       } = DD;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L176` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L666) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L176)

```diff
-       } = (0, Sp.D)(), Fp = (0, Ip.useNavigatePreserveSearch)(), yp = (0, Tp.r)(), {
+       } = (0, pD.I)(), {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L179-L181` → after: `L669-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L669-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L669-L677) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L179-L181)

```diff
-       } = (0, Up.d)(), [np, cp] = (0, kp.j)(), [Gp, wp] = (0, kp.g)(), Pp = (0, Zp.useRef)(!1), [Hp, Yp] = (0, lp.i)(), xp = (0, Ap.C)(Hp), [Qp, Ep] = (0, Zp.useState)(null !== (pp = xp.searchQuery) && void 0 !== pp ? pp : ""), hp = (0, Zp.useRef)(null), {
-         searchQuery: tp
-       } = xp;
+       } = (0, nD.b)(), UD = (0, GD.useMemo)((() => (0, PD.i)(JD)), [JD]);
+       (0, GD.useMemo)((() => {
+         if (null === UD) return;
+         const DD = gD.userContextManager.peekCurrentUserContext();
+         (null !== DD ? oD.b.getGame(DD, UD.schematicId) : gD.userContextManager.getCurrentUserContext().then((DD => oD.b.getGame(DD, UD.schematicId)))).catch((DD => {
+           null === (0, oD.h)(DD) && console.error(`Failed to get the custom game ${UD.schematicId}`, DD), (0, PD.f)(JD)
+         }))
+       }), [UD, JD]);
+       const [xD, dD] = (0, GD.useState)(null), uD = (0, vD.d)();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L183-L185` → after: `L679-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L679-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L679-L698) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L183-L185)

```diff
-         Ep(null !== tp && void 0 !== tp ? tp : ""), hp.current && (hp.current.value = null !== tp && void 0 !== tp ? tp : "")
-       }), [tp]);
-       const [ep, fp] = (0, Zp.useState)(null), [Kp, Np] = (0, Zp.useState)(!1), [po, oo] = (0, Zp.useState)(!1), [go, Zo] = (0, Zp.useState)(0), To = (0, Zp.useRef)(0), zo = JSON.stringify(xp), Oo = (0, Ap.k)();
+         if (null !== UD || sD) return;
+         let DD = !0;
+         return oD.b.getGameByUrlId(kD, JD).then((kD => {
+           DD && (kD.takenDown ? MJ(FD, kD) : dD({
+             urlId: JD,
+             game: kD
+           }))
+         })).catch((kD => {
+           const sD = null !== (0, oD.h)(kD);
+           sD || console.error(`Failed to find the custom game with urlId ${JD}`, kD), DD && (sD ? MJ(FD, null) : (0, OD.navigateToHomePage)())
+         })), () => {
+           DD = !1
+         }
+       }), [JD, UD, sD, kD, FD]);
+       const zD = null !== UD && void 0 !== UD ? UD : (null === xD || void 0 === xD ? void 0 : xD.urlId) === JD ? xD.game : null;
+       return null === zD ? (0, TD.jsx)(aD.c, {}) : uD ? (0, TD.jsx)(NJ, {
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L187-L191` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L700-L702) · [Before (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L187-L191)

```diff
-       function Do() {
-         null !== Oo ? (Fp(Oo), rp.b.openPage(Dp.t.SETTINGS, {
-           openSettingsCategory: "jb"
-         })) : Fp("/")
-       }
+     function MJ(DD, JD) {
+       (0, OD.navigateToHomePage)(), (0, iJ.e)(DD, JD)
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L193-L195` → after: `L704-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L704-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L704-L728) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L193-L195)

```diff
-       function ao(pp) {
-         Yp((op => {
-           (0, Ap.cb)(op, {
+     function NJ(DD) {
+       var JD, FD, xD, dD, zD, yD, LD, bD;
+       let {
+         gameNameWithVariation: KD,
+         knownCustomGame: ED = null
+       } = DD;
+       const {
+         t: YD
+       } = (0, pD.I)();
+       (0, uJ.k)();
+       const MD = (0, uJ.q)(),
+         {
+           userContext: aD,
+           isUserContextUpdating: gD
+         } = (0, nD.b)(),
+         vD = (0, CJ.g)(),
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L197-L209` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L730) · [Before (L197-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L197-L209)

```diff
-             pageNumber: 1,
-             ...pp
-           })
-         }))
-       }
- 
-       function Bo() {
-         const pp = Qp.trim() || null;
-         ao({
-           searchQuery: pp,
-           ...null !== pp && !Pp.current && (0, Ap.l)(xp) && {
-             withFeatures: [],
-             withoutFeatures: []
+             gameNameWithVariation: DD
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L212-L219` → after: `L738-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L738-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L738-L771) · [Before (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L212-L219)

```diff
-       }(0, ip.e)(Do), (0, kp.d)(), (0, Zp.useEffect)((() => {
-         if (Lp) return;
-         const pp = ++To.current,
-           op = JSON.parse(zo);
-         Np(!0), oo(!1), async function(pp) {
-           if ("mine" === pp.section) return {
-             kind: "owned",
-             packs: await dp.d.getOwnedShaderPacks(sp)
+       }), [eJ.gameNameWithVariation, zJ.gameNameWithVariation, PD]);
+       const yJ = (0, bJ.k)({
+         kind: "play",
+         gameNameWithVariation: eJ.gameNameWithVariation,
+         lobbyName: null
+       });
+       var hJ;
+       hJ = zJ.gameNameWithVariation, (0, GD.useEffect)((() => (TJ.c.setViewingGame(hJ), () => {
+         TJ.c.setViewingGame(null)
+       })), [hJ]);
+       const [SJ, fJ] = (0, GD.useState)(""), nJ = GD.useRef(null), [ZJ, iJ] = (0, GD.useState)(), EJ = (0, JJ.n)(eJ.gameNameWithVariation), YJ = (0, GD.useMemo)((() => EJ ? null : (0, mJ.j)(eJ.gameNameWithVariation, MD, YD)), [EJ, eJ.gameNameWithVariation, MD, YD]), [NJ, RJ] = (0 … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: QJ,
+         recentlyPlayedCustomLobbies: XJ
+ ... (18 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L221-L235` → after: `L773-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L773-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L773-L800) · [Before (L221-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L221-L235)

```diff
-           const op = "favourites" === pp.section,
-             gp = op && (0, Ap.l)(pp),
-             Zp = await dp.d.getShaderPacks(sp, {
-               sort: op ? Ap.f : pp.sort,
-               features: gp ? [] : pp.withFeatures,
-               withoutFeatures: gp ? [] : pp.withoutFeatures,
-               searchQuery: pp.searchQuery,
-               pageNumber: pp.pageNumber,
-               pageSize: mp,
-               onlyFavourites: op,
-               banned: (0, Ap.p)(sp) ? (0, Ap.e)(pp.banned) : void 0
-             });
-           return {
-             kind: "listing",
-             page: Zp
+         return document.addEventListener("pointerdown", DD, !0), document.addEventListener("keydown", JD, !0), () => {
+           document.removeEventListener("pointerdown", DD, !0), document.removeEventListener("keydown", JD, !0)
+         }
+       }), []), (0, qD.c)("Enter", (DD => {
+         const JD = DD.target instanceof Element ? DD.target : null;
+         if (DD.defaultPrevented || null !== JD && void 0 !== JD && JD.closest("input, textarea, select")) return;
+         const FD = null === JD || void 0 === JD ? void 0 : JD.closest("a, button");
+         FD && FD !== dF.current || (DD.preventDefault(), BF())
+       })), (0, ID.c)(OD.navigateToHomePage);
+       const uF = QJ.length > 0 || XJ.length > 0,
+         pF = QJ[0],
+         zF = yJ.asksLeader || !PJ.useRejoinLastLobbyButton || 0 === QJ.length,
+         jF = EJ && null === PJ.ownerSocialPreviewWithoutLocation,
+         tF = aD.getPlayerName() === (null === ZJ || void 0 === ZJ || null === (JD = ZJ.owner) || void 0 === JD ? void 0 : JD.name),
+         eF = null !== (FD = null === (xD = PJ.badges.find((DD => "event" === DD.type))) || void 0 === xD ? void 0 : xD.event) && void 0 !== FD ? FD : null,
+         yF = zF ? eD.q : eD.h,
+ ... (12 more added lines; see GitHub link above)
```
