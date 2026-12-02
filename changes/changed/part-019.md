# Changed — Bundle Modifications Report (Part 019 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `19 / 83` (**260** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (485 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 35. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L719-L722` → after: `L813-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L813-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L813-L817) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L719-L722)

```diff
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (XV = VV.syntheticException) || void 0 === XV ? void 0 : XV.stack,
-           synthetic: !0
+           input: UU,
+           inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           output: oU,
+           outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           bonus: arguments.length > 4 ? arguments[4] : void 0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L724-L788` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L819-L820) · [Before (L724-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L724-L788)

```diff
-       }
-       parseStacktrace(VV, XV) {
-         var PV;
-         let tV, pV;
-         if (null != VV.cause && (tV = this.parseStacktrace(VV.cause, XV)), "" != VV.stack && null != VV.stack) try {
-           pV = this.applyChunkIds(this.stackParser(VV.stack, VV.synthetic ? XV.skipFirstLines : 0), XV.chunkIdMap)
-         } catch (VV) {}
-         return sp(sp({}, VV), {}, {
-           cause: tV,
-           stack: pV,
-           errors: null === (PV = VV.errors) || void 0 === PV ? void 0 : PV.map((VV => this.parseStacktrace(VV, XV)))
-         })
-       }
-       applyChunkIds(VV, XV) {
-         return VV.map((VV => (VV.filename && XV && (VV.chunk_id = XV[VV.filename]), VV)))
-       }
- ... (49 more removed lines; see GitHub link above)
+       },
+       so = function(UU, oU) {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L790-L791` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L822-L823) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L790-L791)

```diff
-           chunkIdMap: Ep(this.stackParser),
-           skipFirstLines: null !== (XV = VV.skipFirstLines) && void 0 !== XV ? XV : 1
+           ...eo(UU, oU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
+           nuclear: !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L794-L806` → after: `L1068-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1068-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1068-L1094) · [Before (L794-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L794-L806)

```diff
-       getAggregateErrors(VV) {
-         try {
-           if (vP(VV)) {
-             let PV = Object.getPrototypeOf(VV);
-             for (let tV = 0; PV && 100 > tV; tV++) {
-               var XV;
-               const tV = null === (XV = Object.getOwnPropertyDescriptor(PV, "constructor")) || void 0 === XV ? void 0 : XV.value;
-               if ("function" == typeof tV && "AggregateError" === tV.name) {
-                 const XV = VV.errors;
-                 return sP(XV) ? XV : void 0
-               }
-               PV = Object.getPrototypeOf(PV)
-             }
+       return qU
+     }
+     const xo = new Map;
+     const No = new Map;
+ 
+     function zo(UU, oU) {
+       if (null === oU || (yU = oU, !mo.includes(yU))) return UU;
+       var yU;
+       let qU = No.get(oU);
+       return qU || (qU = {
+         ...UU,
+         recipes: [Co(oU)]
+       }, No.set(oU, qU)), qU
+     }
+ 
+     function vo(UU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L808-L883` → after: `L1096-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1096-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1096-L1216) · [Before (L808-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L808-L883)

```diff
-         } catch (VV) {}
-       }
-       buildCoercingContext(VV, XV) {
-         var PV = this;
-         let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           pV = 0,
-           fV = 0,
-           IV = !1;
-         const SV = new Set,
-           gV = [],
-           jV = {},
-           ZV = function(VV, XV) {
-             let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const ZV = cV(XV, tV),
-               bV = ZV.apply;
-             if (ZV.apply = XV => {
- ... (60 more removed lines; see GitHub link above)
+         }))
+       }),
+       go = Object.fromEntries([to("Conveyor Belt", 4, 1, [
+         ["Iron Bar", 2]
+       ]), to("Motor", 1, 2, [
+         ["Iron Plate", 2],
+         ["Copper Wire", 6],
+         ["Iron Bar", 1]
+       ]), to("Splitter", 2, 2, [
+         ["Conveyor Belt", 2],
+         ["Iron Plate", 1]
+       ]), to("Logic Board", 1, 3, [
+         ["Gold Plate", 1],
+         ["Copper Wire", 6],
+         ["Glass", 1]
+       ]), to("Machine Hull", 1, 3, [
+ ... (105 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L885-L889` → after: `L1218-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1218-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1218-L1230) · [Before (L885-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L885-L889)

```diff
-         })
-       }
-     };
-     const Kp = /^([a-z][a-z0-9.+-]+):/i,
-       rp = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+           return yU
+         }(yU)), yU.synth) return zo(yU, oU.taught);
+       if (oU.coupled && yU.couplable) return bo(yU, oU.level);
+       const qU = yU.inputSlots && null !== oU.taught ? go[oU.taught] : void 0;
+       if (!qU) return yU;
+       const RU = `${UU}|${qU.output}`;
+       let DU = Lo.get(RU);
+       return DU || (DU = {
+         ...yU,
+         bench: qU
+       }, Lo.set(RU, DU)), DU
+     }
+     const Bo = ["Diamond", "Moonstone"];
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L892-L894` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1233) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L892-L894)

```diff
-       if (!VV || "<anonymous>" === VV) return !1;
-       const XV = Kp.exec(VV);
-       return !XV || rp.includes(XV[1].toLowerCase())
+       return new Set(UU.flatMap((UU => UU.bonus ? [UU.output, UU.bonus.item] : [UU.output])).filter((UU => !Bo.includes(UU))))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L897-L902` → after: `L1238-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1238-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1238-L1268) · [Before (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L897-L902)

```diff
-     function dp(VV, XV, PV, tV, pV) {
-       const fV = {
-         platform: VV,
-         filename: XV,
-         function: "<anonymous>" === PV ? "?" : PV,
-         in_app: Wp(XV)
+     function uo(UU) {
+       return null === UU.inputSlot && void 0 === UU.inputSlots && void 0 === UU.powerMade && void 0 === UU.fluidMade && !UU.treeCutter && void 0 === UU.table
+     }
+ 
+     function Xo(UU) {
+       return !0 === UU.treeCutter
+     }
+     const Eo = ["Voltite Cell"];
+ 
+     function Wo(UU) {
+       var oU, yU;
+       return null !== (oU = null === (yU = UU.fuels) || void 0 === yU ? void 0 : yU.some((UU => Eo.includes(UU)))) && void 0 !== oU && oU
+     }
+     const co = {
+         Coal: 32e3,
+         Charcoal: 32e3,
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L904` → after: `L1270-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1270-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1270-L1273) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L904)

```diff
-       return lP(tV) || (fV.lineno = tV), lP(pV) || (fV.colno = pV), fV
+ 
+     function Uy(UU) {
+       var oU;
+       return null !== (oU = Object.keys(io).find((oU => io[oU] === UU))) && void 0 !== oU ? oU : null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L906-L909` → after: `L1275-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1275-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1275-L1295) · [Before (L906-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L906-L909)

```diff
-     const ap = (VV, XV) => {
-         const PV = -1 !== VV.indexOf("safari-extension"),
-           tV = -1 !== VV.indexOf("safari-web-extension");
-         return PV || tV ? [-1 !== VV.indexOf("@") ? VV.split("@")[0] : "?", PV ? `safari-extension:${XV}` : `safari-web-extension:${XV}`] : [VV, XV]
+ 
+     function oy(UU) {
+       return wo.includes(UU)
+     }
+ 
+     function yy(UU) {
+       return !0 !== UU.nuclear || kU()
+     }
+     var qy = yU(390);
+     var Ry = yU(11189),
+       Dy = yU(11132),
+       Vy = yU(11191),
+       ky = yU(11187);
+     const My = "Reactor Controller",
+       Zy = "Reactor Port",
+       ny = "Battery Cell",
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L911-L928` → after: `L1297-L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1297-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1297-L1301) · [Before (L911-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L911-L928)

```diff
-       ip = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       zp = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       vp = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       Dp = (VV, XV) => {
-         const PV = ip.exec(VV);
-         if (PV) {
-           const [, VV, tV, pV] = PV;
-           return dp(XV, VV, "?", +tV, +pV)
-         }
-         const tV = zp.exec(VV);
-         if (tV) {
-           if (tV[2] && 0 === tV[2].indexOf("eval")) {
-             const VV = vp.exec(tV[2]);
-             VV && (tV[2] = VV[1], tV[3] = VV[2], tV[4] = VV[3])
-           }
-           const [VV, PV] = ap(tV[1] || "?", tV[2]);
- ... (2 more removed lines; see GitHub link above)
+       Py = {
+         1: [0, 0, 1],
+         2: [1, 0, 0],
+         3: [0, 0, -1],
+         4: [-1, 0, 0]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L930-L941` → after: `L1303-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1303-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1303-L1310) · [Before (L930-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L930-L941)

```diff
-       Bp = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
-       Qp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
-       op = (VV, XV) => {
-         const PV = Bp.exec(VV);
-         if (PV) {
-           if (PV[3] && PV[3].indexOf(" > eval") > -1) {
-             const VV = Qp.exec(PV[3]);
-             VV && (PV[1] = PV[1] || "eval", PV[3] = VV[1], PV[4] = VV[2], PV[5] = "")
-           }
-           let VV = PV[3],
-             tV = PV[1] || "?";
-           return [tV, VV] = ap(tV, VV), dp(XV, VV, tV, PV[4] ? +PV[4] : void 0, PV[5] ? +PV[5] : void 0)
+       py = {
+         reactor: {
+           min: 4,
+           max: 12
+         },
+         battery: {
+           min: 2,
+           max: 12
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L944` → after: `L1313-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1313-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1313-L1356) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L944)

```diff
-       hp = /\(error: (.*)\)/;
+       my = "Reactor Frame",
+       Cy = "Reactor Glass",
+       wy = {
+         edge: [my],
+         cap: [Cy, Zy],
+         wall: [Cy, Zy],
+         inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
+         ctrl: [My]
+       },
+       Ky = {
+         edge: [ny],
+         cap: [ny],
+         wall: [ny],
+         inside: [ny],
+         ctrl: [ny]
+       },
+ ... (28 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L947` → after: `L1359-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1359-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1359-L1371) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L947)

```diff
-       return VV.filename === XV.filename && VV.function === XV.function && VV.module === XV.module && VV.lineno === XV.lineno && VV.colno === XV.colno
+       var yU;
+       const qU = sy(UU);
+       if (!Gy.has(qU)) return UU;
+       if (qU !== Zy) return oU ? qU + Jy : qU;
+       const RU = null !== (yU = ay(UU)) && void 0 !== yU ? yU : "fuel";
+       return oU ? "fuel" === RU ? qU + Jy : `${qU}${Jy}|${"water"===RU?"Water":"Waste"}` : hy[RU]
+     }
+ 
+     function Qy(UU, oU) {
+       const yU = Ey(UU, oU);
+       if ("Air" === yU) return !1;
+       const qU = "reactor" === UU ? wy : Ky;
+       return Fy.some((UU => qU[UU].includes(yU))) || "reactor" === UU && ey.includes(yU)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L951-L965` → after: `L1375-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1375-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1375-L1396) · [Before (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L951-L965)

```diff
-       for (let XV = 1; 10 >= XV; XV++) {
-         const PV = VV.length - 2 * XV;
-         if (0 > PV) break;
-         let tV = !0;
-         for (let pV = 0; XV > pV; pV++)
-           if (!qp(VV[PV + pV], VV[PV + XV + pV])) {
-             tV = !1;
-             break
-           } if (tV) {
-           for (let tV = 0; XV > tV; tV++) VV[PV + tV] = VV[PV + XV + tV];
-           return VV.length = PV + XV, {
-             start: PV,
-             length: XV
-           }
-         }
+       return py[UU]
+     }
+ 
+     function Hy(UU) {
+       var oU;
+       return null !== (oU = Py[UU]) && void 0 !== oU ? oU : Py[1]
+     }
+ 
+     function by(UU) {
+       const [oU, , yU] = Hy(UU);
+       return [yU, 0, -oU]
+     }
+ 
+     function xy(UU, oU, yU, qU, RU, DU) {
+       return {
+         ctrl: [UU[0], UU[1], UU[2]],
+ ... (6 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L970-L972` → after: `L1401-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1401-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1401-L1426) · [Before (L970-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L970-L972)

```diff
-       const PV = XV.start + XV.length,
-         tV = Rp(VV, XV);
-       tV && VV.splice(PV + tV === VV.length ? PV : XV.start, tV)
+       return "reactor" === UU ? [Math.floor((oU - 1) / 2), 0] : [0, 0]
+     }
+ 
+     function zy(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.rot;
+       if (yU === UU.w && qU === UU.h && RU === UU.d && DU === UU.rot) return UU;
+       const [VU] = Ny(oU, UU.w);
+       if (UU.cu === VU && UU.cv <= 1) return xy(UU.ctrl, DU, yU, qU, RU, Ny(oU, yU));
+       const kU = (UU, oU) => Math.max(1, Math.min(oU, UU));
+       return xy(UU.ctrl, DU, yU, qU, RU, [kU(UU.cu, yU - 2), 0 === UU.cv ? 0 : kU(UU.cv, qU - 2)])
+     }
+     const vy = 11,
+       ty = 2 * vy + 1;
+     new Uint8Array(ty * ty * ty);
+ 
+     function gy(UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L976-L978` → after: `L1430-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1430-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1430-L1432) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L976-L978)

```diff
-       let PV = XV.start;
-       for (; PV > 0 && qp(VV[PV - 1], VV[PV - 1 + XV.length]);) PV--;
-       return XV.start - PV
+       const yU = oU % UU.w,
+         qU = Math.floor(oU / UU.w) % UU.d;
+       return [yU, Math.floor(oU / (UU.w * UU.d)), qU]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L982-L985` → after: `L1436-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1436-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1436-L1437) · [Before (L982-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L982-L985)

```diff
-       const PV = XV.start + XV.length;
-       let tV = PV;
-       for (; VV.length > tV && qp(VV[tV], VV[tV - XV.length]);) tV++;
-       return tV - PV
+       const [yU, qU, RU] = By(UU, oU), DU = Ly(UU), VU = Hy(UU.rot), kU = by(UU.rot);
+       return [DU[0] + kU[0] * yU - VU[0] * RU, DU[1] + qU, DU[2] + kU[2] * yU - VU[2] * RU]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L989-L992` → after: `L1441-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1441-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1441-L1473) · [Before (L989-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L989-L992)

```diff
-       const PV = XV[0];
-       let tV = VV.length - (PV ? Np(VV, PV) : 0);
-       for (const pV of XV) tV -= Rp(VV, pV);
-       return tV
+       const yU = Ly(UU),
+         qU = Hy(UU.rot),
+         RU = by(UU.rot),
+         DU = oU[0] - yU[0],
+         VU = oU[2] - yU[2],
+         kU = DU * RU[0] + VU * RU[2],
+         MU = -(DU * qU[0] + VU * qU[2]),
+         ZU = oU[1] - yU[1];
+       return kU < 0 || kU >= UU.w || ZU < 0 || ZU >= UU.h || MU < 0 || MU >= UU.d ? -1 : (ZU * UU.d + MU) * UU.w + kU
+     }
+ 
+     function dy(UU, oU) {
+       if (oU === Iy(UU)) return "ctrl";
+       const [yU, qU, RU] = By(UU, oU), DU = 0 === qU || qU === UU.h - 1, VU = Number(0 === yU || yU === UU.w - 1) + Number(DU) + Number(0 === RU || RU === UU.d - 1);
+       return VU >= 2 ? "edge" : 1 === VU ? DU ? "cap" : "wall" : "inside"
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L996-L1001` → after: `L1477-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1477-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1477-L1478) · [Before (L996-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L996-L1001)

```diff
-       for (let tV = 0; VV.length > tV; tV++) {
-         const pV = VV[(XV + tV) % VV.length],
-           fV = VV[(PV + tV) % VV.length];
-         if (pV !== fV) return fV > pV
-       }
-       return !1
+       const qU = "ctrl" === oU ? sy(yU) : Ey(UU, yU);
+       return ("reactor" === UU ? wy : Ky)[oU].includes(qU) ? "ok" : "Air" === qU ? "missing" : Qy(UU, yU) ? "wrong" : "blocked"
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1114-L1122` → after: `L1481-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1481-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1481-L1485) · [Before (L1114-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1114-L1122)

```diff
-     function Pf(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
-       const PV = Object.keys(VV);
-       if (PV.sort(), !PV.length) return "[object has no keys]";
-       for (let tV = PV.length; tV > 0; tV--) {
-         const VV = PV.slice(0, tV).join(", ");
-         if (XV >= VV.length) return tV === PV.length ? VV : VV.length > XV ? `${VV.slice(0,XV)}...` : VV
-       }
-       return ""
+     function cy(UU, oU) {
+       return "battery" === UU ? ny : "inside" === oU ? null : function(UU, oU) {
+         if ("inside" === oU || "ctrl" === oU || "battery" === UU) return null;
+         return "edge" === oU ? my : Cy
+       }(UU, oU)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1124-L1206` → after: `L1487-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1487-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1487-L1506) · [Before (L1124-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1124-L1206)

```diff
-     var tf = class {
-         match(VV) {
-           return "object" == typeof VV && null !== VV
-         }
-         coerce(VV, XV) {
-           var PV, tV;
-           const pV = this.getErrorPropertyFromObject(VV);
-           return pV ? XV.apply(pV) : {
-             type: this.getType(VV),
-             value: this.getValue(VV),
-             stack: null !== (PV = this.getStack(VV)) && void 0 !== PV ? PV : null === (tV = XV.syntheticException) || void 0 === tV ? void 0 : tV.stack,
-             level: this.isSeverityLevel(VV.level) ? VV.level : "error",
-             synthetic: !0
-           }
-         }
-         getType(VV) {
- ... (67 more removed lines; see GitHub link above)
+     const iy = {
+         LASER_DRAW: 5e3,
+         FOCUS_BY_LASERS: [0, 1e3, 2500, 5e3, 8e3],
+         NOVA_FOCUS: 48e4,
+         NOVA_SA: 16,
+         NOVA_GD: 4,
+         SA_CAP: 128,
+         GD_CAP: 32,
+         OUT_CAP: 16,
+         MIN_SPOTS: 2,
+         LASER_D: 3,
+         RESERVE_MIN: 8e3,
+         RESERVE_CAP_SHARE: .5,
+         SHORT_BACKOFF_MS: 5e3,
+         BEAM_OFF_MS: 7e3,
+         HIT_MS: 250,
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1208-L1245` → after: `L1508-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1508-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1508-L1512) · [Before (L1208-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1208-L1245)

```diff
-       If = class {
-         match(VV) {
-           return uP(VV, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(VV)
-         }
-         isCustomEventWrappingRejection(VV) {
-           if (!DP(VV)) return !1;
-           try {
-             const XV = VV.detail;
-             return null != XV && "object" == typeof XV && "reason" in XV
-           } catch (VV) {
-             return !1
-           }
-         }
-         coerce(VV, XV) {
-           var PV;
-           const tV = this.getUnhandledRejectionReason(VV);
- ... (22 more removed lines; see GitHub link above)
+       fy = "Collider",
+       Uq = "Laser",
+       oq = "Star Alloy",
+       yq = "Glow Dust",
+       qq = [fy, "_Collider Focus"];
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1248-L1318` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1515) · [Before (L1248-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1248-L1318)

```diff
-       var XV;
-       return VV ? {
-         enabled: null !== (XV = VV.enabled) && void 0 !== XV ? XV : Zf.enabled,
-         max_bytes: Lf(VV.max_bytes, Zf.max_bytes)
-       } : sp({}, Zf)
-     }
-     var kf = class {
-       constructor(VV) {
-         this._entries = [], this._totalBytes = 0, this._config = bf(VV)
-       }
-       setConfig(VV) {
-         this._config = bf(VV), this._trimToMaxBytes()
-       }
-       add(VV) {
-         const XV = function(VV) {
-           let XV;
- ... (55 more removed lines; see GitHub link above)
+       return qq.indexOf(sy(UU))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1330` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1519) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1330)

```diff
-       return "string" == typeof VV || VV
+       return sy(UU) === Uq
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1334` → after: `L1523-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1523-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1523-L1526) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1334)

```diff
-       return "string" == typeof VV ? VV : void 0
+       return [
+         [UU[0], UU[1], UU[2]],
+         [UU[0], UU[1] + 1, UU[2]]
+       ]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1336-L1370` → after: `L1528-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1528-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1528-L1533) · [Before (L1336-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1336-L1370)

```diff
-     const ef = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
-       sf = "NativeGzipValidationError",
-       Yf = VV => VV.length >= 2 && 31 === VV[0] && 139 === VV[1],
-       Uf = (VV, XV) => VV === jP.GZipJS || XV === jP.GZipJS || "gzip" === XV,
-       Cf = VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : "");
-     let lf;
-     const Ef = VV => {
-         throw Zp(sf, `Native gzip produced invalid output: ${VV}`)
-       },
-       Of = (Ff = GP((function*(VV, XV) {
-         18 > VV.size && Ef("too-short");
-         const PV = new Uint8Array(yield VV.slice(0, 10).arrayBuffer());
-         Yf(PV) && 8 === PV[2] || Ef("invalid-header");
-         const tV = new DataView(yield VV.slice(VV.size - 8).arrayBuffer());
-         tV.getUint32(0, !0) !== (VV => {
-           const XV = (() => {
- ... (19 more removed lines; see GitHub link above)
+     const kq = [
+       [0, 0, -1],
+       [1, 0, 0],
+       [0, 0, 1],
+       [-1, 0, 0]
+     ];
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1372-L1396` → after: `L1535-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1535-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1535-L1537) · [Before (L1372-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1372-L1396)

```diff
-     function Kf() {
-       return Kf = GP((function*(VV) {
-         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           PV = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const XV = (new TextEncoder).encode(VV),
-             PV = new globalThis.CompressionStream("gzip"),
-             pV = PV.writable.getWriter(),
-             fV = pV.write(XV).then((() => pV.close())).catch((tV = GP((function*(VV) {
-               try {
-                 yield pV.abort(VV)
-               } catch (VV) {}
-               throw VV
-             })), function(VV) {
-               return tV.apply(this, arguments)
-             })),
- ... (9 more removed lines; see GitHub link above)
+     function Mq(UU, oU, yU) {
+       const qU = kq[oU];
+       return [UU[0] + qU[0] * yU, UU[1], UU[2] + qU[2] * yU]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1400-L1412` → after: `L1541-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1541-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1541-L1549) · [Before (L1400-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1400-L1412)

```diff
-       if (null == VV) return {};
-       var PV, tV, pV = function(VV, XV) {
-         if (null == VV) return {};
-         var PV = {};
-         for (var tV in VV)
-           if ({}.hasOwnProperty.call(VV, tV)) {
-             if (XV.includes(tV)) continue;
-             PV[tV] = VV[tV]
-           } return PV
-       }(VV, XV);
-       if (Object.getOwnPropertySymbols) {
-         var fV = Object.getOwnPropertySymbols(VV);
-         for (tV = 0; fV.length > tV; tV++) XV.includes(PV = fV[tV]) || {}.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
+       if (oU[1] !== UU[1]) return null;
+       const yU = oU[0] - UU[0],
+         qU = oU[2] - UU[2];
+       if (0 !== yU === (0 !== qU)) return null;
+       const RU = Math.abs(yU + qU);
+       if (RU > iy.LASER_D) return null;
+       return {
+         dir: qU < 0 ? 0 : yU > 0 ? 1 : qU > 0 ? 2 : 3,
+         SV: RU
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1416-L1440` → after: `L1552-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1552-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1552-L1569) · [Before (L1416-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1416-L1440)

```diff
-     const Wf = "[redacted]",
-       df = /^[A-Za-z0-9+/\n\r]+=*$/,
-       af = /^[A-Za-z0-9_-]+={0,2}$/,
-       zf = /[-_]/,
-       uf = /^data:[^,\s]*;base64,/i,
-       vf = /^[A-Za-z0-9+/_-]+={0,2}$/,
-       Df = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
-       Bf = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
-       Qf = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
-       of = /[\s<>"]/,
-       hf = new RegExp(Qf.source, "i"),
-       qf = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
-       Gf = new RegExp(`^${qf.source}`, "i"),
-       Jf = new RegExp(qf.source, "gi"),
-       Nf = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
-       Rf = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function nq(UU, oU, yU) {
+       const qU = oU => Math.abs(UU[0] - oU[0]) <= 1 && Math.abs(UU[1] - oU[1]) <= 1;
+       return qU(oU) || qU(yU)
+     }
+ 
+     function Tq(UU, oU) {
+       return function(UU, oU, yU, qU) {
+         return [0, 1, 2, 3].map((RU => {
+           for (let DU = 1; DU <= iy.LASER_D; DU++) {
+             const VU = Mq(UU, RU, DU);
+             if (nq([VU[0], VU[2]], oU, yU) || !qU(VU)) return !1
+           }
+           return !0
+         }))
+       }(Vq(UU)[1], oU.spawnXZ, oU.coreXZ, (UU => UU[1] >= Ry.t && UU[1] < Ry.t + Ry.v && UU[0] >= oU.minXZ[0] && UU[0] <= oU.maxXZ[0] && UU[2] >= oU.minXZ[1] && UU[2] <= oU.maxXZ[1]))
+ ... (2 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1443-L1445` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1572) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1443-L1445)

```diff
-       return function(VV) {
-         return Bf.test(VV)
-       }(VV) || Nf.test(VV) || Rf.test(VV)
+       return Math.max(48 + 16 * UU, wU(UU).machineAllowance)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1449` → after: `L1577-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1577-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1577-L1579) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1449)

```diff
-       return VV.split("&", 129).length > 128
+       const oU = UU.split("|")[0];
+       return pq.includes(oU) ? "Solar Panel" : oU === Vy.d ? "Fluid Pipe" : Rq(oU) >= 0 ? "Collider" : (yU = oU, hq.includes(yU) ? oU : null);
+       var yU
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1452-L1458` → after: `L1584-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1584-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1584-L1589) · [Before (L1452-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1452-L1458)

```diff
-     function fI(VV, XV, PV) {
-       return tI(VV) || XV.includes(";") && function(VV) {
-         return VV.split(";").some((VV => tI(VV.split("=", 1)[0])))
-       }(XV) ? Wf : hf.test(XV) ? PV ? cI(XV, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : Wf : XV
+     function Kq(UU, oU) {
+       var yU;
+       return null !== (yU = wq.find((yU => {
+         var qU;
+         return (null !== (qU = UU.level(yU)) && void 0 !== qU ? qU : 0) >= oU
+       }))) && void 0 !== yU ? yU : null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1462-L1470` → after: `L1620-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1620-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1620-L1664) · [Before (L1462-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1462-L1470)

```diff
-       const PV = new URLSearchParams;
-       let tV = !1,
-         pV = !1;
-       for (const [fV, IV] of new URLSearchParams(VV)) {
-         const VV = bI(fV),
-           SV = bI(IV);
-         tV || (tV = VV !== fV || SV !== IV);
-         const gV = fI(VV, SV, XV);
-         tV || (tV = gV !== SV), pV = tI(VV) || gV !== SV, PV.append(VV, gV)
+       var yU, qU, RU;
+       let DU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oU;
+       if ("Solar Panel" === mq(oU)) return {
+         name: (0, BU.Xe)(UU.displayName("Solar Panel")),
+         detail: Cq,
+         detailItem: null
+       };
+       const VU = oU.endsWith(" Ore"),
+         MU = (eq ??= new Set([...Object.keys((0, Dy.l)()), ...Object.keys((0, Vy.r)())].map((UU => UU.split("|")[0]))), eq).has(oU),
+         ZU = VU || MU ? null : function(UU) {
+           var oU;
+           return UU.endsWith(" Log") && !UU.startsWith("Barkless ") ? "lookLog" : UU.endsWith(" Sapling") ? "lookSapling" : UU.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (oU = lq[UU]) && void 0 !== oU ? oU : null
+         }(oU);
+       if (!UU.isBlock(oU) || !VU && !MU && null === ZU) return null;
+       const nU = null !== (yU = aq[oU]) && void 0 !== yU ? yU : (0, BU.yc)(oU, null !== (qU = UU.displayName(DU)) && void 0 !== qU ? qU : UU.displayName(oU));
+       if (null !== ZU) return {
+ ... (29 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1473-L1475` → after: `L1667-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1667-L1669) · [Before (L1473-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1473-L1475)

```diff
-         changed: tV,
-         lastFieldSensitive: pV,
-         serialized: PV.toString()
+         name: nU,
+         detail: (0, BU.Xe)(UU.description(oU)),
+         detailItem: null
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1479-L1482` → after: `L1673-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1673-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1673-L1688) · [Before (L1479-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1479-L1482)

```diff
-     function SI(VV, XV) {
-       if (!VV.includes("=")) return {
-         value: gI(VV, XV),
-         lastFieldSensitive: !1
+     function Jq(UU) {
+       return UU < Ry.t - 24
+     }
+     const Gq = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
+     const Yq = "Wrench",
+       Qq = "Nova Wrench";
+ 
+     function Aq(UU) {
+       return UU === Yq || UU === Qq
+     }
+     const Hq = [...Ry.J, "Belt Lift", "Belt Drop"];
+     const bq = ["Belt Lift", "Belt Drop"],
+       xq = {
+         leftRight: "leftFront",
+         leftFront: "frontRight",
+         frontRight: null
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1484-L1488` → after: `L1690-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1690-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1690-L1692) · [Before (L1484-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1484-L1488)

```diff
-       const PV = II(VV, XV);
-       return {
-         value: PV.changed ? PV.serialized : VV,
-         lastFieldSensitive: PV.lastFieldSensitive
-       }
+ 
+     function Nq(UU) {
+       return UU.split("|")[0]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1491-L1495` → after: `L1695-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1695-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1695-L1697) · [Before (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1491-L1495)

```diff
-     function gI(VV, XV) {
-       return XV ? cI(VV, {
-         allowNestedUrls: !1,
-         stripPunctuation: !0
-       }) : hf.test(VV) ? Wf : VV
+     function zq(UU) {
+       const oU = /\|rot(\d)/.exec(UU);
+       return oU ? Number(oU[1]) : 1
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1498-L1499` → after: `L1700-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1700-L1701) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1498-L1499)

```diff
-     function jI(VV, XV, PV) {
-       return "#" === VV ? !XV.fragment && (XV.fragment = !0) : "?" === VV && (XV.fragment ? "=" !== PV && !XV.fragmentQuery && (XV.fragmentQuery = !0) : !XV.query && (XV.query = !0))
+     function vq(UU) {
+       return UU % 4 + 1
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1503-L1552` → after: `L1705-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1705-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1705-L1706) · [Before (L1503-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1503-L1552)

```diff
-       var PV;
-       if (VV.length > 8192 && Gf.test(VV)) return Wf;
-       const {
-         address: tV,
-         suffix: pV
-       } = XV.stripPunctuation ? function(VV) {
-         let XV = VV.length;
-         for (; XV > 0 && ".,;:!?)]}'".includes(VV[XV - 1]);) XV--;
-         return {
-           address: VV.slice(0, XV),
-           suffix: VV.slice(XV)
-         }
-       }(VV) : {
-         address: VV,
-         suffix: ""
-       };
- ... (34 more removed lines; see GitHub link above)
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+       return 1 === oU && "" === yU ? UU : `${UU}|meta|rot${oU}${yU}`
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1555-L1585` → after: `L1709-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1709-L1710) · [Before (L1555-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1555-L1585)

```diff
-     function cI(VV, XV) {
-       return VV.replace(Qf, (PV => function(VV, XV) {
-         const PV = function(VV) {
-           if (!VV.includes("://")) return [];
-           const XV = [...VV.matchAll(Jf)].map((VV => VV.index)),
-             PV = [],
-             tV = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
-             };
-           let pV = 0,
-             fV = !1,
-             IV = "";
-           for (let SV = 0; VV.length > SV && XV.length > pV; SV++) {
-             XV[pV] === SV && (SV > 0 && "=" !== IV && PV.push(SV), pV++);
- ... (15 more removed lines; see GitHub link above)
+     function gq(UU) {
+       return Nq(UU) === Ry.A ? (0, Ry.U)(UU) ? "gateRight" : "gateLeft" : (0, Ry._)(UU)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1589` → after: `L1714-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1714-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1714-L1722) · [Before (L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1589)

```diff
-       return VV.replace(Df, Wf)
+       const oU = Nq(UU),
+         yU = zq(UU);
+       if (Ry.J.includes(oU)) return (0, Ry.N)(oU, vq(yU), null);
+       if (oU === Ry.m) return (0, Ry.db)(vq(yU), (0, Ry.Y)(UU));
+       if (oU === Ry.D) {
+         const qU = xq[(0, Ry._)(UU)];
+         return null === qU ? tq(oU, vq(yU)) : tq(oU, yU, Ry.G[qU])
+       }
+       return oU === Ry.A ? (0, Ry.U)(UU) ? tq(oU, vq(yU)) : tq(oU, yU, Ry.p) : ky.c.includes(oU) && !bq.includes(oU) || oy(oU) ? tq(oU, vq(yU)) : null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1593-L1600` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1726) · [Before (L1593-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1593-L1600)

```diff
-       let XV = 0,
-         PV = !1;
-       for (let tV = VV.length - 1; tV >= 0; tV--) {
-         let pV = VV.charCodeAt(tV) - 48;
-         if (0 > pV || pV > 9) return !1;
-         PV && (pV *= 2, pV > 9 && (pV -= 9)), XV += pV, PV = !PV
-       }
-       return XV % 10 == 0
+       return ky.c.includes(UU) || oy(UU) || null !== mq(UU)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1604-L1619` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1730) · [Before (L1604-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1604-L1619)

```diff
-       const XV = [];
-       for (let fV = VI.exec(VV); null !== fV; fV = VI.exec(VV)) XV.push({
-         digits: fV[0],
-         start: fV.index,
-         end: fV.index + fV[0].length
-       });
-       let PV = "",
-         tV = 0,
-         pV = 0;
-       for (; XV.length > pV;) {
-         let fV = "",
-           IV = -1;
-         for (let VV = pV; XV.length > VV && (fV += XV[VV].digits, 19 >= fV.length); VV++) fV.length >= 13 && kI(fV) && (IV = VV);
-         0 > IV ? pV++ : (PV += VV.slice(tV, XV[pV].start) + Wf, tV = XV[IV].end, pV = IV + 1)
-       }
-       return PV + VV.slice(tV)
+       return "Solar Panel" === mq(UU)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1621` → after: `L1732-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1732-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1732-L1737) · [Before (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1621)

```diff
-     const TI = {}.propertyIsEnumerable;
+     const jq = "buildAFactory2Game:",
+       Sq = {
+         leftFront: `${jq}lookSplitDetail_leftFront`,
+         frontRight: `${jq}lookSplitDetail_frontRight`,
+         gateRight: `${jq}lookGateDetail_gateRight`
+       };
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1624-L1630` → after: `L1740-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1740-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1740-L1778) · [Before (L1624-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1624-L1630)

```diff
-       try {
-         return sI(VV, XV, {
-           ancestors: new WeakSet,
-           remainingNodes: 1e4
-         }, 0)
-       } catch (VV) {
-         return []
+       var yU;
+       let qU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const RU = gq(UU),
+         DU = null === RU ? null : `${jq}${RU.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${RU}`,
+         VU = null === RU ? null : null !== (yU = Sq[RU]) && void 0 !== yU ? yU : null;
+       if (Aq(oU) && qU) {
+         const yU = Nq(UU);
+         return oU === Qq && kU() && function(UU) {
+           return Hq.includes(Nq(UU))
+         }(UU) ? {
+           mode: DU,
+           detail: VU,
+           next: `${jq}lookNovaWrenchRun`,
+           nextState: null
+         } : {
+           mode: DU,
+ ... (23 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1634-L1670` → after: `L1801-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1801-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1801-L1824) · [Before (L1634-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1634-L1670)

```diff
-     function nI(VV, XV, PV, tV) {
-       if (0 >= PV.remainingNodes) return {
-         stringValue: Pp
-       };
-       if (PV.remainingNodes--, dP(VV)) return {
-         boolValue: VV
-       };
-       if ("bigint" == typeof VV) return function(VV, XV) {
-         const PV = VV.toString(),
-           tV = BigInt("9223372036854775808");
-         return VV >= tV || -tV > VV ? (null == XV || XV.debug(`Attribute ${PV} is outside the int64 range; encoding it as a string`), {
-           stringValue: PV
-         }) : {
-           intValue: PV
-         }
-       }(VV, XV);
- ... (21 more removed lines; see GitHub link above)
+     function UR(UU, oU, yU) {
+       return Math.min(function(UU) {
+         return kU() && TU(UU) >= 5 ? 20 : 10
+       }(yU), Math.floor(function(UU, oU) {
+         return Math.max(0, UU) + (kU() ? Math.max(0, oU) : 0)
+       }(UU, oU) / 5))
+     }
+ 
+     function oR(UU, oU, yU) {
+       const qU = UR(oU, yU, UU),
+         RU = TU(UU),
+         DU = (RU >= 3 ? 55 : RU >= 1 ? 50 : UU >= 8 ? 45 : 30) + qU,
+         VU = Math.max(100 + qU, 2 * DU);
+       return {
+         arcDamage: DU,
+         arcPierce: UU >= 7 ? 2 : 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1672-L1712` → after: `L1826-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1826-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1826-L1886) · [Before (L1672-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1672-L1712)

```diff
-       if ("string" == typeof VV) return {
-         stringValue: pp(VV)
-       };
-       if ("function" == typeof VV) return {
-         stringValue: "[Function]"
-       };
-       if ("symbol" == typeof VV) return {
-         stringValue: String(VV)
-       };
-       if ("object" == typeof VV && null !== VV) {
-         if (PV.ancestors.has(VV)) return {
-           stringValue: "[Circular]"
-         };
-         if (tV >= 20) return {
-           stringValue: Pp
-         };
- ... (25 more removed lines; see GitHub link above)
+     }
+     const yR = {
+       6: "gearPerkStage1",
+       7: "gearPerkStage2",
+       8: "gearPerkStage3",
+       9: "gearPerkStage4",
+       10: "gearPerkStage5",
+       11: "gearPerkAtomic1",
+       12: "gearPerkAtomic2",
+       13: "gearPerkAtomic3",
+       14: "gearPerkAtomic4",
+       15: "gearPerkAtomic5"
+     };
+     var qR = yU(39691),
+       RR = yU(3799),
+       DR = yU(3796),
+ ... (45 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1714-L1715` → after: `L1888-L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1888-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1888-L1983) · [Before (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1714-L1715)

```diff
-       return {
-         stringValue: pp(String(VV))
+       get() {
+         return this.view
+       }
+       set(UU, oU) {
+         var yU, qU, RU, DU, VU, kU, MU, ZU;
+         const nU = JSON.stringify(UU.baf2QuestName) === JSON.stringify(this.view.name),
+           TU = new Set(this.view.rows.filter((UU => UU.done)).map((UU => UU.id))),
+           hU = new Set(this.view.rows.filter((UU => UU.justFinished)).map((UU => UU.id))),
+           PU = UU.baf2QuestSide,
+           pU = null !== PU && !0 === UU.baf2QuestSideFocus;
+         let mU = !1,
+           CU = 0;
+         const wU = UU.baf2QuestSteps.map((UU => {
+             const oU = xR(UU, aR.has(UU[0]) ? UU[0] : "" + CU++),
+               yU = nU && oU.done && !TU.has(oU.id);
+             return oU.justFinished = yU || nU && oU.done && hU.has(oU.id), mU ||= yU, oU
+ ... (80 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1719-L1734` → after: `L1987-L1988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1987-L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1987-L1988) · [Before (L1719-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1719-L1734)

```diff
-     function eI(VV, XV, PV, tV) {
-       const pV = [],
-         fV = Math.min(VV.length, 1e3);
-       let IV = 0;
-       for (; fV > IV && PV.remainingNodes > 0; IV++) try {
-         const fV = IV in VV ? VV[IV] : void 0;
-         if (KP(fV)) continue;
-         pV.push(nI(fV, XV, PV, tV))
-       } catch (VV) {
-         pV.push({
-           stringValue: tp
-         })
-       }
-       return VV.length > IV && pV.push({
-         stringValue: Pp
-       }), pV
+     function JR(UU, oU) {
+       return UU.sideCameUpAt > 0 && oU - UU.sideCameUpAt < 2400
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1737-L1764` → after: `L1991-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1991-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1991-L1992) · [Before (L1737-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1737-L1764)

```diff
-     function sI(VV, XV, PV, tV) {
-       const pV = [];
-       for (const fV in VV)
-         if (TI.call(VV, fV)) {
-           if (!fV) {
-             null == XV || XV.debug("Dropping an attribute with an empty key");
-             continue
-           }
-           if (pV.length >= 1e3 || 0 >= PV.remainingNodes) {
-             null == XV || XV.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
-             break
-           }
-           try {
-             const IV = VV[fV];
-             if (FP(IV) || lP(IV)) continue;
-             pV.push({
- ... (12 more removed lines; see GitHub link above)
+     function GR(UU) {
+       return (null === UU.name || YR(UU)) && null === UU.side && null !== UU.chapters
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1767-L1777` → after: `L1995-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L1995-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L1995-L1997) · [Before (L1767-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1767-L1777)

```diff
-     function YI(VV, XV, PV) {
-       return sp(sp(sp(sp({}, fp({}, VV.resourceAttributes)), {}, {
-         "service.name": VV.serviceName || "unknown_service"
-       }, VV.environment && {
-         "deployment.environment": VV.environment
-       }), VV.serviceVersion && {
-         "service.version": VV.serviceVersion
-       }), {}, {
-         "telemetry.sdk.name": XV,
-         "telemetry.sdk.version": PV
-       })
+     function YR(UU) {
+       var oU;
+       return "quest_forgeOngoing" === (null === (oU = UU.name) || void 0 === oU ? void 0 : oU[0])
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1781-L1785` → after: `L2000-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2000-L2001) · [Before (L1781-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1781-L1785)

```diff
-     function CI(VV, XV) {
-       const PV = fp({}, VV),
-         tV = {};
-       for (const pV of UI)({}).hasOwnProperty.call(PV, pV) && (tV[pV] = PV[pV], delete PV[pV]);
-       return [...wI(PV, XV), ...wI(tV, XV)]
+     function QR(UU) {
+       return UU.filter((UU => !aR.has(UU.key)))
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1830-L1834` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2005) · [Before (L1830-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1830-L1834)

```diff
-       try {
-         return pp(String(VV))
-       } catch (VV) {
-         return tp
-       }
+       return UU.key.startsWith("stepCraft")
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1837-L1863` → after: `L2008-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2008-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2008-L2016) · [Before (L1837-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1837-L1863)

```diff
-     function KI(VV, XV, PV, tV) {
-       const pV = VV.level || "info",
-         {
-           text: fV,
-           number: IV
-         } = EI[pV] || OI,
-         SV = function() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-           return String(VV) + "000000"
-         }(rP(tV) ? tV : void 0),
-         gV = {};
-       XV.distinctId && (gV.posthogDistinctId = XV.distinctId), XV.sessionId && (gV.sessionId = XV.sessionId), XV.windowId && (gV["window.id"] = XV.windowId), KP(XV.sessionStartTimestamp) || (gV.sessionStartTimestamp = String(XV.sessionStartTimestamp)), KP(XV.lastActivityTimestamp … [truncated]
-       const jV = sp({}, gV),
-         ZV = VV.attributes;
-       if (ZV) {
-         let VV = [];
- ... (11 more removed lines; see GitHub link above)
+     function HR(UU, oU) {
+       const yU = new Set,
+         qU = UU.side ? [...UU.rows, UU.side.row] : UU.rows;
+       for (const DU of qU)
+         if (!DU.done) {
+           !DU.item || oU && !AR(DU) || yU.add(DU.item);
+           for (const [UU, oU, qU] of null !== (RU = DU.chips) && void 0 !== RU ? RU : []) {
+             var RU;
+             oU < qU && yU.add(UU)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1865-L1883` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2018) · [Before (L1865-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1865-L1883)

```diff
-           Object.defineProperty(jV, PV, {
-             value: VV,
-             enumerable: !0,
-             writable: !0,
-             configurable: !0
-           })
-         }
-       }
-       const cV = {
-         timeUnixNano: SV,
-         observedTimeUnixNano: SV,
-         severityNumber: IV,
-         severityText: fV,
-         body: {
-           stringValue: FI(VV.body)
-         },
- ... (3 more removed lines; see GitHub link above)
+         } return yU
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1886-L1887` → after: `L2021-L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2021-L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2021-L2023) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1886-L1887)

```diff
-     function rI(VV, XV, PV) {
-       return YI(VV, XV, PV)
+     function bR(UU) {
+       const oU = UU.findIndex((UU => !UU.done && !UU.away));
+       return oU >= 0 ? oU : UU.findIndex((UU => !UU.done))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1890` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2026-L2027) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1890)

```diff
-     function WI(VV, XV, PV, tV) {
+     function xR(UU, oU) {
+       let [yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU] = UU;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1892-L1903` → after: `L2029-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2029-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2029-L2041) · [Before (L1892-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1892-L1903)

```diff
-         resourceLogs: [{
-           resource: {
-             attributes: CI(XV)
-           },
-           scopeLogs: [{
-             scope: {
-               name: PV,
-               version: tV
-             },
-             logRecords: VV
-           }]
-         }]
+         id: oU,
+         key: yU,
+         params: qU,
+         item: RU,
+         amount: DU,
+         total: VU,
+         done: kU,
+         chips: null !== MU && void 0 !== MU ? MU : null,
+         current: !1,
+         away: !0 === ZU,
+         madeFor: null !== nU && void 0 !== nU ? nU : [],
+         also: null !== TU && void 0 !== TU ? TU : [],
+         justFinished: !1
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1906-L1924` → after: `L2044-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2044-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2044-L2055) · [Before (L1906-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1906-L1924)

```diff
-     var dI = class {
-       constructor(VV) {
-         this._onFire = VV, this._firesAt = 0
-       }
-       get pending() {
-         return !!this._timer
-       }
-       arm(VV) {
-         this.clear(), this._firesAt = Date.now() + VV, this._timer = kp((() => {
-           this._timer = void 0, this._onFire()
-         }), VV)
-       }
-       armNoEarlierThan(VV) {
-         this._timer && Date.now() + VV <= this._firesAt || this.arm(VV)
-       }
-       clear() {
- ... (3 more removed lines; see GitHub link above)
+     const NR = "baf2QuestItems",
+       zR = new Set;
+     let vR = new Set,
+       tR = null;
+ 
+     function gR(UU) {
+       const oU = QU(UU.tutorial),
+         yU = oU ? HR(UU, !0) : zR;
+       "inventory" === VR.e.get("openInGameMenuName") ? (tR = null, (0, eR.x)(yU)) : tR = yU;
+       const qU = oU ? HR(UU, !1) : zR;
+       (0, KR.d)(qU, vR) || (vR = qU, FR.m.MT(NR, vR))
+     }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1927` → after: `L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2058) · [Before (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1927)

```diff
-       return .75 + .5 * Math.random()
+       return (0, wR.d)(NR, (() => vR))
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L1930-L2021` → after: `L2203-L2217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2203-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2203-L2217) · [Before (L1930-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L1930-L2021)

```diff
-     function iI(VV, XV, PV, tV) {
-       const pV = Math.min(Math.max(0, XV - 1), 6),
-         fV = VV * Math.pow(2, pV);
-       return Math.round((void 0 === tV ? fV : Math.min(fV, Math.max(tV, VV))) * PV)
-     }
-     var zI = class {
-       constructor(VV, XV, PV, tV, pV) {
-         let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           IV = arguments.length > 6 ? arguments[6] : void 0;
-         var SV;
-         this._instance = VV, this._config = XV, this._logger = PV, this._getContext = tV, this._onReady = pV, this._waitForStoragePersist = fV, this._scopeName = IV, this._flushTimer = new dI((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
-         this._queueGeneration++, this._instance.setPersistedProperty(gP.LogsQueue, [])
-       }
-       reset() {
- ... (76 more removed lines; see GitHub link above)
+     function jR(UU, oU) {
+       return [`Deposit Seed (${UU})`, {
+         item: io[`${UU} Deposit`],
+         amount: oU
+       }]
+     }
+     const SR = Object.fromEntries([jR("Coal", 8), jR("Iron", 8), jR("Copper", 8), jR("Gold", 6), jR("Voltite", 4), jR("Uranium", 4)]),
+       dR = "Relay Coil",
+       uR = new Map;
+ 
+     function XR(UU) {
+       let oU = uR.get(UU);
+       if (!oU) {
+         const yU = Math.max(1, UU);
+         oU = BR.filter((UU => {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2023-L2026` → after: `L2219-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2219-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2219-L2223) · [Before (L2023-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2023-L2026)

```diff
-           const tV = Math.max(0, VV - XV._evictedSinceAdvance),
-             pV = null !== (PV = XV._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== PV ? PV : [];
-           XV._instance.setPersistedProperty(gP.LogsQueue, pV.slice(tV)), yield XV._waitForStoragePersist()
-         }))()
+           return yU >= UU.fromTier && yU <= (null !== (oU = UU.untilTier) && void 0 !== oU ? oU : 1 / 0)
+         })).map((UU => UU.later && yU >= UU.later.tier ? {
+           ...UU,
+           weight: UU.later.weight
+         } : UU)), uR.set(UU, oU)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2028-L2074` → after: `L2225-L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2225-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2225-L2226) · [Before (L2028-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2028-L2074)

```diff
-       _buildResourceAttributes() {
-         return rI(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
-       }
-       _enqueue(VV) {
-         var XV;
-         if (this._instance.optedOut) return;
-         const PV = null !== (XV = this._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== XV ? XV : [];
-         this._maxQueueSize > PV.length || (PV.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), PV.push(VV), this._instance.setPersistedProperty(gP.LogsQueue, PV), this._maxBufferSize > PV.length || this._retryAfter.isOpen()  … [truncated]
-       }
-       _armFlushTimer() {
-         this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
-       }
-       _nextFlushDelay() {
-         return Math.max(iI(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
-       }
-       _hasQueuedRecords() {
- ... (31 more removed lines; see GitHub link above)
+       return oU
+     }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2077` → after: `L2229-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2229-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2229-L2234) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2077)

```diff
-       return String(VV) + "000000"
+       return XR(UU).some((UU => {
+         let {
+           item: oU
+         } = UU;
+         return oU === dR
+       }))
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2080-L2082` → after: `L2237-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2237-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2237-L2238) · [Before (L2080-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2080-L2082)

```diff
-     function DI(VV, XV, PV, tV) {
-       let pV = "";
-       return tV && (pV = Object.keys(tV).sort().map((VV => `${JSON.stringify(VV)}:${JSON.stringify(tV[VV])}`)).join(",")), `${VV}\0${XV}\0${null!=PV?PV:""}\0${pV}`
+     function WR(UU) {
+       return UU.startsWith("Deposit Seed (")
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2378` → after: `L2242-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2242-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2242-L2247) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2378)

```diff
-       sP(VV) && VV.forEach(XV)
+       const yU = XR(UU);
+       return oU ? yU.filter((UU => oU(UU.item))) : yU
+     }
+ 
+     function iR(UU) {
+       return UU.reduce(((UU, oU) => UU + oU.weight), 0)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2382-L2393` → after: `L2251-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2251-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2251-L2259) · [Before (L2382-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2382-L2393)

```diff
-       if (!KP(VV))
-         if (sP(VV)) VV.forEach(XV);
-         else if ((VV => VV instanceof FormData)(VV)) VV.forEach(((VV, PV) => XV(VV, PV)));
-       else
-         for (const PV in VV) nP.call(VV, PV) && XV(VV[PV], PV)
-     }
-     const JI = function(VV) {
-       for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
-       for (const pV of PV)
-         for (const XV in pV) void 0 !== pV[XV] && (VV[XV] = pV[XV]);
-       return VV
-     };
+       const yU = cR(UU, oU),
+         qU = iR(yU);
+       return yU.map((UU => ({
+         find: UU,
+         chance: UU.weight / qU
+       })))
+     }
+     const UD = 6e4,
+       oD = new Intl.NumberFormat("en-US");
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2395-L2400` → after: `L2261-L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2261-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2261-L2263) · [Before (L2395-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2395-L2400)

```diff
-     function NI(VV) {
-       const XV = Object.keys(VV);
-       let PV = XV.length;
-       const tV = new Array(PV);
-       for (; PV--;) tV[PV] = [XV[PV], VV[XV[PV]]];
-       return tV
+     function yD(UU, oU) {
+       const yU = UU >= 10 ? Math.round(UU) : Math.round(10 * UU) / 10;
+       return 0 === yU ? "0" : `${oU}${oD.format(yU)}`
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2420-L2424` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2267) · [Before (L2420-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2420-L2424)

```diff
-       const XV = sp({}, VV);
-       for (const PV of ["name", "message", "stack", "cause", "errors"]) try {
-         PV in VV && (XV[PV] = VV[PV])
-       } catch (VV) {}
-       return XV
+       return UU < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? oD.format(UU) : UU < 1e6 ? `${UU<1e5?Math.floor(UU/100)/10:Math.floor(UU/1e3)}k` : Math.floor(UU / 1e5) / 10 + "M"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2429-L2434` → after: `L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2271) · [Before (L2429-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2429-L2434)

```diff
-       const XV = null == VV ? void 0 : VV.hostname;
-       if (!EP(XV)) return !1;
-       const PV = XV.split(".").slice(-2).join(".");
-       for (const tV of yI)
-         if (PV === tV) return !1;
-       return !0
+       return UU < 0 ? "\u2212" + -UU : String(UU)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2437-L2444` → after: `L2274-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2274-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2274-L2288) · [Before (L2437-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2437-L2444)

```diff
-     function HI(VV, XV, PV, tV) {
-       const {
-         capture: pV = !1,
-         passive: fV = !0
-       } = null != tV ? tV : {};
-       null == VV || VV.addEventListener(XV, PV, {
-         capture: pV,
-         passive: fV
+     function DD(UU, oU) {
+       const yU = Math.max(1, Math.round(oU));
+       if (yU < 60) return UU("buildAFactory2Game:durationSeconds", {
+         seconds: String(yU)
+       });
+       const qU = Math.round(yU / 60);
+       if (qU < 60) return UU("buildAFactory2Game:durationMinutes", {
+         minutes: String(qU)
+       });
+       const RU = String(Math.floor(qU / 60));
+       return qU % 60 === 0 ? UU("buildAFactory2Game:durationWholeHours", {
+         hours: RU
+       }) : UU("buildAFactory2Game:durationHours", {
+         hours: RU,
+         minutes: String(qU % 60)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2447-L2836` → after: `L2291-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2291-L2292) · [Before (L2447-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2447-L2836)

```diff
- 
-     function mI(VV) {
-       return "ph_toolbar_internal" === VV.name
-     }
-     const VS = VV => {
-       if (mX) {
-         try {
-           const XV = VV + "=",
-             PV = mX.cookie.split(";").filter((VV => VV.length));
-           for (let VV = 0; PV.length > VV; VV++) {
-             let tV = PV[VV];
-             for (;
-               " " == tV.charAt(0);) tV = tV.substring(1, tV.length);
-             if (0 === tV.indexOf(XV)) return decodeURIComponent(tV.substring(XV.length, tV.length))
-           }
-         } catch (VV) {}
- ... (374 more removed lines; see GitHub link above)
+     var VD = yU(41421),
+       kD = yU(1548);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2839-L2852` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2295) · [Before (L2839-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2839-L2852)

```diff
-       var PV;
-       const tV = null == VV || null === (PV = VV.config) || void 0 === PV ? void 0 : PV.get_current_url;
-       if (!YP(tV)) return XV;
-       try {
-         const VV = tV(XV);
-         return EP(VV) && VV ? VV : XV
-       } catch (VV) {
-         return oI.error("Error in get_current_url, falling back to window.location.href", VV), XV
-       }
-     }
- 
-     function dS(VV) {
-       var XV;
-       return VV instanceof Element && ("__POSTHOG_TOOLBAR__" === VV.id || !!(null === (XV = VV.closest) || void 0 === XV ? void 0 : XV.call(VV, ".toolbar-global-fade-container")))
+       return null !== UU && UU > oU + 1
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2856-L2860` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2299-L2300) · [Before (L2856-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2856-L2860)

```diff
-       return !!VV && 1 === VV.nodeType
-     }
- 
-     function iS(VV, XV) {
-       return !!VV && !!VV.tagName && VV.tagName.toLowerCase() === XV.toLowerCase()
+       const oU = 100 * UU;
+       return String(oU <= 0 || oU >= 1 ? Math.round(oU) : Math.max(.1, Math.round(10 * oU) / 10))
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2864` → after: `L2304-L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2304-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2304-L2320) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2864)

```diff
-       return !!VV && 3 === VV.nodeType
+       let {
+         item: oU,
+         amount: yU
+       } = UU;
+       return (0, kD.jsxs)("span", {
+         className: "Baf2RecipeItem",
+         children: [(0, kD.jsx)("span", {
+           className: "Baf2RecipeIcon",
+           children: (0, kD.jsx)(mR.d, {
+             itemName: oU,
+             amount: 0
+           })
+         }), yU > 1 && (0, kD.jsxs)("span", {
+           className: "Baf2RecipeAmount",
+           children: ["\xd7", yU]
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2868` → after: `L2324-L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2324-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2324-L2343) · [Before (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2868)

```diff
-       return !!VV && 11 === VV.nodeType && aS(VV.host)
+       let {
+         label: oU,
+         names: yU
+       } = UU;
+       const [RU, DU] = (0, qU.useState)(!1), VU = yU.join(" / ");
+       return (0, kD.jsxs)(kD.Fragment, {
+         children: [(0, kD.jsx)("button", {
+           type: "button",
+           className: "Baf2RecipeMore",
+           title: VU,
+           "aria-expanded": RU,
+           onClick: () => {
+             DU(!RU)
+           },
+           children: oU
+         }), RU && (0, kD.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2872` → after: `L2347-L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2347-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2347-L2365) · [Before (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2872)

```diff
-       return VV ? kP(VV).split(/\s+/) : []
+       let {
+         tier: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, PR.J)(), {
+         key: qU,
+         params: RU
+       } = PU(oU, {
+         tier: "recipeLockedTier",
+         stage: "recipeLockedStage",
+         atomic: "recipeLockedAtomic"
+       }), DU = yU(`buildAFactory2Game:${qU}`, RU);
+       return (0, kD.jsxs)("span", {
+         className: "Baf2TierTag Baf2RecipeLock",
+         children: [(0, kD.jsx)(pR.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2875-L2881` → after: `L2369-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2369-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2369-L2379) · [Before (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2875-L2881)

```diff
-     function DS(VV, XV) {
-       const PV = function(VV) {
-         var XV;
-         const PV = null == yX || null === (XV = yX.location) || void 0 === XV ? void 0 : XV.href;
-         return lP(PV) ? void 0 : WS(VV, PV)
-       }(XV);
-       return !!(PV && VV && VV.some((VV => PV.match(VV))))
+     function pD() {
+       const {
+         t: UU
+       } = (0, PR.J)(), oU = (0, qU.useContext)(PD);
+       return (0, qU.useEffect)((() => null === oU || void 0 === oU ? void 0 : oU()), [oU]), (0, kD.jsx)("span", {
+         className: "Baf2RecipeQuest",
+         role: "img",
+         title: UU("buildAFactory2Game:recipeForQuest"),
+         "aria-label": UU("buildAFactory2Game:recipeForQuest"),
+         children: "!"
+       })
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2885-L2896` → after: `L2383-L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2383-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2383-L2426) · [Before (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2885-L2896)

```diff
-       let XV = "";
-       switch (typeof VV.className) {
-         case "string":
-           XV = VV.className;
-           break;
-         case "object":
-           XV = (VV.className && "baseVal" in VV.className ? VV.className.baseVal : null) || VV.getAttribute("class") || "";
-           break;
-         default:
-           XV = ""
-       }
-       return vS(XV)
+       let {
+         title: oU,
+         count: yU,
+         children: RU,
+         startOpen: DU = !0
+       } = UU;
+       const {
+         t: VU
+       } = (0, PR.J)(), [kU, MU] = (0, qU.useState)((() => DU && !(0, VD.b)())), [ZU, nU] = (0, qU.useState)(0), TU = (0, qU.useCallback)((() => (nU((UU => UU + 1)), () => {
+         nU((UU => UU - 1))
+       })), []);
+       return (0, kD.jsxs)("div", {
+         className: ZR()("Baf2Recipes", {
+           Open: kU
+         }),
+         children: [(0, kD.jsxs)("button", {
+ ... (28 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2900` → after: `L2440-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2440-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2440-L2444) · [Before (L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2900)

```diff
-       return KP(VV) ? null : kP(VV).split(/(\s+)/).filter((VV => wg(VV))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
+       var oU;
+       return null !== (oU = FD[UU]) && void 0 !== oU ? oU : Math.max(qo(UU), KD[UU] ? qo(KD[UU]) : 1, function(UU) {
+         const oU = RU.findIndex((oU => oU.cost.some((oU => oU.item === UU))));
+         return oU > DU ? oU : 1
+       }(UU))
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2903-L2908` → after: `L2447-L2457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2447-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2447-L2457) · [Before (L2903-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2903-L2908)

```diff
-     function oS(VV) {
-       let XV = "";
-       return Sg(VV) && !gg(VV) && VV.childNodes && VV.childNodes.length && GI(VV.childNodes, (function(VV) {
-         var PV;
-         zS(VV) && VV.textContent && (XV += null !== (PV = QS(VV.textContent)) && void 0 !== PV ? PV : "")
-       })), kP(XV)
+     function lD(UU, oU) {
+       return sD(oU) ? eD(oU) : function(UU) {
+         if (wD.has(UU)) return 1;
+         const oU = RU.findIndex((oU => oU.newDeposits.some((oU => {
+           let {
+             block: yU
+           } = oU;
+           return yU === UU
+         }))));
+         return oU < 0 ? 1 : oU + 1
+       }(UU)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2912-L2913` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2461) · [Before (L2912-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2912-L2913)

```diff
-       var XV;
-       return lP(VV.target) ? VV.srcElement || null : (null === (XV = VV.target) || void 0 === XV ? void 0 : XV.shadowRoot) ? VV.composedPath()[0] || null : VV.target || null
+       return UU in FD || TU(eD(UU)) > 0
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2918-L2923` → after: `L2465-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2465-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2465-L2469) · [Before (L2918-L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2918-L2923)

```diff
-       const PV = VV.matches || VV.matchesSelector || VV.msMatchesSelector || VV.mozMatchesSelector || VV.webkitMatchesSelector || VV.oMatchesSelector;
-       try {
-         return !!PV && PV.call(VV, XV)
-       } catch (VV) {
-         return !1
-       }
+       return Io(UU, {
+         coupled: !1,
+         taught: null,
+         atomic: kU() && oU >= 11
+       }).recipes
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2927-L2930` → after: `L2473-L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2473-L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2473-L2474) · [Before (L2927-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2927-L2930)

```diff
-       if (lP(XV)) return !0;
-       for (const PV of VV)
-         if (XV.some((VV => GS(PV, VV)))) return !0;
-       return !1
+       const yU = hU(UU, oU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TU(UU) > 0);
+       return "open" === yU || "locked" === yU
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2933-L2935` → after: `L2477-L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2477-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2477-L2487) · [Before (L2933-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2933-L2935)

```diff
-     function NS(VV) {
-       const XV = VV.parentNode;
-       return !(!XV || !aS(XV)) && XV
+     function OD(UU, oU) {
+       return UU.map(((UU, yU) => ({
+         value: UU,
+         idx: yU,
+         tier: oU(UU)
+       }))).sort(((UU, oU) => UU.tier - oU.tier || UU.idx - oU.idx)).map((UU => {
+         let {
+           value: oU
+         } = UU;
+         return oU
+       }))
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2946-L2950` → after: `L2490-L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2490-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2490-L2500) · [Before (L2946-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2946-L2950)

```diff
-     function Xg(VV) {
-       let XV = "",
-         PV = "";
-       const tV = VV => {
-         aS(VV) && Sg(VV) && !gg(VV) && (XV += ` ${oS(VV)}`, PV = PV || VV.getAttribute("aria-label") || "", GI(VV.childNodes, tV))
+     function JD(UU, oU, yU) {
+       const qU = hU(UU, oU);
+       if ("hidden" === qU || "open" === qU) return null;
+       if ("teaser" === qU) return {
+         tag: {
+           translationKey: `${CD}${yU?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
+         },
+         reason: {
+           translationKey: `${CD}recipeLockedAtomicTeaser`
+         },
+         hideIngredients: !0
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2952-L2954` → after: `L2502-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2502-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2502-L2511) · [Before (L2952-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2952-L2954)

```diff
-       tV(VV), XV = kP(XV.replace(/\s+/g, " "));
-       const pV = (wg(XV) ? XV : "").toLowerCase(),
-         fV = VV.getAttribute("aria-label") || (pV ? "" : PV);
+       const RU = PU(UU, {
+           tier: yU ? "craftLockTierShort" : "craftLockTier",
+           stage: "craftLockStage",
+           atomic: "craftLockAtomic"
+         }),
+         DU = PU(UU, {
+           tier: "recipeLockedTier",
+           stage: "recipeLockedStage",
+           atomic: "recipeLockedAtomic"
+         });
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2956-L2957` → after: `L2513-L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2513-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2513-L2520) · [Before (L2956-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2956-L2957)

```diff
-         safeText: pV,
-         ariaLabel: kP(fV).toLowerCase()
+         tag: {
+           translationKey: `${CD}${RU.key}`,
+           params: RU.params
+         },
+         reason: {
+           translationKey: `${CD}${DU.key}`,
+           params: DU.params
+         }
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L2963-L3004` → after: `L2524-L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2524-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2524-L2525) · [Before (L2963-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L2963-L3004)

```diff
-     function pg(VV, XV) {
-       if (!yX || fg(VV)) return !1;
-       let PV, tV, pV;
-       var fV, IV;
-       if (dP(XV) ? (PV = !!XV && Pg, tV = void 0, pV = !1) : (PV = null !== (fV = null == XV ? void 0 : XV.css_selector_ignorelist) && void 0 !== fV ? fV : Pg, tV = null == XV ? void 0 : XV.content_ignorelist, pV = null !== (IV = null == XV ? void 0 : XV.ignore_text_selection) && … [truncated]
-       if (pV && function(VV) {
-           return !(!VV || !aS(VV)) && (!!iS(VV, "textarea") || (iS(VV, "input") ? bP(tg, (VV.getAttribute("type") || "").toLowerCase()) : function(VV) {
-             var XV;
-             if (VV.isContentEditable) return !0;
-             const PV = null === (XV = VV.getAttribute) || void 0 === XV ? void 0 : XV.call(VV, "contenteditable");
-             return "true" === PV || "" === PV
-           }(VV)))
-         }(VV)) return !1;
-       const {
-         targetElementList: SV
-       } = Ig(VV, !1);
- ... (26 more removed lines; see GitHub link above)
+     function GD(UU) {
+       return !WR(UU)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3036-L3052` → after: `L2529-L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2529-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2529-L2556) · [Before (L3036-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3036-L3052)

```diff
-       const XV = new Set;
-       let PV = 0;
-       for (let fV = VV; fV.parentNode && !iS(fV, "body"); fV = fV.parentNode) {
-         if (PV++ >= 1e3 || XV.has(fV)) return !1;
-         XV.add(fV);
-         const VV = BS(fV);
-         if (bP(VV, "ph-sensitive") || bP(VV, "ph-no-capture")) return !1
-       }
-       if (bP(BS(VV), "ph-include")) return !0;
-       const tV = VV.type || "";
-       if (EP(tV)) switch (tV.toLowerCase()) {
-         case "hidden":
-         case "password":
-           return !1
-       }
-       const pV = VV.name || VV.id || "";
- ... (1 more removed lines; see GitHub link above)
+       let {
+         seconds: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, PR.J)();
+       return (0, kD.jsx)(mD, {
+         title: yU("buildAFactory2Game:recipesCuts", {
+           seconds: oU
+         }),
+         count: 1,
+         children: (0, kD.jsxs)("li", {
+           className: "Baf2Recipe",
+           children: [(0, kD.jsx)(nD, {
+             item: "Maple Sapling",
+             amount: 1
+ ... (12 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3056` → after: `L2560-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2560-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2560-L2599) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3056)

```diff
-       return !!(iS(VV, "input") && !["button", "checkbox", "submit", "reset"].includes(VV.type) || iS(VV, "select") || iS(VV, "textarea") || "true" === VV.getAttribute("contenteditable"))
+       let {
+         fertilised: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, PR.J)();
+       return (0, kD.jsxs)(mD, {
+         title: yU("buildAFactory2Game:recipesHarvests"),
+         count: 2,
+         children: [(0, kD.jsxs)("li", {
+           className: "Baf2Recipe",
+           children: [(0, kD.jsx)(nD, {
+             item: "Wheat Seeds",
+             amount: 1
+           }), (0, kD.jsx)("span", {
+             className: "Baf2RecipeArrow",
+ ... (24 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3066-L3106` → after: `L2603-L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2603-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2603-L2638) · [Before (L3066-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3066-L3106)

```diff
-       let XV = 0,
-         PV = !1;
-       for (let tV = VV.length - 1; tV >= 0; tV--) {
-         let pV = VV.charCodeAt(tV) - 48;
-         PV && (pV *= 2, pV > 9 && (pV -= 9)), XV += pV, PV = !PV
-       }
-       return XV % 10 == 0
-     }
- 
-     function wg(VV) {
-       let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (KP(VV)) return !1;
-       if (EP(VV)) {
-         if (VV = kP(VV), XV ? jg.test((VV || "").replace(/[- ]/g, "")) : function(VV) {
-             let XV;
-             for (Zg.lastIndex = 0; XV = Zg.exec(VV);) {
- ... (25 more removed lines; see GitHub link above)
+       let {
+         tier: oU,
+         seconds: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, PR.J)(), RU = function(UU) {
+         return UU >= 5 ? Po : ho
+       }(oU);
+       return (0, kD.jsx)(mD, {
+         title: qU("buildAFactory2Game:recipesBringsUp", {
+           seconds: yU
+         }),
+         count: RU.length,
+         children: RU.map((UU => {
+           let {
+ ... (20 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3110-L3111` → after: `L2642-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2642-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2642-L2690) · [Before (L3110-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3110-L3111)

```diff
-       let XV = oS(VV);
-       return XV = `${XV} ${eg(VV)}`.trim(), wg(XV) ? XV : ""
+       let {
+         tier: oU,
+         seconds: yU,
+         noSeeds: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, PR.J)(), DU = LR(), VU = fR(oU, qU ? GD : void 0), kU = qU && fR(oU).length > VU.length, MU = ER(oU);
+       return (0, kD.jsxs)(mD, {
+         title: RU("buildAFactory2Game:recipesRecycles", {
+           seconds: yU
+         }),
+         count: VU.length,
+         children: [VU.map((UU => {
+           let {
+             find: oU,
+ ... (33 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3115-L3122` → after: `L2694-L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2694-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2694-L2934) · [Before (L3115-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3115-L3122)

```diff
-       let XV = "";
-       return VV && VV.childNodes && VV.childNodes.length && GI(VV.childNodes, (function(VV) {
-         var PV;
-         if (VV && "span" === (null === (PV = VV.tagName) || void 0 === PV ? void 0 : PV.toLowerCase())) try {
-           const PV = oS(VV);
-           XV = `${XV} ${PV}`.trim(), VV.childNodes && VV.childNodes.length && (XV = `${XV} ${eg(VV)}`.trim())
-         } catch (VV) {
-           oI.error("[AutoCapture]", VV)
+       let {
+         tier: oU,
+         seconds: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, PR.J)(), RU = Object.entries(SR).filter((UU => {
+         let [, {
+           item: yU
+         }] = UU;
+         return aD(eD(yU), oU, sD(yU))
+       }));
+       return (0, kD.jsx)(mD, {
+         title: qU("buildAFactory2Game:recipesRecyclesSeeds", {
+           seconds: yU
+         }),
+ ... (225 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3124` → after: `L2936-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2936-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2936-L2990) · [Before (L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3124)

```diff
-       })), XV
+         return [...oU.values()]
+       }(rD(oU, qU).filter(yy)), (UU => eD(UU.output))).filter((UU => aD(eD(UU.output), qU, sD(UU.output))));
+       return (0, kD.jsx)(mD, {
+         title: DU("buildAFactory2Game:recipesEach", {
+           seconds: RU
+         }),
+         count: kU.length,
+         children: kU.map((UU => {
+           const oU = null !== yU && UU.inputs.includes(yU),
+             RU = UU.inputs.length > 3 ? [oU ? yU : UU.inputs[0]] : UU.inputs,
+             kU = eD(UU.output) > qU ? eD(UU.output) : null,
+             MU = null === kU && VU.has(UU.output);
+           return (0, kD.jsxs)("li", {
+             className: ZR()("Baf2Recipe", {
+               InUse: oU,
+               Locked: null !== kU,
+ ... (39 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3128` → after: `L2994-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR2994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L2994-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L2994-L3031) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3128)

```diff
-       return VV.replace(/"|\\"/g, '\\"')
+       let {
+         taught: oU,
+         tier: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, PR.J)(), RU = LR(), DU = OD(Object.values(go), (UU => UU.tier)).filter((UU => aD(UU.tier, yU)));
+       return (0, kD.jsx)(mD, {
+         title: qU("buildAFactory2Game:benchCanMake"),
+         count: DU.length,
+         startOpen: !1,
+         children: DU.map((UU => {
+           const DU = UU.tier > yU,
+             VU = !DU && RU.has(UU.output);
+           return (0, kD.jsxs)("li", {
+             className: ZR()("Baf2Recipe", {
+ ... (22 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3132-L3133` → after: `L3043-L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3043-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3043-L3073) · [Before (L3132-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3132-L3133)

```diff
-       const XV = VV.attr__class;
-       if (XV) return sP(XV) ? XV : vS(XV)
+       let {
+         item: oU,
+         label: yU,
+         value: qU,
+         note: RU,
+         dim: DU
+       } = UU;
+       return (0, kD.jsxs)("li", {
+         className: ZR()("Baf2PowerRow", {
+           Dim: DU
+         }),
+         children: [(0, kD.jsx)("span", {
+           className: "Baf2PowerRowIcon",
+           children: (0, kD.jsx)(mR.d, {
+             itemName: oU,
+             amount: 0
+ ... (15 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3135-L3145` → after: `L3075-L3224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3075-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3075-L3224) · [Before (L3135-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3135-L3145)

```diff
-     const Ug = hI("[Dead Clicks]"),
-       Cg = () => !0,
-       lg = VV => {
-         var XV;
-         const PV = !!(null === (XV = VV.instance.persistence) || void 0 === XV ? void 0 : XV.get_property(oV)),
-           tV = VV.instance.config.capture_dead_clicks;
-         return dP(tV) ? tV : !!UP(tV) || PV
-       };
-     var Eg = class {
-       get lazyLoadedDeadClicksAutocapture() {
-         return this._lazyLoadedDeadClicksAutocapture
+ 
+     function oV(UU, oU, yU, qU) {
+       var RU;
+       const DU = void 0 === qU ? ao[UU] : function(UU, oU) {
+           if (null === oU) return UU;
+           let yU = Uo.get(oU);
+           return yU || (yU = {
+             ...UU,
+             powerPerOp: fU(UU, oU),
+             farmMob: oU
+           }, Uo.set(oU, yU)), yU
+         }(ao[UU], qU),
+         VU = oU && DU.couplable ? bo(DU, yU) : DU;
+       return 1e3 * (null !== (RU = VU.powerPerOp) && void 0 !== RU ? RU : 0) / VU.opMs
+     }
+ 
+ ... (134 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3147-L3148` → after: `L3226-L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3226-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3226-L3228) · [Before (L3147-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3147-L3148)

```diff
-       constructor(VV, XV, PV) {
-         this.instance = VV, this.isEnabled = XV, this.onCapture = PV, this.startIfEnabledOrStop()
+       set(UU) {
+         this.message = UU;
+         for (const oU of this.listeners) oU()
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3150-L3155` → after: `L3230-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3230-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3230-L3231) · [Before (L3150-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3150-L3155)

```diff
-       onRemoteConfig(VV) {
-         if (!VV.ok) return;
-         const XV = VV.config;
-         "captureDeadClicks" in XV && (this.instance.persistence && this.instance.persistence.register({
-           [oV]: XV.captureDeadClicks
-         }), this.startIfEnabledOrStop())
+       get() {
+         return this.message
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3157-L3160` → after: `L3233-L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3233-L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3233-L3236) · [Before (L3157-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3157-L3160)

```diff
-       startIfEnabledOrStop() {
-         this.isEnabled(this) ? this._loadScript((() => {
-           this._start()
-         })) : this.stop()
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3162-L3166` → after: `L3238-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3238-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3238-L3259) · [Before (L3162-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3162-L3166)

```diff
-       _loadScript(VV) {
-         var XV, PV, tV;
-         (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.initDeadClicksAutocapture) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this.instance, "dead-clicks-a … [truncated]
-           XV ? Ug.error("failed to load script", XV) : VV()
-         }))
+     }
+     class VV extends DV {}
+ 
+     function kV(UU, oU) {
+       const yU = () => {
+           const yU = UU.get();
+           if (!yU || !oU) return yU;
+           const [qU, RU, DU] = yU.baf2PowerAt;
+           return qU === oU[0] && RU === oU[1] && DU === oU[2] ? yU : null
+         },
+         [RU, DU] = (0, qU.useState)(yU);
+       return (0, qU.useEffect)((() => (DU(yU()), UU.subscribe((() => {
+         DU(yU())
+       })))), [UU, ...null !== oU && void 0 !== oU ? oU : []]), RU
+     }
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3168-L3173` → after: `L3261-L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3261-L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3261-L3272) · [Before (L3168-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3168-L3173)

```diff
-       _start() {
-         var VV;
-         if (mX) {
-           if (!this._lazyLoadedDeadClicksAutocapture && (null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.initDeadClicksAutocapture)) {
-             const VV = UP(this.instance.config.capture_dead_clicks) ? sp({}, this.instance.config.capture_dead_clicks) : {};
-             VV.__onCapture = this.onCapture, this.onCapture && (VV.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = SP.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, VV), this._lazyLoadedDeadClicksAutocapture.start(mX), Ug.info("starting...")
+     }
+ 
+     function ZV(UU) {
+       let {
+         stored: oU,
+         cap: yU
+       } = UU;
+       return (0, kD.jsx)("div", {
+         className: "Baf2PowerBar",
+         children: (0, kD.jsx)("div", {
+           style: {
+             width: `${Math.min(100,100*oU/Math.max(1,yU))}%`
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3175` → after: `L3274-L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3274-L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3274-L3466) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3175)

```diff
-         } else Ug.error("`document` not found. Cannot start.")
+         })
+       })
+     }
+ 
+     function nV(UU) {
+       let {
+         figures: oU,
+         labelled: yU = !1
+       } = UU;
+       const {
+         t: qU
+       } = (0, PR.J)(), RU = oU.madePerS - oU.usedPerS, {
+         text: DU,
+         draining: VU
+       } = function(UU, oU) {
+         let {
+ ... (177 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3177-L3178` → after: `L3468-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3468-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3468-L3469) · [Before (L3177-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3177-L3178)

```diff
-       stop() {
-         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Ug.info("stopping..."))
+       send(UU, oU) {
+         this.sendMessageToServer(UU, oU)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3180-L3181` → after: `L3471-L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3471-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3471-L3489) · [Before (L3180-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3180-L3181)

```diff
-     };
-     const Og = hI("[SegmentIntegration]");
+       sendIslandEdit(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+         return this.islandEdits.count += 1, this.islandEdits.lastAtMs = yU, this.send(UU, oU), this.islandEdits.count
+       }
+       syncIslandEdits(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const {
+           islandEdits: yU
+         } = this, qU = oU - yU.lastAtMs < lR.b;
+         yU.count = qU ? Math.max(yU.count, UU) : UU
+       }
+     }
+     const mV = (0, qU.createContext)(null);
+ 
+     function CV() {
+       const UU = (0, qU.useContext)(mV);
+ ... (3 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3184-L3192` → after: `L3492-L3516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3492-L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3492-L3516) · [Before (L3184-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3184-L3192)

```diff
-       let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const tV = VV.config.segment;
-       if (!tV) return XV();
-       const {
-         analytics: pV,
-         filterProperties: fV
-       } = (VV => YP(VV.register))(IV = tV) ? {
-         analytics: IV
-       } : IV;
+       return null !== oU && void 0 !== oU ? oU : 1 === UU
+     }
+ 
+     function KV(UU, oU) {
+       return UU.every((UU => {
+         var yU;
+         let [qU, , RU] = UU;
+         return !wV(RU, null === (yU = oU.get(qU)) || void 0 === yU ? void 0 : yU.TT)
+       }))
+     }
+ 
+     function FV(UU, oU, yU) {
+       if (0 === UU.size) return UU;
+       const qU = new Map(UU);
+       for (const [RU, DU] of UU) {
+         const UU = oU.find((UU => {
+ ... (9 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3194-L3230` → after: `L3518-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3518-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3518-L3533) · [Before (L3194-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3194-L3230)

```diff
-       ! function(VV, XV, PV, tV) {
-         const pV = XV => {
-             const pV = () => XV.anonymousId() || IS();
-             VV.config.get_device_id = pV, tV && XV.id() && (VV.register({
-               distinct_id: XV.id(),
-               $device_id: pV()
-             }), VV.persistence.set_property(eX, qX)), PV(tV ? void 0 : XV.anonymousId() || void 0)
-           },
-           fV = XV.user();
-         "then" in fV && YP(fV.then) ? fV.then(pV) : pV(fV)
-       }(VV, pV, (PV => {
-         pV.register(function(VV, XV) {
-           let {
-             filterProperties: PV
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           "undefined" != typeof Promise && Promise.resolve || Og.warn("This browser does not have Promise support, and can not use the segment integration");
- ... (21 more removed lines; see GitHub link above)
+       let {
+         LD: yU,
+         input: RU,
+         drops: DU,
+         seconds: VU
+       } = UU;
+       const {
+         t: kU
+       } = (0, PR.J)(), MU = CV(), [ZU, nU] = (0, qU.useState)(new Map);
+       (0, qU.useEffect)((() => {
+         DU && nU((UU => FV(UU, DU, Date.now() - lR.b)))
+       }), [DU]), (0, qU.useEffect)((() => {
+         const UU = function(UU, oU) {
+           let yU = null;
+           for (const {
+               atMs: qU
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3232-L3252` → after: `L3535-L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3535-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3535-L3606) · [Before (L3232-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3232-L3252)

```diff
-             return tV.event.properties = Object.assign({}, IV, tV.event.properties), tV
-           };
-           return {
-             name: "PostHog JS",
-             type: "enrichment",
-             version: "1.0.0",
-             isLoaded: () => !0,
-             load: () => Promise.resolve(),
-             track: VV => tV(VV, VV.event.event),
-             page: VV => tV(VV, NX),
-             identify: VV => tV(VV, MX),
-             screen: VV => tV(VV, "$screen")
-           }
-         }(VV, PV, {
-           filterProperties: fV
-         })).then((() => {
- ... (5 more removed lines; see GitHub link above)
+             of UU.values()) yU = null === yU ? qU : Math.min(yU, qU);
+           return null === yU ? null : yU + oU
+         }(ZU, lR.b);
+         if (null === UU || !DU) return;
+         const oU = setTimeout((() => {
+           nU((UU => FV(UU, DU, Date.now() - lR.b)))
+         }), Math.max(0, UU - Date.now()) + 1);
+         return () => {
+           clearTimeout(oU)
+         }
+       }), [ZU, DU]);
+       const TU = cU(RU),
+         hU = null !== TU && null !== DU && KV(DU, ZU),
+         PU = function(UU, oU, yU) {
+           return null === UU || null === oU || KV(oU, yU) ? 0 : uU[SU[UU]]
+         }(TU, DU, ZU);
+ ... (56 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3254` → after: `L3608-L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3608-L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3608-L3609) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3254)

```diff
-     const Kg = "posthog-js";
+     var lV;
+     const sV = String(null !== (lV = ao.Synthesizer.waterPerOp) && void 0 !== lV ? lV : 0);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3258-L3305` → after: `L3613-L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3613-L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3613-L3704) · [Before (L3258-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3258-L3305)

```diff
-         organization: XV,
-         projectId: PV,
-         prefix: tV,
-         severityAllowList: pV = ["error"],
-         sendExceptionsToPostHog: fV = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       return IV => {
-         var SV, gV, jV, ZV, cV;
-         if ("*" !== pV && !pV.includes(IV.level) || !VV.__loaded) return IV;
-         IV.tags || (IV.tags = {});
-         const bV = VV.requestRouter.endpointFor("ui", `/project/${VV.config.token}/person/${VV.get_distinct_id()}`);
-         IV.tags["PostHog Person URL"] = bV, VV.sessionRecordingStarted() && (IV.tags["PostHog Recording URL"] = VV.get_session_replay_url({
-           withTimestamp: !0
-         }));
-         const kV = (null === (SV = IV.exception) || void 0 === SV ? void 0 : SV.values) || [],
-           LV = kV.map((VV => sp(sp({}, VV), {}, {
- ... (32 more removed lines; see GitHub link above)
+         LD: oU,
+         taught: yU
+       } = UU;
+       const {
+         t: RU
+       } = (0, PR.J)(), DU = CV(), [VU, kU] = (0, qU.useState)(null);
+       (0, qU.useEffect)((() => {
+         null !== VU && yU === VU && kU(null)
+       }), [VU, yU]);
+       const MU = null !== VU && void 0 !== VU ? VU : yU;
+       let ZU = RU("buildAFactory2Game:synthPick");
+       return null !== MU && (ZU = RU("buildAFactory2Game:synthGrows", {
+         name: (0, IR.f)(RU, MU),
+         input: (0, IR.f)(RU, po),
+         water: sV
+       })), (0, kD.jsxs)("div", {
+ ... (76 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3342` → after: `L3707-L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3707-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3707-L3708) · [Before (L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3342)

```diff
-             $pageview_id: null === (VV = this._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
+             item: Jo,
+             emptyKey: "buildAFactory2Game:upgradeEmpty"
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3344-L3348` → after: `L3710-L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3710-L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3710-L3718) · [Before (L3344-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3344-L3348)

```diff
-         }
-         _previousPageViewProperties(VV, XV) {
-           const PV = this._currentPageview;
-           if (!PV) return {
-             $pageview_id: XV
+         }(oU, yU),
+         nU = VU(qU ? aV[RU - 1] : ZU.emptyKey),
+         TU = null !== yU ? function(UU, oU, yU, qU) {
+           if (!kU() || !yU || "Crusher" === UU || oU < 10) return null;
+           const RU = qo(Yo);
+           if (qU < 3 && RU > 1 && (2 === qU || oU >= RU)) return {
+             tier: RU,
+             lockedKey: "buildAFactory2Game:upgradeNovaLocked",
+             nextKey: "buildAFactory2Game:upgradeNovaNext"
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3350-L3352` → after: `L3720-L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3720-L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3720-L3724) · [Before (L3350-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3350-L3352)

```diff
-           let tV = {
-             $pageview_id: XV,
-             $prev_pageview_id: PV.pageViewId
+           const DU = qo(Go);
+           if (1 === qU && DU > 1) return {
+             tier: DU,
+             lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
+             nextKey: "buildAFactory2Game:upgradeAdvancedNext"
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3354-L3378` → after: `L3726-L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3726-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3726-L3757) · [Before (L3354-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3354-L3378)

```diff
-           const pV = this._instance.scrollManager.getContext();
-           if (pV && !this._instance.config.disable_scroll_properties) {
-             let {
-               maxScrollHeight: VV,
-               lastScrollY: XV,
-               maxScrollY: PV,
-               maxContentHeight: fV,
-               lastContentY: IV,
-               maxContentY: SV
-             } = pV;
-             if (!(lP(VV) || lP(XV) || lP(PV) || lP(fV) || lP(IV) || lP(SV))) {
-               VV = Math.ceil(VV), XV = Math.ceil(XV), PV = Math.ceil(PV), fV = Math.ceil(fV), IV = Math.ceil(IV), SV = Math.ceil(SV);
-               const pV = VV > 1 ? MP(XV / VV, 0, 1, oI) : 1,
-                 gV = VV > 1 ? MP(PV / VV, 0, 1, oI) : 1,
-                 jV = fV > 1 ? MP(IV / fV, 0, 1, oI) : 1,
-                 ZV = fV > 1 ? MP(SV / fV, 0, 1, oI) : 1;
- ... (9 more removed lines; see GitHub link above)
+           return null
+         }(oU, yU, qU, RU) : null;
+       return (0, kD.jsxs)("div", {
+         className: ZR()("Baf2UpgradeSocket", {
+           Fitted: qU
+         }),
+         children: [(0, kD.jsxs)("div", {
+           className: "Baf2UpgradeSlot",
+           children: [qU && DU, !qU && (0, kD.jsx)("div", {
+             className: "Baf2UpgradeGhost",
+             children: (0, kD.jsx)(mR.d, {
+               itemName: ZU.item,
+               amount: 0
+             })
+           })]
+         }), (0, kD.jsxs)("div", {
+ ... (16 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3380-L3648` → after: `L3759-L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3759-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3759-L3771) · [Before (L3380-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3380-L3648)

```diff
-             }
-           }
-           return PV.pathname && (tV.$prev_pageview_pathname = PV.pathname), PV.timestamp && (tV.$prev_pageview_duration = (VV.getTime() - PV.timestamp.getTime()) / 1e3), tV
-         }
-       };
-     const ag = ["flags", "surveys"],
-       ig = {
-         [CV]: {
-           exposure: "hidden"
-         },
-         [FV]: {
-           exposure: "hidden"
-         },
-         [KV]: {
-           exposure: "hidden"
-         },
- ... (253 more removed lines; see GitHub link above)
+             }), VU(TU.lockedKey), (0, kD.jsx)("span", {
+               className: "Baf2TierTag",
+               children: VU("buildAFactory2Game:tierTag", {
+                 tier: String(TU.tier)
+               })
+             })]
+           }), TU && null !== yU && yU >= TU.tier && (0, kD.jsx)("div", {
+             className: "Baf2UpgradeNext SmallTextLight",
+             children: VU(TU.nextKey)
+           })]
+         })]
+       })
+     }
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3650-L3655` → after: `L3773-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3773-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3773-L3783) · [Before (L3650-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3650-L3655)

```diff
-     function vg() {
-       try {
-         return Intl.DateTimeFormat().resolvedOptions().timeZone
-       } catch (tV) {
-         return
-       }
+     function JV(UU, oU) {
+       const yU = qo(UU);
+       return yU > 1 && oU >= yU
+     }
+     var GV = yU(39906);
+     const YV = (0, Do.F)(ao.Condenser, ao.Condenser.fluidMade),
+       QV = .05;
+     class AV extends DV {}
+ 
+     function HV(UU) {
+       return yD(UU, "")
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3737-L3747` → after: `L3787-L3796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3787-L3796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3787-L3796) · [Before (L3737-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3737-L3747)

```diff
-       if (!mX) return {};
-       const tV = XV ? [...Ng, ...PV || []] : [],
-         pV = xg(Gg(mX.URL, tV, Mg), VV),
-         fV = function() {
-           const VV = {};
-           return GI(Ag, (function(XV) {
-             const PV = VS(XV);
-             VV[XV] = PV || null
-           })), VV
-         }();
-       return JI(fV, pV)
+       return UU(oU ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
+         rate: yU
+       })
+     }
+ 
+     function xV(UU, oU, yU, qU) {
+       return yU <= QV && qU <= QV ? null : qU <= QV || yU <= QV ? bV(UU, oU, qU <= QV ? yD(yU, "+") : yD(qU, "\u2212")) : UU(oU ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
+         made: HV(yU),
+         used: HV(qU)
+       })
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3751-L3756` → after: `L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3800) · [Before (L3751-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3751-L3756)

```diff
-       const PV = Rg.concat(XV || []),
-         tV = {};
-       return GI(PV, (function(XV) {
-         const PV = qg(VV, XV);
-         tV[XV] = PV || null
-       })), tV
+       return Math.min(100, 100 * UU / Math.max(1, oU))
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3760-L3770` → after: `L3804-L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3804-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3804-L3842) · [Before (L3760-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3760-L3770)

```diff
-       const XV = function(VV) {
-           return VV ? 0 === VV.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === VV.search("https?://(.*)bing.com") ? "bing" : 0 === VV.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === VV.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
-         }(VV),
-         PV = "yahoo" != XV ? "q" : "p",
-         tV = {};
-       if (!FP(XV)) {
-         tV.$search_engine = XV;
-         const VV = mX ? qg(mX.referrer, PV) : "";
-         VV.length && (tV.ph_keyword = VV)
-       }
-       return tV
+       let {
+         stored: oU,
+         cap: yU,
+         netPerS: qU,
+         rates: RU,
+         cryo: DU
+       } = UU;
+       const {
+         t: VU
+       } = (0, PR.J)(), kU = function(UU, oU, yU, qU) {
+         return yU <= 0 ? UU("buildAFactory2Game:waterNoStorage") : oU >= yU ? UU("buildAFactory2Game:powerFull") : qU > QV ? UU("buildAFactory2Game:powerFullIn", {
+           time: DD(UU, (yU - oU) / qU)
+         }) : qU < -.05 ? oU <= 0 ? UU("buildAFactory2Game:waterEmpty") : UU("buildAFactory2Game:powerEmptyIn", {
+           time: DD(UU, oU / -qU)
+         }) : UU("buildAFactory2Game:powerSteady")
+       }(VU, oU, yU, qU), MU = yU > 0 && oU < yU && Math.abs(qU) <= QV, ZU = VU(DU ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), nU = null !== RU ? `${RU} \xb7 ${kU}` : MU ? ZU : `${ZU} \xb7 ${kU}`;
+ ... (23 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3773-L3774` → after: `L3845-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3845-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3845-L3880) · [Before (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3773-L3774)

```diff
-     function mg() {
-       return navigator.language || navigator.userLanguage
+     function vV(UU) {
+       let {
+         water: oU,
+         at: yU,
+         side: qU = null
+       } = UU;
+       const {
+         t: RU
+       } = (0, PR.J)(), DU = CV(), [VU, kU, MU] = oU;
+       return (0, kD.jsxs)("div", {
+         className: "Baf2WaterStrip",
+         children: [(0, kD.jsxs)("div", {
+           className: "Baf2WaterStripHead",
+           children: [(0, kD.jsx)("span", {
+             className: "Baf2WaterStripTitle SmallTextBold",
+             children: RU(null === qU ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${qU}`)
+ ... (20 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3777-L3779` → after: `L3883-L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3883-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3883-L3893) · [Before (L3777-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3777-L3779)

```diff
-     function Vj() {
-       const VV = mg();
-       return "string" == typeof VV ? VV.split("-")[0] : void 0
+     function tV(UU, oU) {
+       var yU, qU, RU;
+       const DU = !0 === oU.baf2WaterCryo,
+         VU = null !== (yU = null === (qU = oU.baf2WaterMakers.find((UU => UU[0] === (DU ? Do.c : "Condenser")))) || void 0 === qU ? void 0 : qU[1]) && void 0 !== yU ? yU : 0,
+         kU = [],
+         MU = (oU, yU, qU) => {
+           oU > 0 && kU.push(UU(1 === oU ? yU : qU, {
+             count: String(oU)
+           }))
+         };
+       return DU ? MU(VU, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : MU(VU, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), MU(null !== (RU = oU.baf2WaterPipes) && void 0 !== RU ? RU : 0, "buildAFactory2Game:waterPipe", "buildAFa … [truncated]
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3783-L3784` → after: `L3896-L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR3896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L3896-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L3896-L3996) · [Before (L3783-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3783-L3784)

```diff
-     function Pj() {
-       return (null == mX ? void 0 : mX.referrer) || Xj
+     function gV(UU, oU) {
+       if (!0 === oU.baf2WaterCryo) return function(UU, oU) {
+         const yU = ao[Do.c];
+         switch (oU.baf2WaterThis) {
+           case "pipe":
+             return {
+               text: UU("buildAFactory2Game:cryoThisPipe"), bad: !1
+             };
+           case "condenserFull":
+             return {
+               text: UU("buildAFactory2Game:cryoThisMixerFull"), bad: !1
+             };
+           case "condenserNoPower":
+             return {
+               text: UU("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
+             };
+ ... (85 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3788-L3795` → after: `L4000-L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4000-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4000-L4014) · [Before (L3788-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3788-L3795)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const tV = VV ? [...Ng, ...XV || []] : [],
-         pV = PV ? cp(null == VP ? void 0 : VP.href) : null == VP ? void 0 : VP.href,
-         fV = null == pV ? void 0 : pV.substring(0, 1e3);
-       return {
-         r: Pj().substring(0, 1e3),
-         u: fV ? Gg(fV, tV, Mg) : void 0
-       }
+       const yU = oU.baf2WaterMakers.some((UU => !0 === UU[5]));
+       if (!0 === oU.baf2WaterCryo) {
+         const qU = oU.baf2WaterUsedPerS - oU.baf2WaterMadePerS,
+           RU = yU || qU <= QV ? 0 : (0, Do.D)(qU);
+         return 0 === RU ? null : RU > 1 ? UU("buildAFactory2Game:cryoNextMixers", {
+           mixers: String(RU)
+         }) : UU("buildAFactory2Game:cryoNextOne")
+       }
+       const qU = yU ? null : function(UU, oU) {
+         const yU = oU - UU;
+         return yU <= QV ? null : Math.ceil(yU / YV)
+       }(oU.baf2WaterMadePerS, oU.baf2WaterUsedPerS);
+       return null === qU ? null : qU > 1 ? UU("buildAFactory2Game:waterNextCondensers", {
+         condensers: String(qU)
+       }) : UU("buildAFactory2Game:waterNextOne")
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3799-L3800` → after: `L4018-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4018-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4018-L4060) · [Before (L3799-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3799-L3800)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       var PV;
+       let {
+         item: oU,
+         label: yU,
+         note: qU,
+         value: RU,
+         dim: DU,
+         bad: VU
+       } = UU;
+       return (0, kD.jsxs)("li", {
+         className: ZR()("Baf2WaterRow", {
+           Dim: DU,
+           Bad: VU
+         }),
+         children: [(0, kD.jsx)("span", {
+           className: "Baf2WaterRowIcon",
+           children: (0, kD.jsx)(mR.d, {
+ ... (27 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3802-L3813` → after: `L4062-L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4062-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4062-L4217) · [Before (L3802-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3802-L3813)

```diff
-         r: tV,
-         u: pV
-       } = VV, fV = XV ? cp(pV) : pV, IV = {
-         $referrer: tV,
-         $referring_domain: null == tV ? void 0 : tV == Xj ? Xj : null === (PV = hg(tV)) || void 0 === PV ? void 0 : PV.host
-       };
-       if (fV) {
-         IV.$current_url = fV;
-         const VV = hg(fV);
-         IV.$host = null == VV ? void 0 : VV.host, IV.$pathname = null == VV ? void 0 : VV.pathname;
-         const XV = xg(fV);
-         JI(IV, XV)
+         t: yU
+       } = (0, PR.J)(), qU = !0 === oU.baf2WaterCryo, RU = (UU, oU) => bV(yU, qU, yD(UU, oU));
+       return (0, kD.jsxs)("div", {
+         className: "Baf2WaterLists",
+         children: [(0, kD.jsxs)("section", {
+           children: [(0, kD.jsxs)("h3", {
+             children: [yU("buildAFactory2Game:waterMakes"), (0, kD.jsx)("span", {
+               children: RU(oU.baf2WaterMadePerS, "+")
+             })]
+           }), (0, kD.jsxs)("ul", {
+             children: [0 === oU.baf2WaterMakers.length && (0, kD.jsx)("li", {
+               className: "Baf2WaterEmpty",
+               children: yU(qU ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
+             }), oU.baf2WaterMakers.map((UU => {
+               let [oU, qU, DU, VU, kU, MU] = UU;
+               const ZU = yU("buildAFactory2Game:powerRunning", {
+ ... (140 more added lines; see GitHub link above)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3815-L3817` → after: `L4219-L4241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4219-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4219-L4241) · [Before (L3815-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3815-L3817)

```diff
-       if (tV) {
-         const VV = Hg(tV);
-         JI(IV, VV)
+       set(UU, oU) {
+         const yU = this.get(UU);
+         yU && null === oU.opLeftMs && null === oU.fuelLeftMs && oU.status === yU.status ? oU = {
+           ...oU,
+           opLeftMs: yU.opLeftMs,
+           fuelLeftMs: yU.fuelLeftMs,
+           burning: yU.burning
+         } : this.updates++, this.pos = UU, this.view = oU;
+         for (const qU of this.listeners) qU()
+       }
+       get(UU) {
+         return null !== this.pos && this.pos[0] === UU[0] && this.pos[1] === UU[1] && this.pos[2] === UU[2] ? this.view : null
+       }
+       forget(UU) {
+         null !== this.get(UU) && (this.pos = null, this.view = null)
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3822-L3827` → after: `L4245-L4254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4245-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4245-L4254) · [Before (L3822-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3822-L3827)

```diff
-     function fj() {
-       try {
-         return (new Date).getTimezoneOffset()
-       } catch (tV) {
-         return
-       }
+     function XV(UU, oU, yU, qU) {
+       return "noFuel" === oU && qU && !Wo(ao[UU]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === oU && !0 === (null === yU || void 0 === yU ? void 0 : yU.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === oU && !0 === (null === yU || … [truncated]
+         const yU = ao[UU];
+         if ("noFuel" === oU && void 0 !== yU.fuels) return Wo(yU) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
+         if (yU.mobFarm && ("noInput" === oU || "badInput" === oU)) return `buildAFactory2Game:machineStatus_${oU}MobFarm`;
+         if ("outputFull" === oU && (void 0 !== yU.table || yU.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
+         if ("notTaught" === oU && vo(yU)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
+         if (void 0 !== yU.cryoMade && ("noInput" === oU || "noOutlet" === oU || "fluidFull" === oU)) return `buildAFactory2Game:machineStatus_${oU}Mixer`;
+         return `buildAFactory2Game:machineStatus_${oU}`
+       }(UU, oU)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3829-L3936` → after: `L4256-L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4256-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4256-L4281) · [Before (L3829-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3829-L3936)

```diff
-     const Ij = {
-         flags: ZV,
-         surveys: SX
-       },
-       Sj = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
-       gj = VV => `${VV}_cookie_identity_change_pending`,
-       jj = VV => {
-         let XV = "",
-           PV = 0;
-         for (const tV of VV) {
-           const VV = encodeURIComponent(JSON.stringify(tV).slice(1, -1)).length;
-           if (PV + VV > 1e3) break;
-           XV += tV, PV += VV
-         }
-         return XV
-       },
- ... (92 more removed lines; see GitHub link above)
+ 
+     function EV(UU, oU) {
+       return "noInput" === UU && null !== oU && void 0 !== oU && oU.input && oU.inputShort ? {
+         input: oU.input,
+         short: oU.inputShort
+       } : null
+     }
+ 
+     function WV(UU) {
+       return nR(UU) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== UU.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
+     }
+ 
+     function cV(UU) {
+       const oU = (0, BU.Pe)(UU);
+       return `Baf2Pane Baf2Pane${oU.charAt(0).toUpperCase()}${oU.slice(1)}`
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3938-L3941` → after: `L4283-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4283-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4283-L4289) · [Before (L3938-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3938-L3941)

```diff
-       }
-       _mergeCrossTabFeatureFlagProperties(VV, XV, PV) {
-         let tV = !1;
-         return cj.forEach((PV => {
+       }), [UU, ...oU]), yU
+     }
+ 
+     function fV(UU, oU, yU, qU) {
+       const RU = ao[UU],
+         DU = oU && RU.couplable ? bo(RU, yU) : RU,
+         VU = null !== qU && uo(DU) ? function(UU, oU) {
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3943-L3984` → after: `L4291-L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4291-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4291-L4295) · [Before (L3943-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3943-L3984)

```diff
-           const fV = null === (pV = ug(PV)) || void 0 === pV ? void 0 : pV.storageGroup;
-           if (XV === Zj && this._splitStorage && fV || XV !== Zj && fV !== XV) return;
-           const IV = PV in VV,
-             SV = this._mergePendingCrossTabFeatureFlagChanges(PV, IV ? VV[PV] : void 0),
-             gV = this._pendingCrossTabFeatureFlagChanges.has(PV) ? PV in this.props : IV;
-           gV === PV in this.props && Tj(SV, this.props[PV]) || (gV ? this._setProp(PV, SV, !1) : this._deleteProp(PV, !1), tV = !0)
-         })), tV && PV && this._crossTabFeatureFlagHandlers.forEach((VV => VV())), tV
-       }
-       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
-         if (!this._splitStorageEligible) return !1;
-         try {
-           this._crossTabFeatureFlagIdentityMismatch = !1;
-           const VV = kS._get(this._name),
-             XV = this._slotWriteState(Zj);
-           let PV, tV = !1,
-             pV = !1;
- ... (26 more removed lines; see GitHub link above)
+           return null !== (yU = null !== oU && uo(UU) ? fo[oU] : void 0) && void 0 !== yU ? yU : UU.opMs
+         }(DU, Uy(qU)) : DU.opMs;
+       return VU === DU.opMs ? DU : {
+         ...DU,
+         opMs: VU
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L3986-L4053` → after: `L4297-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4297-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4297-L4343) · [Before (L3986-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L3986-L4053)

```diff
-       _markAllCrossTabFeatureFlagChangesPending() {
-         cj.forEach((VV => this._pendingCrossTabFeatureFlagChanges.set(VV, !0)))
-       }
-       _markLoadedCrossTabFeatureFlagChangesPending() {
-         if (this._splitStorageEligible) try {
-           const VV = kS._get(this._name),
-             XV = wj(VV);
-           this._slotWriteState(Zj).storageValue = VV, cj.forEach((VV => {
-             var PV;
-             const tV = this._splitStorage ? null === (PV = ug(VV)) || void 0 === PV ? void 0 : PV.storageGroup : void 0,
-               pV = tV ? kS._get(this._groupEntryName(tV)) : null;
-             if (tV) {
-               const VV = this._slotWriteState(tV);
-               VV.storageValue = pV, VV.persisted = !FP(pV)
-             }
-             const fV = tV && !FP(pV) ? wj(pV) : XV;
- ... (52 more removed lines; see GitHub link above)
+     }
+ 
+     function Uk(UU) {
+       let {
+         running: oU,
+         opMs: yU,
+         opLeftMs: qU,
+         updateCount: RU
+       } = UU;
+       return (0, kD.jsx)("div", {
+         className: ZR()("Baf2MachineProgress", {
+           Running: oU
+         }),
+         children: (0, kD.jsx)("div", {
+           className: "Baf2MachineProgressFill",
+           style: {
+ ... (31 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4055-L4056` → after: `L4345-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4345-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4345-L4355) · [Before (L4055-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4055-L4056)

```diff
-         }
-         IV.size ? this._setCrossTabFeatureFlagChangesPending(VV, IV) : this._pendingCrossTabFeatureFlagChanges.delete(VV)
+         }, RU)
+       })
+     }
+ 
+     function qk(UU, oU, yU) {
+       let [qU, RU] = yU;
+       const DU = 1 !== qU ? hR(oU) : null;
+       return {
+         amount: qU,
+         have: RU,
+         item: UU(DU || (0, IR.b)(oU))
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4058` → after: `L4357-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4357-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4357-L4374) · [Before (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4058)

```diff
-       _saveDebounceMs() {
+     }
+ 
+     function Rk(UU) {
+       return uo(UU) ? "buildAFactory2Game:machineBarMining" : Xo(UU) ? "buildAFactory2Game:machineBarCutting" : void 0 !== UU.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
+     }
+ 
+     function Dk(UU) {
+       var oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU, FU;
+       let {
+         kind: eU,
+         LD: lU,
+         store: sU,
+         power: rU,
+         renderSlot: aU
+       } = UU;
+       const {
+ ... (2 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4060-L4199` → after: `L4376-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4376-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4376-L4485) · [Before (L4060-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4060-L4199)

```diff
-         const XV = null === (VV = this._config) || void 0 === VV ? void 0 : VV.persistence_save_debounce_ms;
-         return rP(XV) && XV > 0 ? XV : 0
-       }
-       _rememberCurrentCookieProperties(VV) {
-         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
-           if (VV) try {
-             const XV = sS(VV, this._config.cookie_persisted_properties || []),
-               PV = US(XV, this._config.cookie_persisted_properties || []),
-               tV = JSON.stringify(XV) + "|" + JSON.stringify(PV),
-               pV = cS._get(this._name) || void 0;
-             pV && lS(this._name, pV) === tV && (this._lastSeenCookiePropertiesFingerprint = tV, this._lastSeenMainCookieValue = pV)
-           } catch (VV) {} else try {
-             const VV = cS._get(this._name) || void 0;
-             this._lastSeenCookiePropertiesFingerprint = VV ? lS(this._name, VV) : void 0, this._lastSeenMainCookieValue = VV
-           } catch (VV) {}
-       }
- ... (124 more removed lines; see GitHub link above)
+         const RU = null === oU ? void 0 : co[oU];
+         return Math.max(null !== (qU = null !== RU && void 0 !== RU ? RU : yU) && void 0 !== qU ? qU : 0, UU.opMs)
+       }(AU, null !== (PU = null === JU || void 0 === JU ? void 0 : JU.burning) && void 0 !== PU ? PU : null, uU), EU = null !== (pU = null === JU || void 0 === JU ? void 0 : JU.fuelKeep) && void 0 !== pU ? pU : null, WU = null === HU ? null : XV(eU, HU, JU, jU), cU = null === HU  … [truncated]
+       return (0, kD.jsxs)("div", {
+         className: "Baf2MachinePane",
+         children: [(0, kD.jsxs)("div", {
+           className: "Baf2MachineMain",
+           children: [(0, kD.jsx)("div", {
+             className: "InvenLeftSideHeader SmallTextBold",
+             children: OU((0, IR.b)(eU))
+           }), NU && (0, kD.jsxs)("div", {
+             className: "Baf2MachineDug SmallTextBold",
+             children: [OU("Tree Cutter" === eU ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, kD.jsx)("span", {
+               className: "Baf2MachineDugIcon",
+               children: (0, kD.jsx)(mR.d, {
+                 itemName: NU.item,
+ ... (94 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4201-L4212` → after: `L4487-L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4487-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4487-L4581) · [Before (L4201-L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4201-L4212)

```diff
-               } catch (VV) {
-                 kS._error(VV)
-               }
-               return gV
-             },
-             _remove(VV, XV) {
-               try {
-                 null == yX || yX.localStorage.removeItem(VV), cS._remove(VV, XV), cS._remove(wS(VV), XV)
-               } catch (VV) {
-                 kS._error(VV)
-               }
-             }
+               })
+             })]
+           }), dU && null !== EU && (0, kD.jsxs)("div", {
+             className: "Baf2FuelLine SmallTextLight",
+             children: [(0, kD.jsx)(pR.c, {
+               name: "arrows-rotate"
+             }), OU(Xo(AU) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
+               amount: String(EU)
+             })]
+           }), (jU || SU) && (0, kD.jsxs)("div", {
+             className: "Baf2FuelLine SmallTextLight",
+             children: [(0, kD.jsx)(pR.c, {
+               name: "fire"
+             }), OU(jU ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
+           }), GU.couplable && (0, kD.jsx)(OV, {
+             kind: eU,
+ ... (79 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4214-L4224` → after: `L4583-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4583-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4583-L4585) · [Before (L4214-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4214-L4224)

```diff
-         }(VV.cookie_persisted_properties || [], VV.cookieWinsOnConflict, (() => !!this._disabled));
-         let PV, tV = !1,
-           pV = !1;
-         const fV = VV.persistence.toLowerCase();
-         return "localstorage" === fV && kS._is_supported() ? (PV = kS, pV = !0) : "localstorage+cookie" === fV && XV._is_supported() ? (PV = XV, pV = !0, tV = !0) : "sessionstorage" === fV && KS._is_supported() ? PV = KS : "memory" === fV ? PV = OS : "cookie" === fV && cS._is_sup … [truncated]
-       }
-       _groupEntryName(VV) {
-         return `${this._name}__${VV}`
-       }
-       _resolveSplitStorage(VV) {
-         return this._splitStorageEligible && !!VV.split_storage
+         },
+         quickMoveRange: VU.length > 0 ? [Math.min(...VU), Math.max(...VU) + 1] : [0, 0],
+         className: cV(UU)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4226-L4272` → after: `L4587-L4616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4587-L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4587-L4616) · [Before (L4226-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4226-L4272)

```diff
-       properties() {
-         const VV = {};
-         return GI(this.props, ((XV, PV) => {
-           const tV = ug(PV);
-           if (!tV || "event" === tV.exposure) {
-             var pV;
-             if (null == tV || null === (pV = tV.shouldSkipFromEventProperties) || void 0 === pV ? void 0 : pV.call(tV, XV)) return;
-             VV[PV] = XV
-           }
-         })), VV
-       }
-       load() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this._disabled && !VV) return;
-         const XV = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
-           PV = XV ? kS._parse(this._name) : null;
- ... (31 more removed lines; see GitHub link above)
+     }
+     const kk = "Assembler";
+ 
+     function Mk(UU) {
+       var oU, yU, qU, RU, DU, VU, kU, MU, ZU;
+       let {
+         LD: nU,
+         store: TU,
+         renderSlot: hU
+       } = UU;
+       const {
+         t: PU
+       } = (0, PR.J)(), pU = iV(TU, nU), mU = null !== (oU = null === pU || void 0 === pU ? void 0 : pU.tier) && void 0 !== oU ? oU : 1, CU = null !== (yU = null === pU || void 0 === pU ? void 0 : pU.taught) && void 0 !== yU ? yU : null, wU = Io(kk, {
+         coupled: !1,
+         taught: CU
+       }), KU = null !== (qU = wU.bench) && void 0 !== qU ? qU : null, FU = null !== (RU = null === pU || void 0 === pU ? void 0 : pU.status) && void 0 !== RU ? RU : null, eU = null !== (DU = null === pU || void 0 === pU ? void 0 : pU.power) && void 0 !== DU ? DU : null, lU = null … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4274-L4595` → after: `L4618-L4692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4618-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4618-L4692) · [Before (L4274-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4274-L4595)

```diff
-             }))
-           }
-         }
-         KS._get(gj(this._name)) && (this._cookieIdentityChangePending = !0)
-       }
-       _loadGroupEntries() {
-         for (const VV of ag) {
-           const XV = kS._parse(this._groupEntryName(VV));
-           if (XV && !CP(XV)) {
-             const PV = this._slotWriteState(VV);
-             PV.persisted = !0, this._mainCarriesGroupKey(VV) || (PV.fingerprint = this._entryFingerprint(XV, VV)), this._groupEntryIsStale(VV, XV) || JI(this.props, XV)
-           }
-         }
-       }
-       _mainCarriesGroupKey(VV) {
-         return Object.keys(this.props).some((XV => {
- ... (306 more removed lines; see GitHub link above)
+             }), (null === pU || void 0 === pU ? void 0 : pU.taughtName) && (0, kD.jsx)(CR.c, {
+               text: pU.taughtName
+             }), KU.outputAmount > 1 && (0, kD.jsxs)("span", {
+               children: ["\xd7", KU.outputAmount]
+             })]
+           }), !KU && (0, kD.jsx)("div", {
+             className: "Baf2BenchMakes Untaught SmallTextBold",
+             children: PU("buildAFactory2Game:benchTeachHint")
+           }), (0, kD.jsxs)("div", {
+             className: "Baf2MachineRow",
+             children: [(0, kD.jsx)("div", {
+               className: "Baf2BenchInputs",
+               children: (null !== (kU = wU.inputSlots) && void 0 !== kU ? kU : []).map(((UU, oU) => {
+                 const yU = null === KU || void 0 === KU ? void 0 : KU.inputs[oU];
+                 return (0, kD.jsxs)("div", {
+                   className: ZR()("Baf2BenchInput", {
+ ... (59 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4598` → after: `L4695-L4696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4695-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4695-L4696) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4598)

```diff
-       let XV = !0;
+       var oU;
+       const yU = null !== (oU = ao[kk].inputSlots) && void 0 !== oU ? oU : [];
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4600-L4606` → after: `L4698-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4698-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4698-L4710) · [Before (L4600-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4600-L4606)

```diff
-         dispose() {
-           if (XV) {
-             XV = !1;
-             const PV = VV();
-             PV && YP(PV.then) && PV.then(void 0, (() => {}))
-           }
-         }
+         render: oU => {
+           let {
+             LD: yU,
+             renderSlot: qU
+           } = oU;
+           return (0, kD.jsx)(Mk, {
+             LD: yU,
+             store: UU,
+             renderSlot: qU
+           })
+         },
+         quickMoveRange: [Math.min(...yU), Math.max(...yU) + 1],
+         className: cV(kk)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4609-L4630` → after: `L4713-L4738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4713-L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4713-L4738) · [Before (L4609-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4609-L4630)

```diff
-     const uj = "product tour shown",
-       vj = "$product_tour_last_seen_date",
-       Dj = "$product_tour_type",
-       Bj = hI("[RateLimiter]");
-     var Qj = class {
-       constructor(VV) {
-         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = VV => {
-           const XV = VV.text;
-           if (XV && XV.length) try {
-             (JSON.parse(XV).quota_limited || []).forEach((VV => {
-               Bj.info(`${VV||"events"} is quota limited.`), this.serverLimits[VV] = (new Date).getTime() + 6e4
-             }))
-           } catch (VV) {
-             return void Bj.warn(`could not rate limit - continuing. Error: "${null==VV?void 0:VV.message}"`, {
-               text: XV
-             })
- ... (6 more removed lines; see GitHub link above)
+     var nk = yU(99),
+       Tk = yU(1369),
+       hk = yU(3363);
+     const Pk = 600,
+       pk = .5,
+       mk = 4,
+       Ck = 1200,
+       wk = 140,
+       Kk = 100,
+       Fk = 32,
+       ek = 16,
+       lk = 100.5,
+       sk = 90,
+       rk = 1.5,
+       ak = 50;
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4632-L4634` → after: `L4740-L4754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4740-L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4740-L4754) · [Before (L4632-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4632-L4634)

```diff
-       get captureEventsBurstLimit() {
-         var VV;
-         return Math.max((null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
+     }
+     const Jk = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 1, 0],
+       [0, -1, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function Gk(UU) {
+       const oU = Math.ceil(60 * UU / Kk);
+       return {
+         fuel: Math.max(Fk, oU),
+         waste: Math.max(ek, oU)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4636-L4693` → after: `L4756-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4756-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4756-L4812) · [Before (L4636-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4636-L4693)

```diff
-       clientRateLimitContext() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         var XV, PV, tV;
-         const {
-           captureEventsBurstLimit: pV,
-           captureEventsPerSecond: fV
-         } = this, IV = (new Date).getTime(), SV = null !== (XV = null === (PV = this.instance.persistence) || void 0 === PV ? void 0 : PV.get_property("$capture_rate_limit")) && void 0 !== XV ? XV : {
-           tokens: pV,
-           last: IV
-         };
-         SV.tokens += (IV - SV.last) / 1e3 * fV, SV.last = IV, SV.tokens > pV && (SV.tokens = pV);
-         const gV = 1 > SV.tokens;
-         if (gV || VV || (SV.tokens = Math.max(0, SV.tokens - 1)), gV && !VV) {
-           const VV = (rP(SV.dropped) ? SV.dropped : 0) + 1;
-           SV.dropped = VV, !this.lastEventRateLimited && this._captureWarning(VV) && (SV.dropped = 0)
-         }
- ... (42 more removed lines; see GitHub link above)
+     }
+ 
+     function Yk(UU, oU, yU) {
+       const [qU, RU, DU] = [UU - 2, oU - 2, yU - 2];
+       return 2 * (qU * RU + RU * DU + DU * qU) * wk
+     }
+ 
+     function Qk(UU, oU, yU) {
+       return Math.max(0, UU - 2) * Math.max(0, oU - 2) * Math.max(0, yU - 2)
+     }
+ 
+     function Ak(UU, oU) {
+       const [yU, qU, RU] = UU, DU = yU * qU * RU, VU = new Float32Array(DU);
+       let kU = 0,
+         MU = 0,
+         ZU = 0,
+ ... (41 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4695-L4700` → after: `L4814-L4922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4814-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4814-L4922) · [Before (L4695-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4695-L4700)

```diff
-       _loadRemoteConfigJSON(VV) {
-         this._instance._send_request({
-           method: "GET",
-           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
-           callback: VV
-         })
+     }
+     const Hk = 0,
+       bk = 1,
+       xk = 6,
+       Nk = 7,
+       zk = 8;
+ 
+     function vk(UU, oU) {
+       const [yU, qU, RU] = UU, DU = new Uint8Array(yU * qU * RU), VU = (UU, DU, VU) => UU < 0 || UU >= yU || DU < 0 || DU >= qU || VU < 0 || VU >= RU ? 0 : oU[(DU * RU + VU) * yU + UU];
+       for (let kU = 0; kU < qU; kU++)
+         for (let UU = 0; UU < RU; UU++)
+           for (let qU = 0; qU < yU; qU++) {
+             const MU = (kU * RU + UU) * yU + qU,
+               ZU = oU[MU];
+             if (1 === ZU) {
+               let oU = 0;
+ ... (93 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4702-L4714` → after: `L4924-L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4924-L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4924-L4931) · [Before (L4702-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4702-L4714)

```diff
-       load() {
-         try {
-           if (this.remoteConfig) return oj.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
-           if (this._instance._shouldDisableFlags()) return void oj.warn("Remote config is disabled. Falling back to local config.");
-           this._loadRemoteConfigJs((VV => {
-             if (!VV) return oj.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((VV => {
-               this._onRemoteConfig(VV.json, VV)
-             }));
-             this._onRemoteConfig(VV)
-           }))
-         } catch (tV) {
-           oj.error("Error loading remote config", tV), this._onRemoteConfig()
-         }
+     }
+ 
+     function Wk(UU) {
+       const [oU, yU, qU] = UU.baf2RxStats;
+       return {
+         fuelHeat: oU,
+         cooling: yU * (UU.baf2RxCryo ? Math.max(1, Ik(UU.baf2RxWater / 100)) : 1),
+         size: qU
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4716-L4733` → after: `L4933-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4933-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4933-L4973) · [Before (L4716-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4716-L4733)

```diff
-       _onRemoteConfig(VV, XV) {
-         !VV && XV && (0 === XV.statusCode ? XV.error || oj.warn("Failed to fetch remote config from PostHog.") : oj.error("Failed to fetch remote config from PostHog."));
-         try {
-           this._instance._onRemoteConfig(VV ? {
-             ok: !0,
-             config: VV
-           } : {
-             ok: !1
-           })
-         } catch (VV) {
-           oj.error("Error applying remote config", VV)
-         }
-         if (!1 !== (null == VV ? void 0 : VV.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
-           var PV;
-           null === (PV = this._instance.featureFlags) || void 0 === PV || PV.ensureFlagsLoaded()
-         } catch (VV) {
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function ck(UU) {
+       var oU;
+       const yU = "idle" === UU.baf2RxState || "running" === UU.baf2RxState && UU.baf2RxHeat <= lk || "scram" === UU.baf2RxState && UU.baf2RxHeat < ak;
+       if (0 === (UU.baf2RxFlags & IU) || !UU.baf2RxFormed || !yU) return null;
+       const {
+         fuelHeat: qU,
+         cooling: RU,
+         size: DU
+       } = Wk(UU), VU = Math.min(qU, RU, DU), kU = tk({
+         fuelHeat: qU,
+         cooling: RU,
+         size: DU
+       }), MU = "cooling" === kU && !0 === UU.baf2RxCryoOpen && !UU.baf2RxCryo, ZU = null !== (oU = UU.baf2RxCells) && void 0 !== oU ? oU : "", nU = ("fuel" === kU || "cooling" === kU && !0 === UU.baf2RxCryo) && ZU.length > 0 && !ZU.includes(String(0)), TU = MU ? "Cryo" : "scram"  … [truncated]
+       return VU < 12e3 ? {
+ ... (25 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4735-L4747` → after: `L4975-L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4975-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4975-L4980) · [Before (L4735-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4735-L4747)

```diff
-     };
-     var qj = Uint8Array,
-       Gj = Uint16Array,
-       Jj = Uint32Array,
-       Nj = new qj([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
-       Rj = new qj([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
-       Mj = new qj([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       Aj = function(VV, XV) {
-         for (var PV = new Gj(31), tV = 0; 31 > tV; ++tV) PV[tV] = XV += 1 << VV[tV - 1];
-         var pV = new Jj(PV[30]);
-         for (tV = 1; 30 > tV; ++tV)
-           for (var fV = PV[tV]; PV[tV + 1] > fV; ++fV) pV[fV] = fV - PV[tV] << 5 | tV;
-         return [PV, pV]
+     }
+     const yM = {
+       frame: {
+         size: .4,
+         colour: [.2, .24, .32],
+         alpha: .55
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4749-L4768` → after: `L4982-L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4982-L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4982-L4985) · [Before (L4749-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4749-L4768)

```diff
-       yj = Aj(Nj, 2),
-       xj = yj[1];
-     yj[0][28] = 258, xj[258] = 28;
-     for (var Hj = Aj(Rj, 0)[1], mj = new Gj(32768), VZ = 0; 32768 > VZ; ++VZ) {
-       var XZ = (43690 & VZ) >>> 1 | (21845 & VZ) << 1;
-       mj[VZ] = ((65280 & (XZ = (61680 & (XZ = (52428 & XZ) >>> 2 | (13107 & XZ) << 2)) >>> 4 | (3855 & XZ) << 4)) >>> 8 | (255 & XZ) << 8) >>> 1
-     }
-     var PZ = function(VV, XV, PV) {
-         for (var tV = VV.length, pV = 0, fV = new Gj(XV); tV > pV; ++pV) ++fV[VV[pV] - 1];
-         var IV, SV = new Gj(XV);
-         for (pV = 0; XV > pV; ++pV) SV[pV] = SV[pV - 1] + fV[pV - 1] << 1;
-         if (PV) {
-           IV = new Gj(1 << XV);
-           var gV = 15 - XV;
-           for (pV = 0; tV > pV; ++pV)
-             if (VV[pV])
- ... (4 more removed lines; see GitHub link above)
+       casing: {
+         size: .4,
+         colour: [.9, .94, 1],
+         alpha: .55
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4770-L4780` → after: `L4987-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4987-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4987-L4990) · [Before (L4770-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4770-L4780)

```diff
-       tZ = new qj(288);
-     for (VZ = 0; 144 > VZ; ++VZ) tZ[VZ] = 8;
-     for (VZ = 144; 256 > VZ; ++VZ) tZ[VZ] = 9;
-     for (VZ = 256; 280 > VZ; ++VZ) tZ[VZ] = 7;
-     for (VZ = 280; 288 > VZ; ++VZ) tZ[VZ] = 8;
-     var pZ = new qj(32);
-     for (VZ = 0; 32 > VZ; ++VZ) pZ[VZ] = 5;
-     var fZ = PZ(tZ, 9, 0),
-       IZ = PZ(pZ, 5, 0),
-       SZ = function(VV) {
-         return (VV / 8 | 0) + (7 & VV && 1)
+       cell: {
+         size: .35,
+         colour: [1, .82, .3],
+         alpha: .55
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4782-L4785` → after: `L4992-L4995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4992-L4995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4992-L4995) · [Before (L4782-L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4782-L4785)

```diff
-       gZ = function(VV, XV, PV) {
-         (null == XV || 0 > XV) && (XV = 0), (null == PV || PV > VV.length) && (PV = VV.length);
-         var tV = new(VV instanceof Gj ? Gj : VV instanceof Jj ? Jj : qj)(PV - XV);
-         return tV.set(VV.subarray(XV, PV)), tV
+       rod: {
+         size: .3,
+         colour: [.71, 1, .23],
+         alpha: .55
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4787-L4789` → after: `L4997-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L4997-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L4997-L5000) · [Before (L4787-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4787-L4789)

```diff
-       jZ = function(VV, XV, PV) {
-         var tV = XV / 8 | 0;
-         VV[tV] |= PV <<= 7 & XV, VV[tV + 1] |= PV >>> 8
+       channel: {
+         size: .3,
+         colour: [.25, .82, .94],
+         alpha: .55
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4791-L4793` → after: `L5002-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5002-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5002-L5005) · [Before (L4791-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4791-L4793)

```diff
-       ZZ = function(VV, XV, PV) {
-         var tV = XV / 8 | 0;
-         VV[tV] |= PV <<= 7 & XV, VV[tV + 1] |= PV >>> 8, VV[tV + 2] |= PV >>> 16
+       graphite: {
+         size: .3,
+         colour: [.12, .12, .14],
+         alpha: .6
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4795-L4811` → after: `L5007-L5103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5007-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5007-L5103) · [Before (L4795-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4795-L4811)

```diff
-       cZ = function(VV, XV) {
-         for (var PV = [], tV = 0; VV.length > tV; ++tV) VV[tV] && PV.push({
-           s: tV,
-           f: VV[tV]
-         });
-         var pV = PV.length,
-           fV = PV.slice();
-         if (!pV) return [new qj(0), 0];
-         if (1 == pV) {
-           var IV = new qj(PV[0].s + 1);
-           return IV[PV[0].s] = 1, [IV, 1]
-         }
-         PV.sort((function(VV, XV) {
-           return VV.f - XV.f
-         })), PV.push({
-           s: -1,
- ... (1 more removed lines; see GitHub link above)
+       wrong: {
+         size: 1.04,
+         colour: [1, .22, .18],
+         alpha: .35
+       }
+     };
+ 
+     function qM(UU) {
+       return RM[UU]
+     }
+     const RM = {
+       "Reactor Frame": "frame",
+       "Reactor Glass": "casing",
+       "Battery Cell": "cell",
+       "Fuel Rod": "rod",
+       "Coolant Channel": "channel",
+ ... (81 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4813-L4827` → after: `L5105-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5105-L5106) · [Before (L4813-L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4813-L4827)

```diff
-         var SV = PV[0],
-           gV = PV[1],
-           jV = 0,
-           ZV = 1,
-           cV = 2;
-         for (PV[0] = {
-             s: -1,
-             f: SV.f + gV.f,
-             l: SV,
-             r: gV
-           }; ZV != pV - 1;) SV = PV[PV[cV].f > PV[jV].f ? jV++ : cV++], gV = PV[jV != ZV && PV[cV].f > PV[jV].f ? jV++ : cV++], PV[ZV++] = {
-           s: -1,
-           f: SV.f + gV.f,
-           l: SV,
-           r: gV
+         if (0 === RU.lasers || "noLasers" === oU.state) return {
+           key: `${nM}lookColNoLasers`
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4829-L4843` → after: `L5108-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5108-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5108-L5118) · [Before (L4829-L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4829-L4843)

```diff
-         var bV = fV[0].s;
-         for (tV = 1; pV > tV; ++tV) fV[tV].s > bV && (bV = fV[tV].s);
-         var kV = new Gj(bV + 1),
-           LV = bZ(PV[ZV - 1], kV, 0);
-         if (LV > XV) {
-           tV = 0;
-           var TV = 0,
-             wV = LV - XV,
-             nV = 1 << wV;
-           for (fV.sort((function(VV, XV) {
-               return kV[XV.s] - kV[VV.s] || VV.f - XV.f
-             })); pV > tV; ++tV) {
-             var eV = fV[tV].s;
-             if (XV >= kV[eV]) break;
-             TV += nV - (1 << LV - kV[eV]), kV[eV] = XV
+         if (0 === RU.live) return {
+           key: `${nM}lookColOff_blocked`
+         };
+         if (!(oU.on && RU.live > 0) && ("running" !== (qU = oU.state) && "slowed" !== qU)) return {
+           key: `${nM}lookColOff_${oU.state}`
+         };
+         if (RU.live < RU.lasers) return {
+           key: `${nM}lookColLasersSome`,
+           params: {
+             lasers: String(RU.lasers),
+             live: String(RU.live)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4845-L4847` → after: `L5120-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5120-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5120-L5127) · [Before (L4845-L4847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4845-L4847)

```diff
-           for (TV >>>= wV; TV > 0;) {
-             var sV = fV[tV].s;
-             XV > kV[sV] ? TV -= 1 << XV - kV[sV]++ - 1 : ++tV
+         };
+         const DU = oU.open.filter(Boolean).length;
+         return DU < 4 ? {
+           key: `${nM}lookColLasersSpots`,
+           params: {
+             live: String(RU.live),
+             spots: String(DU),
+             time: hM(RU.live)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4849-L4851` → after: `L5129-L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5129-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5129-L5133) · [Before (L4849-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4849-L4851)

```diff
-           for (; tV >= 0 && TV; --tV) {
-             var YV = fV[tV].s;
-             kV[YV] == XV && (--kV[YV], ++TV)
+         } : {
+           key: `${nM}lookColLasers`,
+           params: {
+             live: String(RU.live),
+             time: hM(RU.live)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4855-L4905` → after: `L5136-L5144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5136-L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5136-L5144) · [Before (L4855-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4855-L4905)

```diff
-         return [new qj(kV), LV]
-       },
-       bZ = function(VV, XV, PV) {
-         return -1 == VV.s ? Math.max(bZ(VV.l, XV, PV + 1), bZ(VV.r, XV, PV + 1)) : XV[VV.s] = PV
-       },
-       kZ = function(VV) {
-         for (var XV = VV.length; XV && !VV[--XV];);
-         for (var PV = new Gj(++XV), tV = 0, pV = VV[0], fV = 1, IV = function(VV) {
-             PV[tV++] = VV
-           }, SV = 1; XV >= SV; ++SV)
-           if (VV[SV] == pV && SV != XV) ++fV;
-           else {
-             if (!pV && fV > 2) {
-               for (; fV > 138; fV -= 138) IV(32754);
-               fV > 2 && (IV(fV > 10 ? fV - 11 << 5 | 28690 : fV - 3 << 5 | 12305), fV = 0)
-             } else if (fV > 3) {
- ... (35 more removed lines; see GitHub link above)
+       }
+       var qU;
+       if (!Dq(oU)) return null;
+       const RU = function(UU, oU) {
+         for (const yU of UU) {
+           const UU = Zq(yU.focus, [oU[0], oU[1], oU[2]]);
+           if (UU && UU.SV === iy.LASER_D && yU.lasers[UU.dir]) return {
+             entry: yU,
+             dir: UU.dir
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4923-L4926` → after: `L5147-L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5147-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5147-L5150) · [Before (L4923-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4923-L4926)

```diff
-         return VV
-       }()),
-       sZ = function(VV, XV, PV) {
-         for (; PV; ++XV) VV[XV] = PV, PV >>>= 8
+         return null
+       }(UU, yU);
+       if (!RU) return {
+         key: `${nM}lookLaserNoCollider`
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L4928-L5052` → after: `L5152-L5203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5152-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5152-L5203) · [Before (L4928-L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L4928-L5052)

```diff
-     const YZ = !!PP || !!XP,
-       UZ = new WeakMap,
-       CZ = "text/plain";
-     let lZ = 0,
-       EZ = !1;
-     const OZ = (VV, XV) => {
-         const [PV, tV] = VV.split("#"), [pV, fV] = PV.split("?");
-         if (!fV) return VV;
-         const IV = fV.split("&").filter((VV => VV.split("=")[0] !== XV)).join("&");
-         return `${pV}${IV?`?${IV}`:""}${tV?`#${tV}`:""}`
-       },
-       FZ = function(VV, XV) {
-         let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         var tV;
-         const [pV, fV] = VV.split("?"), IV = sp({}, XV), SV = null !== (tV = null == fV ? void 0 : fV.split("&").map((VV => {
-           var XV;
- ... (109 more removed lines; see GitHub link above)
+       const {
+         entry: DU,
+         dir: VU
+       } = RU;
+       return DU.open[VU] ? DU.live[VU] ? {
+         key: DU.on ? `${nM}lookLaserFiring` : `${nM}lookLaserReady`
+       } : {
+         key: `${nM}lookLaserBlocked`
+       } : {
+         key: `${nM}lookLaserClosed`
+       }
+     }
+ 
+     function mM(UU, oU) {
+       const yU = [];
+       for (let qU = 1; qU < iy.LASER_D; qU++) UU & 1 << oU * (iy.LASER_D - 1) + qU - 1 && yU.push(qU);
+ ... (36 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5054-L5062` → after: `L5205-L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5205-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5205-L5206) · [Before (L5054-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5054-L5062)

```diff
-             return gZ(PV, 0, tV)
-           }(og(XV)), {
-             mtime: 0
-           });
-           return {
-             contentType: CZ,
-             body: VV.buffer.slice(VV.byteOffset, VV.byteOffset + VV.byteLength),
-             estimatedSize: VV.byteLength
-           }
+           },
+           hint: yU
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5064-L5073` → after: `L5208-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5208-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5208-L5237) · [Before (L5064-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5064-L5073)

```diff
-         if (PV === sj.Base64) {
-           const VV = function(VV) {
-               return VV ? btoa(encodeURIComponent(VV).replace(/%([0-9A-F]{2})/g, ((VV, XV) => String.fromCharCode(parseInt(XV, 16))))) : VV
-             }(og(XV)),
-             PV = (VV => "data=" + encodeURIComponent("string" == typeof VV ? VV : og(VV)))(VV);
-           return {
-             contentType: "application/x-www-form-urlencoded",
-             body: PV,
-             estimatedSize: new Blob([PV]).size
-           }
+       }))
+     }
+ 
+     function KM(UU) {
+       var oU;
+       return "noPower" === UU.baf2ColState && UU.baf2ColRxState ? Ek({
+         baf2RxState: UU.baf2ColRxState,
+         baf2RxFlags: 0,
+         baf2RxHeat: null !== (oU = UU.baf2ColRxHeat) && void 0 !== oU ? oU : 0
+       }) : null
+     }
+ 
+     function FM(UU) {
+       const oU = Zo(UU.baf2ColSpots).filter(Boolean).length,
+         yU = Zo(UU.baf2ColLive);
+       let qU = 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5075-L5079` → after: `L5239-L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5239-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5239-L5242) · [Before (L5075-L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5075-L5079)

```diff
-         const tV = og(XV);
-         return {
-           contentType: "application/json",
-           body: tV,
-           estimatedSize: new Blob([tV]).size
+       } : {
+         key: `${nM}colSub`,
+         params: {
+           lasers: String(qU)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5415-L5426` → after: `L5245-L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5245-L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5245-L5255) · [Before (L5415-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5415-L5426)

```diff
-       enable() {
-         this._isPaused = !1, this._setFlushTimeout()
-       }
-       _setFlushTimeout() {
-         this._isPaused || (this._flushTimeout = setTimeout((() => {
-           this._clearFlushTimeout(), this._flush()
-         }), this._flushTimeoutMs))
-       }
-       _flush() {
-         if (this._queue.length > 0) {
-           const VV = this._formatQueue();
-           for (const XV in VV) this._sendRequestSafely(VV[XV])
+     }
+ 
+     function eM(UU) {
+       const oU = KM(UU);
+       if ("idle" === UU.baf2ColRxState && oU) return {
+         key: `${nM}colState_noPowerIdle`
+       };
+       if (oU) return {
+         key: `${nM}colState_noPowerReactor`,
+         keys: {
+           state: oU.label
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5428-L5433` → after: `L5257-L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5257-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5257-L5277) · [Before (L5428-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5428-L5433)

```diff
-       }
-       _sendRequestSafely(VV, XV) {
-         try {
-           this._sendRequest(VV, XV)
-         } catch (VV) {
-           oI.error(VV)
+       };
+       if ("noInput" !== UU.baf2ColState) return {
+         key: `${nM}colState_${UU.baf2ColState}`
+       };
+       const yU = String(Math.max(0, iy.NOVA_SA - UU.baf2ColSa)),
+         qU = String(Math.max(0, iy.NOVA_GD - UU.baf2ColGd));
+       return "0" !== yU && "0" !== qU ? {
+         key: `${nM}colState_noInput`,
+         params: {
+           sa: yU,
+           gd: qU
+         }
+       } : "0" !== yU ? {
+         key: `${nM}colState_noStarAlloy`,
+         params: {
+           sa: yU
+ ... (5 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5436-L5437` → after: `L5282-L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5282-L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5282-L5302) · [Before (L5436-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5436-L5437)

```diff
-       _clearFlushTimeout() {
-         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
+     }
+ 
+     function lM(UU) {
+       return UU.baf2ColP < 0 ? `${nM}colNext` : function(UU) {
+         const oU = UU.baf2ColState;
+         return UU.baf2ColP >= 0 && ("blocked" === oU || "noLasers" === oU || "noPower" === oU)
+       }(UU) ? `${nM}colStalled` : null === sM(UU) ? `${nM}colMaking` : `${nM}colNovaIn`
+     }
+ 
+     function sM(UU) {
+       if (UU.baf2ColP < 0 || UU.baf2ColWant <= 0) return null;
+       const oU = UU.baf2ColFocusPerS * Math.min(1, UU.baf2ColDraw / UU.baf2ColWant);
+       return oU > 0 ? Math.max(0, iy.NOVA_FOCUS - UU.baf2ColP) / oU : null
+     }
+ 
+     function rM(UU, oU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5439-L5456` → after: `L5304-L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5304-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5304-L5321) · [Before (L5439-L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5439-L5456)

```diff
-       _formatQueue() {
-         const VV = {},
-           XV = {};
-         GI(this._queue, (PV => {
-           var tV;
-           const pV = PV,
-             fV = ((pV ? pV.batchKey : null) || pV.url) + (pV.batchGroup ? `:${pV.batchGroup}` : "");
-           lP(VV[fV]) && (VV[fV] = sp(sp({}, pV), {}, {
-             data: [],
-             callback: void 0,
-             fireCallbackOnDrop: void 0
-           }), XV[fV] = []), null === (tV = VV[fV].data) || void 0 === tV || tV.push(pV.data), pV.callback && XV[fV].push(pV.callback)
-         }));
-         for (const PV in XV) {
-           const tV = XV[PV];
-           tV.length && (VV[PV].callback = VV => {
- ... (2 more removed lines; see GitHub link above)
+       return []
+     }
+ 
+     function aM(UU, oU) {
+       const yU = {
+         free: [],
+         blocked: [],
+         gaps: [],
+         supports: []
+       };
+       for (let qU = 0; qU < 4; qU++) {
+         const RU = qU,
+           DU = Mq(UU.focus, RU, iy.LASER_D);
+         if (UU.lasers[qU] || !UU.open[qU] || !oU(DU)) continue;
+         const VU = [];
+         for (let yU = 1; yU < iy.LASER_D; yU++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5458` → after: `L5323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5323) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5458)

```diff
-         return this._queue = [], VV
+         yU.supports.push(...rM(DU, oU)), 0 === VU.length ? yU.free.push(DU) : (yU.blocked.push(DU), yU.gaps.push(...VU))
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5460-L5546` → after: `L5325-L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5325-L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5325-L5344) · [Before (L5460-L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5460-L5546)

```diff
-     };
-     const GZ = ["retriesPerformedSoFar"];
-     var JZ = class {
-         constructor(VV) {
-           this._instance = VV, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
-         }
-         resume() {
-           if (!lP(yX) && "onLine" in yX.navigator) {
-             if (this._areWeOnline = yX.navigator.onLine, this._onlineListener) return;
-             this._onlineListener = () => {
-               this._areWeOnline = !0, this._flush()
-             }, this._offlineListener = () => {
-               this._areWeOnline = !1
-             }, HI(yX, "online", this._onlineListener), HI(yX, "offline", this._offlineListener)
-           }
-         }
- ... (71 more removed lines; see GitHub link above)
+       return yU
+     }
+     const OM = iy.LASER_D - .25,
+       JM = 4,
+       GM = 2,
+       YM = 16;
+     const QM = {
+         colours: [
+           [90, 255, 60],
+           [30, 200, 40]
+         ],
+         alpha: .9,
+         size: [.07, .14],
+         life: [.8, 1.4],
+         power: [.2, .45],
+         lift: .5,
+ ... (4 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5548-L5603` → after: `L5346-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5346-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5346-L5354) · [Before (L5548-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5548-L5603)

```diff
-       NZ = class {
-         constructor(VV) {
-           this._instance = VV, this._updateScrollData = () => {
-             var VV, XV, PV, tV;
-             this._context || (this._context = {});
-             const pV = this.scrollElement(),
-               fV = this.scrollY(),
-               IV = pV ? Math.max(0, pV.scrollHeight - pV.clientHeight) : 0,
-               SV = fV + ((null == pV ? void 0 : pV.clientHeight) || 0),
-               gV = (null == pV ? void 0 : pV.scrollHeight) || 0;
-             this._context.lastScrollY = Math.ceil(fV), this._context.maxScrollY = Math.max(fV, null !== (VV = this._context.maxScrollY) && void 0 !== VV ? VV : 0), this._context.maxScrollHeight = Math.max(IV, null !== (XV = this._context.maxScrollHeight) && void 0 !== XV ? XV : 0 … [truncated]
-           }
-         }
-         get _scrollRoot() {
-           return this._instance.config.scroll_root_selector
-         }
- ... (40 more removed lines; see GitHub link above)
+       AM = {
+         green: QM,
+         pink: {
+           ...QM,
+           colours: [
+             [255, 60, 170],
+             [225, 30, 120]
+           ],
+           alpha: .95
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5606-L5656` → after: `L5357-L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5357-L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5357-L5360) · [Before (L5606-L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5606-L5656)

```diff
-     const RZ = VV => tj(null == VV ? void 0 : VV.config.mask_personal_data_properties, null == VV ? void 0 : VV.config.custom_personal_data_properties, null == VV ? void 0 : VV.config.disable_capture_url_hashes);
-     var MZ = class {
-         constructor(VV, XV, PV, tV) {
-           this._onSessionIdCallback = VV => {
-             const XV = this._getStored();
-             if (XV && XV.sessionId === VV) return;
-             const PV = {
-               sessionId: VV,
-               props: this._sessionSourceParamGenerator(this._instance)
-             };
-             this._persistence.register({
-               [sX]: PV
-             })
-           }, this._instance = VV, this._sessionIdManager = XV, this._persistence = PV, this._sessionSourceParamGenerator = tV || RZ, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
-         }
-         _getStored() {
- ... (35 more removed lines; see GitHub link above)
+ 
+     function HM(UU, oU) {
+       const yU = {
+         ...oU.params
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5658-L5714` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5362) · [Before (L5658-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5658-L5714)

```diff
-     const yZ = hI("[SessionId]"),
-       xZ = 864e5;
-     var HZ = class {
-       on(VV, XV) {
-         return this._eventEmitter.on(VV, XV)
-       }
-       constructor(VV, XV, PV) {
-         var tV;
-         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new AZ, this._sessionHasBeenIdleTooLong = (VV, XV) => !(!WP(VV) || ! … [truncated]
-         if ("always" === VV.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
-         this._config = VV.config, this._persistence = VV.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = XV || IS, this._w … [truncated]
-         const pV = this._config.persistence_name || this._config.token;
-         if (this._sessionTimeoutMs = 1e3 * MP(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, yZ.createLogger("session_idle_timeout_seconds"), 1800), VV.register({
-             $configured_session_timeout_ms: this._sessionTimeoutMs
-           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + pV + "_window_id", this._primary_window_exists_storage_key = "ph_" + pV + "_primary_window_exists", this._canUseSessionStorage()) {
-           const VV = KS._parse(this._window_id_storage_key),
- ... (41 more removed lines; see GitHub link above)
+       for (const [RU, DU] of Object.entries(null !== (qU = oU.keys) && void 0 !== qU ? qU : {})) {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5716-L5839` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5364) · [Before (L5716-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5716-L5839)

```diff
-         if (FP(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
-         this._refreshSessionIdFromStorage();
-         const [, XV, PV] = this._getSessionId();
-         XV === this._sessionId && PV === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
-           [HV]: [this._sessionActivityTimestamp, null !== (VV = this._sessionId) && void 0 !== VV ? VV : null, this._sessionStartTimestamp]
-         }), this._persistence.flush())
-       }
-       _freshestActivityTimestamp() {
-         const [VV] = this._getSessionId(), XV = WP(VV) ? VV : 0, PV = WP(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
-         return Math.max(XV, PV)
-       }
-       _isSessionIdleAfterCrossTabRefresh(VV) {
-         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(VV, this._freshestActivityTimestamp())
-       }
-       _getSessionId() {
-         const VV = this._persistence.props[HV];
- ... (108 more removed lines; see GitHub link above)
+         yU[RU] = UU(DU)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5841-L5851` → after: `L5366-L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5366-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5366-L5370) · [Before (L5841-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5841-L5851)

```diff
-     };
-     const mZ = function(VV, XV) {
-       if (!VV) return !1;
-       const PV = VV.userAgent;
-       if (PV && RP(PV, XV)) return !0;
-       try {
-         const PV = null == VV ? void 0 : VV.userAgentData;
-         if ((null == PV ? void 0 : PV.brands) && PV.brands.some((VV => RP(null == VV ? void 0 : VV.brand, XV)))) return !0
-       } catch (VV) {}
-       return !!VV.webdriver
-     };
+       return yU
+     }
+     const bM = "buildAFactory2Game:",
+       xM = 2 * iy.LASER_D + 1,
+       NM = iy.LASER_D;
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5853-L5862` → after: `L5372-L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5372-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5372-L5375) · [Before (L5853-L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5853-L5862)

```diff
-     function Vc() {
-       return (Vc = GP((function*() {
-         const VV = null == HX ? void 0 : HX.userAgentData;
-         if (null == VV ? void 0 : VV.getHighEntropyValues) try {
-           const XV = yield VV.getHighEntropyValues(["model"]), PV = null == XV ? void 0 : XV.model;
-           return EP(PV) && PV.length > 0 ? PV : void 0
-         } catch (VV) {
-           return void oI.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", VV)
-         }
-       }))).apply(this, arguments)
+     function zM(UU) {
+       return UU(`${bM}colFocusTip`, {
+         need: PM(iy.NOVA_FOCUS)
+       })
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5866-L5867` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5379) · [Before (L5866-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5866-L5867)

```diff
-       let PV = `$survey_${XV}/${VV.id}`;
-       return VV.current_iteration && VV.current_iteration > 0 && (PV = `$survey_${XV}/${VV.id}/${VV.current_iteration}`), PV
+       return UU(oU.key, HM(UU, oU))
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5871-L5905` → after: `L5383-L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5383-L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5383-L5388) · [Before (L5871-L5905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5871-L5905)

```diff
-       var XV;
-       return !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.events) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length)
-     }
-     const tc = (VV, XV) => {
-         if (!(VV => {
-             try {
-               new RegExp(VV)
-             } catch (VV) {
-               return !1
-             }
-             return !0
-           })(XV)) return !1;
-         try {
-           return new RegExp(XV).test(VV)
-         } catch (VV) {
-           return !1
- ... (19 more removed lines; see GitHub link above)
+       const oU = UU.getStatus();
+       return {
+         status: oU,
+         entry: oU ? UU.entryAtRoot(oU.baf2ColAt) : void 0
+       }
+     }
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5908-L5914` → after: `L5391-L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5391-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5391-L5394) · [Before (L5908-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5908-L5914)

```diff
-       return !VV || Object.entries(VV).every((VV => {
-         let [PV, tV] = VV;
-         const pV = null == XV ? void 0 : XV[PV];
-         if (null == pV) return !1;
-         const fV = fc[tV.operator];
-         return !!fV && fV(tV.values.map(String), [String(pV)])
-       }))
+       return {
+         left: 100 * (NM + UU) / xM + "%",
+         top: 100 * (NM + oU) / xM + "%"
+       }
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5917-L5961` → after: `L5397-L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5397-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5397-L5442) · [Before (L5917-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5917-L5961)

```diff
-     function Sc(VV, XV, PV) {
-       return og({
-         distinct_id: VV,
-         userPropertiesToSet: XV,
-         userPropertiesToSetOnce: PV
-       })
-     }
-     const gc = "custom",
-       jc = "i.posthog.com",
-       Zc = /^\/static\//,
-       cc = ["/s/", "/e/", "/i/"];
-     var bc = class {
-       constructor(VV) {
-         this._regionCache = {}, this.instance = VV
-       }
-       get apiHost() {
- ... (29 more removed lines; see GitHub link above)
+     function LM(UU) {
+       let {
+         status: oU,
+         entry: yU
+       } = UU;
+       const qU = Zo(oU.baf2ColLasers),
+         RU = Zo(oU.baf2ColSpots),
+         DU = Zo(oU.baf2ColLive),
+         VU = !0 === (null === yU || void 0 === yU ? void 0 : yU.on),
+         kU = iy.LASER_D,
+         MU = [];
+       for (let PU = 0; PU < 4; PU++) {
+         const [UU, , oU] = kq[PU];
+         if (DU[PU]) {
+           const yU = 100 * (kU - 1) / xM,
+             qU = UU + oU > 0 ? 100 * (NM + 1) / xM : 100 * (NM - (kU - 1)) / xM,
+ ... (30 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5963-L5976` → after: `L5444-L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5444-L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5444-L5447) · [Before (L5963-L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5963-L5976)

```diff
-           const VV = (null === (fV = hg(PV)) || void 0 === fV ? void 0 : fV.href) || PV;
-           tV = pV(new URL(VV)).toString()
-         }
-         if (pV && "api" === VV && cc.some((VV => 0 === XV.indexOf(VV)))) {
-           const VV = this._urlKey(tV);
-           if (VV) {
-             const XV = this.apiHost;
-             let PV = this._ingestionEndpoints;
-             (null == PV ? void 0 : PV.apiHost) === XV && PV.rewriteRequestPath === pV || (PV = {
-               apiHost: XV,
-               rewriteRequestPath: pV,
-               urls: new Set
-             }, this._ingestionEndpoints = PV), PV.urls.add(VV)
-           }
+           MU.push((0, kD.jsx)("i", {
+             className: "Baf2ColDiagramBlocker",
+             style: gM(UU * qU, yU * qU)
+           }, `gap${PU},${qU}`))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L5985-L6000` → after: `L5450-L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5450-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5450-L5563) · [Before (L5985-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L5985-L6000)

```diff
-       endpointFor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-         if (XV && (XV = "/" === XV[0] ? XV : `/${XV}`), "ui" === VV) return this._prepareEndpoint(VV, XV, this.uiHost + XV);
-         if ("flags" === VV) return this._prepareEndpoint(VV, XV, this.flagsApiHost + XV);
-         if ("assets" === VV) {
-           const PV = this._staticAssetHostOverride(XV);
-           if (PV) return this._prepareEndpoint(VV, XV, `${PV}${XV}`)
-         }
-         if (this.region === gc) return this._prepareEndpoint(VV, XV, this.apiHost + XV);
-         const PV = jc + XV;
-         switch (VV) {
-           case "assets":
-             return this._prepareEndpoint(VV, XV, `https://${this.region}-assets.${PV}`);
-           case "api":
-             return this._prepareEndpoint(VV, XV, `https://${this.region}.${PV}`)
-         }
+       for (const [PU, , pU] of null !== (nU = null === yU || void 0 === yU ? void 0 : yU.blockers) && void 0 !== nU ? nU : []) {
+         var nU, TU, hU;
+         const UU = PU - (null !== (TU = null === yU || void 0 === yU ? void 0 : yU.focus[0]) && void 0 !== TU ? TU : 0),
+           oU = pU - (null !== (hU = null === yU || void 0 === yU ? void 0 : yU.focus[2]) && void 0 !== hU ? hU : 0);
+         MU.push((0, kD.jsx)("i", {
+           className: "Baf2ColDiagramBlocker",
+           style: gM(UU, oU)
+         }, `block${UU},${oU}`))
+       }
+       return (0, kD.jsxs)("div", {
+         className: "Baf2ColDiagram",
+         "aria-hidden": "true",
+         children: [MU, (0, kD.jsx)("i", {
+           className: "Baf2ColDiagramFocus"
+         })]
+       })
+ ... (98 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6002-L6010` → after: `L5565-L5837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5565-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5565-L5837) · [Before (L6002-L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6002-L6010)

```diff
-     };
-     const kc = hI("[Surveys]"),
-       Lc = VV => {
-         try {
-           const XV = (VV => ((VV, XV) => `seenSurvey_${function(VV){return VV.current_iteration&&VV.current_iteration>0?`${VV.id}_${VV.current_iteration}`:VV.id}(XV)}`)(0, VV))(VV);
-           if (localStorage.getItem(XV)) return;
-           localStorage.setItem(XV, "true")
-         } catch (VV) {
-           kc.error("Failed to persist survey seen state", VV)
+     }
+ 
+     function dM(UU) {
+       var oU, yU, RU;
+       let {
+         store: DU,
+         close: VU
+       } = UU;
+       const {
+         t: kU
+       } = (0, PR.J)(), MU = CV(), {
+         status: ZU,
+         entry: nU
+       } = function(UU) {
+         const [oU, yU] = (0, qU.useState)((() => tM(UU)));
+         return (0, qU.useEffect)((() => (yU(tM(UU)), UU.subscribe((() => {
+ ... (257 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6012-L6033` → after: `L5839-L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5839-L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5839-L5865) · [Before (L6012-L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6012-L6033)

```diff
-       },
-       Tc = [Cj, Ej, lj],
-       wc = {
-         ignoreConditions: !1,
-         ignoreDelay: !1,
-         displayType: aj
-       },
-       nc = hI("[PostHog ExternalIntegrations]"),
-       ec = {
-         intercom: "intercom-integration",
-         crispChat: "crisp-chat-integration"
-       };
-     var sc = class {
-       constructor(VV) {
-         this._instance = VV
-       }
- ... (6 more removed lines; see GitHub link above)
+         return `Island ${oU+1}`
+       }(UU.map((UU => UU.baf2IslandName)))
+     }
+ 
+     function UZ(UU, oU) {
+       return function(UU) {
+         return `${uM}islandsBlocked${UU[0].toUpperCase()}${UU.slice(1)}`
+       }("degraded" === UU && 0 === oU ? "stuck" : UU)
+     }
+ 
+     function oZ(UU) {
+       return UU.filter((UU => {
+         var oU;
+         return !UU.baf2IslandActive && void 0 === UU.baf2IslandUnreadable && void 0 === (null === (oU = UU.baf2IslandCoop) || void 0 === oU ? void 0 : oU.baf2CoopState)
+       })).length
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6035` → after: `L5867-L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5867-L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5867-L5875) · [Before (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6035)

```diff
-       startIfEnabledOrStop() {
+     }
+ 
+     function RZ(UU, oU) {
+       return void 0 === UU || "corrupt" === UU && oU
+     }
+     const DZ = lR.b + 15e3;
+ 
+     function VZ(UU, oU, yU) {
+       if (null !== UU && void 0 !== UU && UU.untilGone) {
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6037-L6043` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5877) · [Before (L6037-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6037-L6043)

```diff
-         for (const [pV, fV] of Object.entries(null !== (VV = this._instance.config.integrations) && void 0 !== VV ? VV : {})) {
-           var XV, PV, tV;
-           fV && !(null === (XV = SP.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.integrations) || void 0 === XV ? void 0 : XV[pV]) && this._loadScript(ec[pV], (() => {
-             var VV;
-             null === (VV = SP.__PosthogExtensions__) || void 0 === VV || null === (VV = VV.integrations) || void 0 === VV || null === (VV = VV[pV]) || void 0 === VV || VV.start(this._instance)
-           })), !fV && (null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (PV = PV.integrations) || void 0 === PV ? void 0 : PV[pV]) && (null === (tV = SP.__PosthogExtensions__) || void 0 === tV || null === (tV = tV.integrations) || void 0 === tV || null === (t … [truncated]
-         }
+         return !("dismiss" === UU.untilGone && void 0 === (null === (qU = oU.baf2IslandCoop) || void 0 === qU ? void 0 : qU.baf2CoopState)) && yU - UU.atMs < DZ
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6046-L6113` → after: `L5910-L5920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5910-L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5910-L5920) · [Before (L6046-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6046-L6113)

```diff
-     const Yc = "autocapture",
-       Uc = "featureFlags",
-       Cc = "logs",
-       lc = "surveys";
-     var Ec = class {
-         constructor(VV) {
-           this._instance = VV
-         }
-         initialize() {}
-         get(VV) {
-           const XV = this._instance.persistence;
-           if ("string" == typeof VV) return null == XV ? void 0 : XV.get_property(VV);
-           const PV = {};
-           for (const tV of VV) {
-             const VV = null == XV ? void 0 : XV.get_property(tV);
-             lP(VV) || (PV[tV] = VV)
- ... (52 more removed lines; see GitHub link above)
+ 
+     function hZ(UU) {
+       var oU;
+       return "member" !== (null === (oU = UU.baf2IslandCoop) || void 0 === oU ? void 0 : oU.baf2CoopRole) && "newer" !== UU.baf2IslandUnreadable
+     }
+ 
+     function PZ(UU, oU, yU, qU, RU, DU) {
+       const VU = UU.baf2IslandActive,
+         kU = UU.baf2IslandUnreadable,
+         MU = UU.baf2IslandCoop,
+         ZU = function(UU, oU, yU) {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6115-L6168` → after: `L5922-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5922-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5922-L5966) · [Before (L6115-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6115-L6168)

```diff
-             name: fV.LIB_NAME,
-             version: fV.LIB_VERSION
-           }
-         }
-         get initialPersonProperties() {
-           var VV, XV;
-           return null !== (VV = null === (XV = this.instance.persistence) || void 0 === XV ? void 0 : XV.get_initial_props()) && void 0 !== VV ? VV : {}
-         }
-         get groups() {
-           return this.instance.getGroups()
-         }
-         get session() {
-           try {
-             var VV, XV, PV, tV, pV;
-             const fV = null === (VV = this.instance.sessionManager) || void 0 === VV ? void 0 : VV.checkAndGetSessionAndWindowId(!0);
-             return {
- ... (38 more removed lines; see GitHub link above)
+             switch: UU.switch && void 0 === oU,
+             delete: UU.change && RZ(oU, yU)
+           }
+         }(oU, kU, qU),
+         nU = VU && void 0 !== MU && void 0 === MU.baf2CoopState && "coopUnreachable" === DU,
+         TU = {
+           switch: nZ((!VU || nU) && void 0 === kU, nU || ZU.switch),
+           switchLabel: nU ? "tryAgain" : "switch",
+           rename: nZ(!0, oU.rename),
+           delete: nZ(!VU, ZU.delete),
+           deleteWaits: !VU && RZ(kU, qU),
+           people: nZ(void 0 !== UU.baf2IslandInvitable || RU && VU && void 0 === kU && void 0 === MU, !0),
+           peopleLabel: "invite",
+           leave: "hidden",
+           dismiss: "hidden",
+           unshare: "hidden",
+ ... (29 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6211-L6351` → after: `L5970-L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5970-L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5970-L5991) · [Before (L6211-L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6211-L6351)

```diff
-     const Fc = {};
-     let Kc = 0;
-     const rc = () => {},
-       Wc = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
-       dc = "Surveys module not available",
-       ac = "sanitize_properties is deprecated. Use before_send instead",
-       ic = "Invalid value for property_denylist config: ",
-       zc = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length" … [truncated]
-       uc = ["$feature_flag_called", "$$heatmap", "$snapshot"],
-       vc = VV => "$" === VV.charAt(0) && !bP(uc, VV),
-       Dc = /^[A-Za-z0-9_-]{1,400}$/,
-       Bc = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
-       Qc = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
-       oc = ["token", "distinct_id", FX],
-       hc = "posthog",
-       qc = VV => {
- ... (125 more removed lines; see GitHub link above)
+       if (void 0 !== PU) {
+         let UU = {
+           key: `${uM}islandsCoopOwnLost`
+         };
+         return hU && pU ? UU = {
+           key: `${uM}islandsCoopDeleteMembers`
+         } : hU && yU && (UU = {
+           key: `${uM}islandsCoopKeepOwn`
+         }), {
+           ...mU,
+           delete: nZ(!VU, ZU.delete && !pU && !yU),
+           deleteWaits: TU.deleteWaits && !pU && !yU,
+           note: UU
+         }
+       }
+       if ("member" === MU.baf2CoopRole) return {
+ ... (6 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6353-L6405` → after: `L5993-L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L5993-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L5993-L6040) · [Before (L6353-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6353-L6405)

```diff
-     var Rc = class {
-         constructor() {
-           this.__forceAllowLocalhost = !1
-         }
-         get _forceAllowLocalhost() {
-           return this.__forceAllowLocalhost
-         }
-         set _forceAllowLocalhost(VV) {
-           oI.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = VV
-         }
-       },
-       Mc = class VV {
-         _removeExtension(VV) {
-           if (!VV) return;
-           const XV = this._extensions.indexOf(VV); - 1 !== XV && this._extensions.splice(XV, 1)
-         }
- ... (37 more removed lines; see GitHub link above)
+       const CU = MU.baf2CoopManageHere;
+       let wU = null;
+       var KU;
+       CU || VU ? hU && pU ? wU = {
+         key: `${uM}islandsCoopDeleteMembers`
+       } : hU && yU && (wU = {
+         key: `${uM}islandsCoopKeepOwn`
+       }) : wU = {
+         key: null !== (KU = MU.baf2CoopLeft) && void 0 !== KU && KU.length ? `${uM}islandsCoopManageThereClaim` : `${uM}islandsCoopManageThere`
+       };
+       return {
+         ...TU,
+         rename: nZ(!0, oU.rename && CU),
+         delete: nZ(!VU, ZU.delete && !pU && !yU),
+         deleteWaits: TU.deleteWaits && !pU && !yU,
+         people: "enabled",
+ ... (32 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6407-L6409` → after: `L6042-L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6042-L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L6042-L6048) · [Before (L6407-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6407-L6409)

```diff
-         get flagsEndpointWasHit() {
-           var VV, XV;
-           return null !== (VV = null === (XV = this.featureFlags) || void 0 === XV ? void 0 : XV.hasLoadedFlags) && void 0 !== VV && VV
+       }
+     }
+ 
+     function FZ(UU) {
+       return {
+         onKeyDown: oU => {
+           "Escape" !== oU.key || oU.nativeEvent.isComposing || (oU.preventDefault(), oU.stopPropagation(), UU())
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6411-L6434` → after: `L6050-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6050-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L6050-L6090) · [Before (L6411-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6411-L6434)

```diff
-         constructor() {
-           var XV;
-           this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Rc, this._personProcessingSetOncePropertiesSent = !1, this.version = fV.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalE … [truncated]
-             const PV = rg(VV, XV);
-             return {
-               name: Kg,
-               processEvent: VV => PV(VV)
-             }
-           }(this, VV), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager … [truncated]
-           const PV = null !== (XV = VV.__defaultExtensionClasses) && void 0 !== XV ? XV : {};
-           this.featureFlags = PV.featureFlags && new PV.featureFlags(this), this.toolbar = PV.toolbar && new PV.toolbar(this), this.surveys = PV.surveys && new PV.surveys(this), this.conversations = PV.conversations && new PV.conversations(this), this.logs = PV.logs && new PV.log … [truncated]
-             set: (VV, XV, PV) => {
-               const tV = EP(VV) ? {
-                 [VV]: XV
-               } : VV;
-               this.setPersonProperties(tV), null == PV || PV({})
- ... (8 more removed lines; see GitHub link above)
+       }
+     }
+ 
+     function eZ(UU) {
+       UU.currentTarget.select()
+     }
+ 
+     function lZ(UU, oU) {
+       (0, qU.useEffect)((() => {
+         var yU;
+         UU && (null === (yU = oU.current) || void 0 === yU || yU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [UU, oU])
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6436-L6442` → after: `L6092-L6115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6092-L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L6092-L6115) · [Before (L6436-L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6436-L6442)

```diff
-         init(XV, PV, tV) {
-           if (tV && tV !== hc) {
-             var pV;
-             const fV = null !== (pV = Fc[tV]) && void 0 !== pV ? pV : new VV;
-             return fV._init(XV, PV, tV), Fc[tV] = fV, Fc[hc][tV] = fV, fV
-           }
-           return this._init(XV, PV, tV)
+       }), [UU]), oU
+     }
+ 
+     function rZ() {
+       (0, qU.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
+         document.documentElement.classList.remove("Baf2IslandsOverlayShown")
+       })), [])
+     }
+ 
+     function aZ(UU) {
+       (0, qU.useEffect)((() => {
+         var oU;
+         null === (oU = UU.current) || void 0 === oU || oU.focus()
+       }), [UU])
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6444-L6467` → after: `L6117-L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6117-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L6117-L6788) · [Before (L6444-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6444-L6467)

```diff
-         _init(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-             PV = arguments.length > 2 ? arguments[2] : void 0;
-           var tV, pV, IV;
-           const SV = EP(VV) ? VV.trim() : "";
-           if (!SV) return oI.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
-           var gV;
-           if (this.__loaded) return SV !== (null === (gV = this.config) || void 0 === gV ? void 0 : gV.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
-           this.__loaded = !0, this.config = Gc(XV.defaults), XV.debug = this._checkLocalStorageForDebug(XV.debug), this._originalUserConfig = XV, this._triggered_notifs = [], XV.person_profiles ? this._initialPersonProfilesConfig = XV.person_profiles : XV.process_person && (this. … [truncated]
-           const jV = Gc(XV.defaults),
-             ZV = Nc(XV),
-             cV = JI({}, jV, ZV, {
-               name: PV,
-               token: SV
-             });
-           UP(jV.rageclick) && UP(ZV.rageclick) && (cV.rageclick = JI({}, jV.rageclick, ZV.rageclick)), UP(jV.session_recording) && UP(ZV.session_recording) && (cV.session_recording = JI({}, jV.session_recording, ZV.session_recording)), this.set_config(cV), this.config.on_xhr_erro … [truncated]
- ... (8 more removed lines; see GitHub link above)
+       }), [UU]), oU
+     }
+ 
+     function JZ(UU) {
+       let {
+         tier: oU,
+         t: yU
+       } = UU;
+       const {
+         kind: qU,
+         short: RU
+       } = CU(oU), DU = PU(oU, pU), VU = yU(`${wZ}${DU.key}`, {
+         ...DU.params,
+         name: yU(`${wZ}${wU(oU).nameKey}`)
+       });
+       return (0, kD.jsxs)("span", {
+ ... (656 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6469-L6502` → after: `L6790-L8345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L6790-L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L6790-L8345) · [Before (L6469-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6469-L6502)

```diff
-           } else KS._remove(this._sessionRegisteredPropertiesStorageKey);
-           const LV = sp({}, this.persistence.props),
-             TV = sp({}, this.sessionPersistence.props);
-           this.register({
-             $initialization_time: (new Date).toISOString()
-           }), this._requestQueue = new qZ(((VV, XV) => this._send_retriable_request(VV, XV)), this.config.request_queue_config), this._retryQueue = new JZ(this), this.__request_queue = [];
-           const wV = this._inCookielessMode();
-           wV || (this.sessionManager = new HZ(this), this.sessionPropsManager = new MZ(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((VV, XV, PV) => {
-             ((null == PV ? void 0 : PV.activityTimeout) || (null == PV ? void 0 : PV.sessionPastMaximumLength) || (null == PV ? void 0 : PV.crossTabAdoption)) && this._clearSessionRegisteredProps()
-           }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (oI.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
-             this._extensionInitTimeout = void 0, this._initExtensions(wV)
-           }), 0)) : (oI.info("Initializing extensions synchronously"), this._initExtensions(wV)), fV.DEBUG = fV.DEBUG || this.config.debug, fV.DEBUG && oI.info("Starting in debug mode", {
-             this: this,
-             config: XV,
-             thisC: sp({}, this.config),
-             p: LV,
- ... (18 more removed lines; see GitHub link above)
+           }), (0, kD.jsxs)("div", {
+             ref: KU,
+             className: "Baf2BookBody",
+             children: [GR(TU) && wU === hU && (0, kD.jsx)("p", {
+               className: "Baf2BookEmpty",
+               children: ZU(`${NZ}questBookAllDone`)
+             }), (0, kD.jsx)(Mn, {
+               view: TU,
+               tier: wU,
+               quests: null !== (DU = null === eU || void 0 === eU ? void 0 : eU[1]) && void 0 !== DU ? DU : null,
+               t: ZU
+             })]
+           })]
+         })
+       })
+     }
+ ... (1540 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6506-L6526` → after: `L8397-L8412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8397-L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L8397-L8412) · [Before (L6506-L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6506-L6526)

```diff
-           if (wV) this.register_once({
-             distinct_id: OX,
-             $device_id: null
-           }, "");
-           else if (!this.get_distinct_id()) {
-             const VV = this.config.get_device_id(IS());
-             this.register_once({
-               distinct_id: VV,
-               $device_id: VV
-             }, ""), this.persistence.set_property(eX, hX)
-           }
-           return HI(yX, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
-             passive: !1
-           }), HI(yX, "pageshow", (() => {
-             var VV;
-             this._isPageUnloading = !1, this._isShutdown || null === (VV = this._retryQueue) || void 0 === VV || VV.resume()
- ... (5 more removed lines; see GitHub link above)
+         }(oU, RU),
+         aU = () => {
+           var UU;
+           wU(null), null === (UU = KU.current) || void 0 === UU || UU.focus()
+         };
+       return (0, kD.jsxs)("div", {
+         ref: KU,
+         tabIndex: -1,
+         className: "Baf2IslandForm Baf2IslandPeople",
+         ...FZ(null === lU ? MU : aU),
+         children: [eU && (0, kD.jsxs)(kD.Fragment, {
+           children: [(0, kD.jsx)("p", {
+             className: "Baf2IslandFormTitle",
+             children: nU(`${cn}islandsPlayersTitle`, {
+               count: String(eU.baf2CoopMembers.length),
+               max: String(eU.baf2CoopMax)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6528-L6593` → after: `L8414-L8473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8414-L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L8414-L8473) · [Before (L6528-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6528-L6593)

```diff
-           })).catch(rc), this
-         }
-         _isSharedExtension(VV) {
-           const XV = VV;
-           return EP(XV.name) && YP(XV.setup)
-         }
-         _enrollExtension(VV, XV) {
-           var PV = this;
-           this._isSharedExtension(VV) ? XV.push(GP((function*() {
-             try {
-               yield VV.setup(PV._getBrowserClientAdapter())
-             } catch (PV) {
-               oI.error(`Failed to set up extension "${VV.name}"`, PV);
-               try {
-                 var XV;
-                 yield null === (XV = VV.dispose) || void 0 === XV ? void 0 : XV.call(VV)
- ... (50 more removed lines; see GitHub link above)
+           }), (0, kD.jsx)("ul", {
+             className: "Baf2IslandPeopleList",
+             children: eU.baf2CoopMembers.map(((UU, oU) => {
+               const qU = UU.baf2MemberKey,
+                 RU = CZ(hU.get(qU), VU, kU);
+               return (0, kD.jsxs)("li", {
+                 className: ZR()("Baf2IslandPerson", {
+                   Pending: RU
+                 }),
+                 children: [(0, kD.jsxs)("div", {
+                   className: "Baf2IslandPersonRow",
+                   children: [(0, kD.jsx)("span", {
+                     className: ZR()("Baf2IslandPersonName", {
+                       Here: UU.baf2MemberHere
+                     }),
+                     children: UU.baf2MemberName
+ ... (44 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6595-L6601` → after: `L8475-L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8475-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L8475-L8859) · [Before (L6595-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6595-L6601)

```diff
-           })), pV.push((() => {
-             if (this._pendingRemoteConfig) {
-               const VV = this._pendingRemoteConfig;
-               this._pendingRemoteConfig = void 0, this._extensions.forEach((XV => {
-                 var PV;
-                 return null === (PV = XV.onRemoteConfig) || void 0 === PV ? void 0 : PV.call(XV, VV)
-               }))
+           })]
+         }), (void 0 !== sU || null !== rU) && (0, kD.jsx)("p", {
+           className: "Baf2IslandFormTitle",
+           children: nU(`${cn}islandsInviteTitle`)
+         }), !eU && (void 0 !== sU || null !== rU) && (0, kD.jsx)("p", {
+           className: "Baf2IslandFormNote Quiet",
+           children: nU(`${cn}islandsInviteShareNote`)
+         }), 0 === (null === sU || void 0 === sU ? void 0 : sU.length) && (0, kD.jsx)(DT, {
+           openSocial: ZU,
+           t: nU
+         }), void 0 !== sU && sU.length > 0 && (0, kD.jsx)("ul", {
+           className: "Baf2IslandPeopleList",
+           children: sU.map((UU => {
+             const oU = !0 === UU.baf2InvitableSent || CZ(pU.get(UU.baf2InvitableId), VU, kU);
+             return (0, kD.jsx)("li", {
+               className: "Baf2IslandPerson",
+ ... (369 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6603-L6614` → after: `L8861-L8864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8861-L8864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L8861-L8864) · [Before (L6603-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6603-L6614)

```diff
-           })), this._processInitTaskQueue(pV, PV)
-         }
-         _processInitTaskQueue(VV, XV) {
-           for (; VV.length > 0;) {
-             if (this.config.__preview_deferred_init_extensions && performance.now() - XV >= 30 && VV.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
-               this._extensionInitTimeout = void 0, this._processInitTaskQueue(VV, XV)
-             }), 0));
-             const PV = VV.shift();
-             if (PV) try {
-               PV()
-             } catch (VV) {
-               oI.error("Error initializing extension:", VV)
+           } : UU.baf2InvitePlayers >= RU ? {
+             join: !1,
+             note: {
+               key: `${uM}islandsJoinFull`
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6617-L6636` → after: `L8870-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR8870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L8870-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L8870-L8988) · [Before (L6617-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6617-L6636)

```diff
-           const PV = Math.round(performance.now() - XV);
-           this.register_for_session({
-             [KX]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
-             [rX]: PV
-           }), this.config.__preview_deferred_init_extensions && oI.info(`PostHog extensions initialized (${PV}ms)`)
-         }
-         _onRemoteConfig(VV) {
-           if (!mX || !mX.body) return oI.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
-             this._onRemoteConfig(VV)
-           }), 500);
-           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = VV), this._lastRemoteConfig = VV, this.compression = void 0, VV.ok) {
-             var XV;
-             const PV = VV.config;
-             PV.supportedCompression && !this.config.disable_compression && (this.compression = bP(PV.supportedCompression, sj.GZipJS) ? sj.GZipJS : bP(PV.supportedCompression, sj.Base64) ? sj.Base64 : void 0), (null === (XV = PV.analytics) || void 0 === XV ? void 0 : XV.endpoint) … [truncated]
-           }
-           this.set_config({
- ... (4 more removed lines; see GitHub link above)
+         }(oU, yU, RU, DU, 10),
+         CU = oU.baf2InviteIsland,
+         wU = oU.baf2InvitePlayers,
+         KU = () => {
+           var UU;
+           PU(!1), null === (UU = pU.current) || void 0 === UU || UU.focus()
+         },
+         FU = VU > 0 && null === mU.note ? TU(`${ZT}islandsJoinIn`, {
+           time: DD(TU, VU)
+         }) : TU(`${ZT}islandsJoin`);
+       return (0, kD.jsxs)("li", {
+         ref: pU,
+         tabIndex: -1,
+         className: "Baf2IslandCard Invite",
+         ...hU ? FZ(KU) : {},
+         children: [(0, kD.jsx)("div", {
+ ... (103 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6639` → after: `L9703-L9708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9703-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L9703-L9708) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6639)

```diff
-         _loaded() {
+       })), VU = (0, qU.useRef)(null);
+       (0, qU.useEffect)((() => () => {
+         null !== VU.current && clearTimeout(VU.current)
+       }), []);
+       const kU = (0, qU.useCallback)((oU => {
+           yU(oU), DU(!1);
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6641-L6648` → after: `L9710-L9722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9710-L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L9710-L9722) · [Before (L6641-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6641-L6648)

```diff
-             this.config.loaded(this)
-           } catch (VV) {
-             oI.critical("`loaded` function failed", VV)
-           }
-           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == VP ? void 0 : VP.hostname)) {
-             const VV = VP.hostname,
-               XV = this.config.internal_or_test_user_hostname;
-             ("string" == typeof XV ? VV === XV : XV.test(VV)) && this.setInternalOrTestUser()
+             window.localStorage.setItem(UU, "1")
+           } catch {}
+           null !== VU.current && clearTimeout(VU.current), VU.current = setTimeout((() => {
+             VU.current = null, yU(null)
+           }), 5e3)
+         }), [UU]),
+         MU = (0, qU.useCallback)(((oU, yU) => {
+           const qU = `${UU}:${oU}`;
+           try {
+             if (null !== window.localStorage.getItem(qU)) return;
+             window.localStorage.setItem(qU, "1")
+           } catch {
+             return
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6650-L6652` → after: `L9724-L9835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9724-L9835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L9724-L9835) · [Before (L6650-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6650-L6652)

```diff
-           this.config.capture_pageview && setTimeout((() => {
-             (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
-           }), 1), this._remoteConfigLoader = new hj(this), this._remoteConfigLoader.load()
+           kU(yU)
+         }), [kU, UU]);
+       return {
+         explained: oU,
+         hinting: RU,
+         explain: kU,
+         explainOnce: MU
+       }
+     }
+ 
+     function AT(UU) {
+       let {
+         text: oU,
+         tone: yU,
+         explained: qU
+       } = UU;
+ ... (96 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6654` → after: `L9837-L9894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9837-L9894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L9837-L9894) · [Before (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6654)

```diff
-         _start_queue_if_opted_in() {
+       };
+ 
+     function LT(UU) {
+       let {
+         id: oU,
+         title: yU,
+         body: qU,
+         bodyParams: RU,
+         yes: DU,
+         cancel: VU,
+         confirm: kU
+       } = UU;
+       const {
+         t: MU
+       } = (0, PR.J)();
+       return (0, kD.jsxs)("div", {
+ ... (42 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6656-L6659` → after: `L9896-L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9896-L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L9896-L9926) · [Before (L6656-L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6656-L6659)

```diff
-           this.is_capturing() && this.config.request_batching && (null === (VV = this._requestQueue) || void 0 === VV || VV.enable())
-         }
-         _dom_loaded() {
-           this.is_capturing() && qI(this.__request_queue, (VV => this._send_retriable_request(VV))), this.__request_queue = [], this._start_queue_if_opted_in()
+           const oU = null === (UU = TU.current) || void 0 === UU ? void 0 : UU.firstElementChild;
+           nU ? null === oU || void 0 === oU || oU.setAttribute("aria-disabled", "true") : RU || null === oU || void 0 === oU || oU.removeAttribute("aria-disabled")
+         })), !MU || nU) return (0, kD.jsx)("span", {
+         ref: TU,
+         className: "Baf2RxApartWrap",
+         children: (0, kD.jsx)(RV.g, {
+           disabled: RU,
+           className: ZR()({
+             Baf2RxNotYet: nU
+           }),
+           onClick: () => {
+             DU ? DU() : ZU(!0)
+           },
+           children: kU(`${tT}rxApart`)
+         })
+       });
+ ... (15 more added lines; see GitHub link above)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6661-L6664` → after: `L9928-L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR9928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L9928-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L9928-L10239) · [Before (L6661-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6661-L6664)

```diff
-         _handle_unload() {
-           var VV, XV, PV, tV, pV, fV;
-           this._isPageUnloading = !0, null === (VV = this.surveys) || void 0 === VV || null === (XV = VV.handlePageUnload) || void 0 === XV || XV.call(VV), null === (PV = this.metrics) || void 0 === PV || PV.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapture … [truncated]
-             transport: "sendBeacon"
+       })
+     }
+ 
+     function jT(UU) {
+       let {
+         mood: oU,
+         big: yU
+       } = UU;
+       const qU = gT[oU],
+         RU = [];
+       return qU.rows.forEach(((UU, oU) => {
+         for (let yU = 0; yU < UU.length; yU++) "." !== UU[yU] && RU.push((0, kD.jsx)("rect", {
+           x: yU + 1,
+           y: oU + 1,
+           width: 1,
+           height: 1,
+ ... (296 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6667-L6668` → after: `L10242-L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10242-L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10242-L10334) · [Before (L6667-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6667-L6668)

```diff
-         _send_request(VV) {
-           hZ(this, VV)
+         return Rh(wU ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
+           pct: oU
+         })
+       }
+       const FU = function(UU) {
+         const [oU, yU, qU] = UU.baf2RxStats, RU = iT(UU), DU = jk({
+           fuelHeat: oU,
+           cooling: yU,
+           size: qU
+         }, "cryo" === RU.bP ? Do.g : 1, !0);
+         return Math.max(0, DU * cT(RU.bP) - RU.inPerS)
+       }(UU);
+       if (yU && FU > 0) return Rh("cryo" === hU.bP ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
+         rate: Math.ceil(FU)
+       });
+       if (DU >= gk) return Rh("rxHotLine", "warn");
+ ... (77 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6670-L6673` → after: `L10336-L10340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10336-L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10336-L10340) · [Before (L6670-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6670-L6673)

```diff
-         _send_retriable_request(VV, XV) {
-           this._retryQueue ? this._retryQueue.retriableRequest(VV, XV) : this._send_request(XV ? sp(sp({}, VV), {}, {
-             transport: XV
-           }) : VV)
+       }
+       return UU === xk ? {
+         key: `${XT}rxWhy_channel`,
+         params: {
+           amount: String(Ck)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6675-L6707` → after: `L10342-L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10342-L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10342-L10377) · [Before (L6675-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6675-L6707)

```diff
-         _execute_array(VV) {
-           Kc++;
-           try {
-             let XV;
-             const PV = [],
-               tV = [],
-               pV = [];
-             qI(VV, (VV => {
-               if (VV)
-                 if (XV = VV[0], sP(XV)) pV.push(VV);
-                 else if (YP(VV)) try {
-                 VV.call(this)
-               } catch (XV) {
-                 oI.error("Error executing queued PostHog call", VV, XV)
-               } else sP(VV) && "alias" === XV ? PV.push(VV) : sP(VV) && -1 !== XV.indexOf("capture") && YP(this[XV]) ? pV.push(VV) : tV.push(VV)
-             }));
- ... (17 more removed lines; see GitHub link above)
+       } : UU === Nk ? {
+         key: `${XT}rxWhy_deadChannel`,
+         params: {}
+       } : UU === zk ? {
+         key: `${XT}rxWhy_graphite`,
+         params: {}
+       } : {
+         key: `${XT}rxWhy_core`,
+         params: {}
+       }
+     }
+     const Zh = "buildAFactory2Game:";
+ 
+     function nh(UU, oU) {
+       return 0 !== (UU.baf2RxFlags & oU)
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6710-L6727` → after: `L10380-L10819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10380-L10819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10380-L10819) · [Before (L6710-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6710-L6727)

```diff
-         push(XV) {
-           if (Kc > 0 && sP(XV) && EP(XV[0])) {
-             const PV = VV.prototype[XV[0]];
-             YP(PV) && PV.apply(this, XV.slice(1))
-           } else this._execute_array([XV])
-         }
-         get _facebookClickIdChannel() {
-           return {
-             property: rV,
-             persistenceKey: WV,
-             cookieName: "_fbc",
-             pattern: Bc,
-             register: (VV, XV) => {
-               var PV;
-               return null === (PV = this.persistence) || void 0 === PV ? void 0 : PV.register({
-                 [WV]: {
- ... (2 more removed lines; see GitHub link above)
+       }(qU), nU = null === (TU = Uh(oU, 100).hotAbove) ? {
+         amber: 100,
+         red: 100
+       } : {
+         amber: Math.max(0, TU - 10),
+         red: TU
+       };
+       var TU;
+       return (0, kD.jsxs)("div", {
+         className: ZR()("Baf2RxThrottle", {
+           Off: VU
+         }),
+         onClick: () => {
+           VU && RU(`${Zh}rxWhy_startFirst`)
+         },
+         children: [(0, kD.jsx)("span", {
+ ... (424 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6729-L6733` → after: `L10821-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10821-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10821-L10907) · [Before (L6729-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6729-L6733)

```diff
-               })
-             },
-             unregister: () => {
-               var VV;
-               return null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.unregister(WV)
+               })]
+             }), (0, kD.jsx)(AT, {
+               text: TU(NU, zU),
+               tone: vU,
+               explained: pU
+             }), KU ? (0, kD.jsx)("p", {
+               className: "Baf2RxHint Baf2RxNotYours",
+               children: TU(`${Ch}rxNotYours`)
+             }) : !aU && (0, kD.jsxs)(kD.Fragment, {
+               children: [(0, kD.jsxs)("div", {
+                 className: "Baf2RxCtl Baf2RxBuild",
+                 children: [(0, kD.jsx)(dT, {
+                   kind: "battery",
+                   dims: PU.dims,
+                   cap: wU.baf2BatSizeCap,
+                   disabled: !1,
+ ... (71 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6735` → after: `L10909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10909) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6735)

```diff
-           }
+           }, `${UU},${mU}`))
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6737-L6749` → after: `L10911-L10946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10911-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10911-L10946) · [Before (L6737-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6737-L6749)

```diff
-         get _facebookBrowserIdChannel() {
-           return {
-             property: dV,
-             persistenceKey: aV,
-             cookieName: "_fbp",
-             pattern: Qc,
-             register: (VV, XV) => {
-               var PV;
-               return null === (PV = this.persistence) || void 0 === PV ? void 0 : PV.register({
-                 [aV]: {
-                   value: VV,
-                   delivered: XV
-                 }
+       return (0, kD.jsxs)("div", {
+         className: "Baf2RxMap",
+         children: [(0, kD.jsx)("svg", {
+           className: ZR()("Baf2RxMapGrid", {
+             Melted: VU
+           }),
+           viewBox: `0 0 ${Math.max(1,ZU)} ${Math.max(1,TU)}`,
+           shapeRendering: "crispEdges",
+           role: "img",
+           "aria-label": MU(`${Kh}rxWhy_core`),
+           onClick: () => {
+             kU(`${Kh}rxWhy_core`, {})
+           },
+           children: PU
+         }), nU > 1 && (0, kD.jsxs)("div", {
+           className: "Baf2RxLayers",
+ ... (20 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6752-L6775` → after: `L10956-L10999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10956-L10999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L10956-L10999) · [Before (L6752-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6752-L6775)

```diff
-             unregister: () => {
-               var VV;
-               return null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.unregister(aV)
-             }
-           }
-         }
-         _getPersistedMetaIdentifier(VV) {
-           var XV;
-           const PV = null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.get_property(VV.persistenceKey);
-           return EP(PV) && VV.pattern.test(PV) ? {
-             value: PV,
-             delivered: !1
-           } : UP(PV) && EP(PV.value) && VV.pattern.test(PV.value) ? {
-             value: PV.value,
-             delivered: !0 === PV.delivered
-           } : void 0
- ... (8 more removed lines; see GitHub link above)
+             children: "\u25b2"
+           })]
+         })]
+       })
+     }
+     const sh = "buildAFactory2Game:",
+       rh = [{
+         upTo: 50,
+         kind: "cold"
+       }, {
+         upTo: sk,
+         kind: "warm"
+       }, {
+         upTo: 100,
+         kind: "hot"
+       }, {
+ ... (28 more added lines; see GitHub link above)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6777-L6858` → after: `L11001-L11067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11001-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11001-L11067) · [Before (L6777-L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6777-L6858)

```diff
-         }
-         _readMetaCookie(VV) {
-           if (!this.config.save_campaign_params || this._inCookielessMode()) return;
-           const XV = VS(VV.cookieName);
-           return EP(XV) && VV.pattern.test(XV) ? XV : void 0
-         }
-         _updateFacebookClickId(VV, XV, PV, tV) {
-           if (!this.persistence) return;
-           const pV = this._facebookClickIdChannel;
-           this.persistence.refreshKey(pV.persistenceKey);
-           const fV = this._getPersistedMetaIdentifier(pV);
-           if (tV) return void pV.unregister();
-           if (PV) return EP(XV) && Bc.test(XV) ? this._storeMetaIdentifier(pV, XV, fV) : void pV.unregister();
-           const IV = EP(VV) && Dc.test(VV) ? VV : void 0,
-             SV = this._readMetaCookie(pV);
-           return SV && ((VV, XV, PV) => {
- ... (66 more removed lines; see GitHub link above)
+         }), (0, kD.jsx)("span", {
+           className: "Baf2RxMostBars",
+           children: VU.map((UU => {
+             let [oU, qU, VU] = UU;
+             return (0, kD.jsxs)("span", {
+               className: ZR()("Baf2RxMostBar", oU, {
+                 Low: oU === RU
+               }),
+               children: [(0, kD.jsx)("small", {
+                 children: yU(qU)
+               }), (0, kD.jsx)("i", {
+                 children: (0, kD.jsx)("b", {
+                   style: {
+                     width: 100 * VU / DU + "%"
+                   }
+                 })
+ ... (51 more added lines; see GitHub link above)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6860-L7022` → after: `L11069-L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11069-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11069-L11092) · [Before (L6860-L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L6860-L7022)

```diff
-             nV = wV(rV),
-             eV = wV(dV),
-             sV = [{
-               channel: this._facebookClickIdChannel,
-               hasProvided: nV.hasProvided,
-               update: this._updateFacebookClickId(null == SV ? void 0 : SV.fbclid, nV.provided, nV.hasProvided, nV.unset)
-             }, {
-               channel: this._facebookBrowserIdChannel,
-               hasProvided: eV.hasProvided,
-               update: this._updateFacebookBrowserId(eV.provided, eV.hasProvided, eV.unset)
-             }];
-           for (const {
-               channel: rV,
-               hasProvided: dV,
-               update: aV
-             }
- ... (147 more removed lines; see GitHub link above)
+             children: [null !== RU ? (0, kD.jsxs)(kD.Fragment, {
+               children: [(0, kD.jsx)("b", {
+                 children: ZU(`${sh}rxHeatPct`, {
+                   pct: String(RU)
+                 })
+               }), (0, kD.jsx)("span", {
+                 className: ZR()("Baf2RxBand", CU),
+                 children: ZU(`${sh}rxBand_${CU}`)
+               })]
+             }) : (0, kD.jsx)("b", {
+               children: ZU(`${sh}rxHeat`)
+             }), null !== VU && (0, kD.jsx)("span", {
+               className: ZR()("Baf2RxSettle", {
+                 Bad: kU
+               }),
+               children: VU
+ ... (8 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7024-L7108` → after: `L11094-L11105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11094-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11094-L11105) · [Before (L7024-L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7024-L7108)

```diff
-                 }
-                 return ["", ""]
-               }(fP),
-               LV = function() {
-                 const VV = "u" > typeof navigator ? navigator : void 0;
-                 return (null == VV ? void 0 : VV.brave) ? {
-                   brave: !0
-                 } : {}
-               }(),
-               TV = {};
-             lP(PV) || (TV.detectGoogleSearchApp = PV);
-             const wV = {},
-               nV = null === (fV = navigator) || void 0 === fV || null === (fV = fV.userAgentData) || void 0 === fV ? void 0 : fV.platform,
-               eV = null === (IV = navigator) || void 0 === IV ? void 0 : IV.maxTouchPoints,
-               sV = null == yX || null === (SV = yX.screen) || void 0 === SV ? void 0 : SV.width,
-               YV = null == yX || null === (gV = yX.screen) || void 0 === gV ? void 0 : gV.height,
- ... (69 more removed lines; see GitHub link above)
+                 })
+               })]
+             })]
+           }), (0, kD.jsx)(YT, {
+             max: Xk,
+             bands: rh,
+             ticks: ah,
+             now: RU,
+             settle: DU,
+             settleTone: kU ? "bad" : null,
+             onExplain: () => {
+               MU(`${sh}rxWhy_heat`)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7110-L7152` → after: `L11107-L11119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11107-L11119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11107-L11119) · [Before (L7110-L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7110-L7152)

```diff
-           SV = JI({}, gV, cV, bV, sp(sp({}, TV), SV)), SV.$is_identified = this._isIdentified(), sP(this.config.property_denylist) ? GI(this.config.property_denylist, (function(VV) {
-             delete SV[VV]
-           })) : oI.error(ic + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
-           const wV = this.config.sanitize_properties;
-           wV && (oI.error(ac), SV = wV(SV, VV));
-           const nV = this._hasPersonProcessing();
-           return SV.$process_person_profile = nV, nV && !fV && this._requirePersonProcessing("_calculate_event_properties"), SV
-         }
-         _calculate_set_once_properties(VV) {
-           let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-             PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           var tV;
-           if (!this.persistence || !this._hasPersonProcessing()) return VV;
-           if (this._personProcessingSetOncePropertiesSent && !PV) return VV;
-           const pV = this.persistence.get_initial_props(),
-             fV = null === (tV = this.sessionPropsManager) || void 0 === tV ? void 0 : tV.getSetOnceProps();
- ... (27 more removed lines; see GitHub link above)
+           })]
+         }), (0, kD.jsx)(Oh, {
+           stats: pU,
+           t: ZU,
+           explain: MU
+         }), mU > 0 && (0, kD.jsx)("button", {
+           type: "button",
+           className: "Baf2RxPerPellet",
+           onClick: () => {
+             MU(`${sh}rxWhy_perPellet`)
+           },
+           children: ZU(`${sh}rxPerPellet`, {
+             amount: kM(mU)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7154-L7228` → after: `L11121-L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11121-L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11121-L11170) · [Before (L7154-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7154-L7228)

```diff
-         }
-         _clearSessionRegisteredProps() {
-           this._sessionRegisteredPropKeys.forEach((VV => {
-             var XV;
-             null === (XV = this.sessionPersistence) || void 0 === XV || XV.unregister(VV)
-           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
-         }
-         _persistSessionRegisteredPropKeys() {
-           var VV;
-           if (!this._sessionRegisteredPropertiesStorageKey) return;
-           if ("memory" === this.config.persistence || (null === (VV = this.sessionPersistence) || void 0 === VV ? void 0 : VV._disabled) || !KS._is_supported()) return void KS._remove(this._sessionRegisteredPropertiesStorageKey);
-           const XV = [];
-           this._sessionRegisteredPropKeys.forEach((VV => XV.push(VV))), XV.length > 0 ? KS._set(this._sessionRegisteredPropertiesStorageKey, XV) : KS._remove(this._sessionRegisteredPropertiesStorageKey)
-         }
-         getFeatureFlag(VV, XV) {
-           var PV;
- ... (59 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+ 
+     function Gh(UU, oU) {
+       var yU;
+       if (!UU.baf2RxStore) return {
+         note: oU(`${sh}rxUpTo`, {
+           amount: kM(UU.baf2RxMaxNow)
+         }),
+         share: void 0
+       };
+       const [qU, RU] = UU.baf2RxStore, DU = RU > 0 ? qU / RU : 0, VU = String(Math.floor(100 * DU)), kU = null !== (yU = UU.baf2RxStoreNetPerS) && void 0 !== yU ? yU : 0, MU = function(UU) {
+         var oU, yU;
+         const [qU, RU] = null !== (oU = UU.baf2RxStore) && void 0 !== oU ? oU : [0, 0], DU = null !== (yU = UU.baf2RxStoreNetPerS) && void 0 !== yU ? yU : 0;
+         return RU > 0 && qU >= RU - 1 ? "running" === UU.baf2RxState ? `${XT}rxStoreFull` : `${XT}rxStoreFullOnly` : DU > .05 ? `${XT}rxStoreLine` : DU < -.05 ? "running" === UU.baf2RxState ? `${XT}rxStoreUsesMore` : `${XT}rxStoreDraining` : `${XT}rxStorePct`
+ ... (34 more added lines; see GitHub link above)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7230-L7235` → after: `L11172-L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11172-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11172-L11183) · [Before (L7230-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7230-L7235)

```diff
-         }
-         getActiveMatchingSurveys(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           this.surveys ? this.surveys.getActiveMatchingSurveys(VV, XV) : VV([], {
-             isLoaded: !1,
-             error: dc
+         } else if (null !== DU) VU = oU(`${sh}rxWaterRunsOut`, {
+           time: DD(oU, DU)
+         });
+         else if (qU.waterBeside > 0) VU = oU(`${sh}rxCryoPlusWater`, {
+           rate: ST(qU.waterBeside)
+         });
+         else {
+           const UU = function(UU) {
+             return UU.inPerS <= 0 ? "rxWaterNoSupply" : UU.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
+           }(qU);
+           kU = "rxWaterNoSupply" === UU, VU = oU(`${sh}${UU}`, {
+             amount: kM(qU.stored)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7238-L7265` → after: `L11186-L11416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11186-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11186-L11416) · [Before (L7238-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7238-L7265)

```diff
-         onActiveMatchingSurveysChanged(VV) {
-           return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(VV) : (VV([], {
-             isLoaded: !1,
-             error: dc
-           }), () => {})
-         }
-         renderSurvey(VV, XV) {
-           var PV;
-           null === (PV = this.surveys) || void 0 === PV || PV.renderSurvey(VV, XV)
-         }
-         displaySurvey(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wc;
-           var PV;
-           null === (PV = this.surveys) || void 0 === PV || PV.displaySurvey(VV, XV)
-         }
-         cancelPendingSurvey(VV) {
- ... (12 more removed lines; see GitHub link above)
+         return {
+           kind: RU ? "Cryo" : "Water",
+           label: oU(RU ? `${sh}rxCryo` : `${sh}rxWater`),
+           number: `${ST(qU.usePerS)}/s`,
+           preview: yU ? `${ST(yU.coolPerS)}/s` : null,
+           note: VU,
+           tone: "noWater" === UU.baf2RxState ? "danger" : kU ? "warn" : (MU = qU.pct, ZU = DU, MU < 100 ? "danger" : null === ZU ? null : ZU < 300 ? "danger" : "warn"),
+           share: qU.pct / 100,
+           why: RU ? `${sh}rxWhy_cryo` : `${sh}rxWhy_water`,
+           short: qU.pct < 100
+         };
+         var MU, ZU
+       }(DU, RU, qU), hU = oM(DU, VU.waste, kU), PU = Gh(DU, RU), pU = Uh(DU, DU.baf2RxTarget), mU = ZU && Math.abs(pU.settle - DU.baf2RxHeat) >= 3, CU = qU ? qU.pelletsPerMin / 60 : null;
+       return (0, kD.jsxs)("div", {
+         className: "Baf2RxFlow",
+         children: [(0, kD.jsxs)("div", {
+ ... (215 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7267-L7269` → after: `L11418-L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11418-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11418-L11430) · [Before (L7267-L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7267-L7269)

```diff
-           return null !== (PV = null === (tV = this.surveys) || void 0 === tV ? void 0 : tV.canRenderSurveyAsync(VV, XV)) && void 0 !== PV ? PV : Promise.resolve({
-             visible: !1,
-             disabledReason: dc
+           const {
+             status: qU
+           } = UU;
+           return Vh({
+             left: qU.baf2RxNeed.reduce(((UU, oU) => {
+               let [, yU] = oU;
+               return UU + yU
+             }), 0),
+             bad: qU.baf2RxBad,
+             rods: null !== (oU = null === (yU = UU.plan) || void 0 === yU ? void 0 : yU.rods) && void 0 !== oU ? oU : 0,
+             canFill: Hh(qU, zU),
+             melted: Hh(qU, NU),
+             idle: UU.looks.reduce(((UU, oU) => UU + (oU === Nk ? 1 : 0)), 0)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7271-L7327` → after: `L11432-L11444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11432-L11444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11432-L11444) · [Before (L7271-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7271-L7327)

```diff
-         }
-         _validateIdentifyId(VV) {
-           return !VV || OP(VV) ? (oI.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === VV ? (oI.critical(`The string "${VV}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
-         }
-         identify(VV, XV, PV) {
-           if (!this.__loaded || !this.persistence) return oI.uninitializedWarning("posthog.identify");
-           if (rP(VV) && (VV = VV.toString(), oI.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(VV)) return;
-           if (!this._requirePersonProcessing("posthog.identify")) return;
-           this._syncCookielessIdentity();
-           const tV = this.get_distinct_id(),
-             pV = this.persistence.syncCookieProperties() && this.get_distinct_id() !== tV,
-             fV = this._processCookieIdentityChange(!1),
-             IV = this.persistence._beginCookieSyncSuppression();
-           let SV = !1;
-           try {
-             const tV = this.get_distinct_id();
- ... (41 more removed lines; see GitHub link above)
+         }(kU) : null,
+         OU = ZU && null !== aU && ("ok" === aU.tone || "info" === aU.tone),
+         JU = KU ? function(UU) {
+           const oU = 0 !== (UU.baf2RxFlags & bU),
+             yU = UU.baf2RxHeat < ak;
+           return 0 !== (UU.baf2RxFlags & NU) || yU && (oU || !UU.baf2RxFormed) ? null : UU.baf2RxFormed && !oU ? {
+             key: `${dk}rxApartScram`,
+             params: {}
+           } : {
+             key: `${dk}rxApartCooling`,
+             params: {
+               pct: String(ak)
+             }
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7330-L7342` → after: `L11593-L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11593-L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11593-L11722) · [Before (L7330-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7330-L7342)

```diff
-         setPersonProperties(VV, XV) {
-           if (!VV && !XV) return;
-           if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
-           const PV = Sc(this.get_distinct_id(), VV, XV);
-           this._cachedPersonProperties !== PV ? (this.setPersonPropertiesForFlags({
-             $set: VV || {},
-             $set_once: XV || {}
-           }, !0), this.capture("$set", {
-             $set: VV || {},
-             $set_once: XV || {}
-           }) && (this._cachedPersonProperties = PV)) : oI.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
-         }
-         unsetPersonProperties(VV) {
+       }
+     }
+ 
+     function Nh(UU) {
+       let {
+         requests: oU,
+         store: yU,
+         power: RU,
+         water: DU,
+         reactor: VU,
+         battery: kU,
+         collider: MU,
+         terminal: ZU,
+         quests: nU,
+         tutorial: TU,
+         close: hU,
+ ... (114 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7344-L7349` → after: `L11724-L11756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11724-L11756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11724-L11756) · [Before (L7344-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7344-L7349)

```diff
-           const PV = (sP(VV) ? VV : [VV]).filter((VV => EP(VV) && VV.length > 0));
-           0 !== PV.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (XV = this.featureFlags) || void 0 === XV || XV.unsetPersonPropertiesForFlags(PV, !0), this.capture("$set", {
-             $unset: PV
-           }), this._cachedPersonProperties = null)
-         }
-         group(VV, XV, PV) {
+           const UU = this.sizes.get(DU.element);
+           let oU = "no";
+           if (UU && UU.width > 0) {
+             const RU = DU.x * yU,
+               VU = DU.y * qU - DU.liftRem * this.remPx;
+             this.fit(RU, VU, UU.width, UU.height) || (oU = DU.dot && this.fit(RU, VU, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
+           }(null !== (RU = DU.element.dataset.crowded) && void 0 !== RU ? RU : "no") !== oU && ("no" === oU ? delete DU.element.dataset.crowded : DU.element.dataset.crowded = oU), "hidden" !== oU && (0, zh.c)(DU.element, DU.x, DU.y)
+         }
+         oU.length = 0
+       }
+       fit(UU, oU, yU, qU) {
+         const RU = UU - yU / 2,
+           DU = UU + yU / 2,
+           VU = oU - qU,
+           kU = this.TT;
+         for (let MU = 0; MU < kU.length; MU += 4)
+ ... (17 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7351-L7368` → after: `L11758-L11759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11758-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11758-L11759) · [Before (L7351-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7351-L7368)

```diff
-           if (!VV || !XV) return void oI.error("posthog.group requires a group type and group key");
-           null === (tV = this.persistence) || void 0 === tV || tV.syncCookieProperties(), this._processCookieIdentityChange();
-           const pV = this.getGroups(),
-             fV = pV[VV] !== XV;
-           if (fV && this.resetGroupPropertiesForFlags(VV), this.register({
-               $groups: sp(sp({}, pV), {}, {
-                 [VV]: XV
-               })
-             }), (fV || PV) && this._hasPersonProcessing()) {
-             const tV = {
-               $group_type: VV,
-               $group_key: XV
-             };
-             PV && (tV.$group_set = PV), this.capture(AX, tV)
-           }
-           PV && this.setGroupPropertiesForFlags({
- ... (2 more removed lines; see GitHub link above)
+           const UU = null !== (oU = this.cards[yU][0]) && void 0 !== oU ? oU : null;
+           UU !== this.watched[yU] && this.watch(yU, UU)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7370-L7378` → after: `L11761-L11807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11761-L11807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11761-L11807) · [Before (L7370-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7370-L7378)

```diff
-         resetGroups() {
-           this.register({
-             $groups: {}
-           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
-         }
-         setPersonPropertiesForFlags(VV) {
-           let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           var PV;
-           null === (PV = this.featureFlags) || void 0 === PV || PV.setPersonPropertiesForFlags(VV, XV)
+         return this.stale && (this.stale = !1, this.measure()), this.list
+       }
+       dispose() {
+         for (let UU = 0; UU < this.watched.length; UU++) this.watch(UU, null);
+         this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
+       }
+       measure() {
+         const UU = this.list;
+         UU.length = 0;
+         for (const oU of this.watched) {
+           if (!oU || oU.closest(".NoRoom")) continue;
+           const yU = oU.getBoundingClientRect();
+           let qU = yU.top,
+             RU = yU.bottom;
+           if (oU === this.watched[0] && this.hud) {
+             const UU = this.hud.getBoundingClientRect();
+ ... (31 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7380-L7383` → after: `L11809-L11824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11809-L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11809-L11824) · [Before (L7380-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7380-L7383)

```diff
-         resetPersonPropertiesForFlags() {
-           let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           var XV;
-           null === (XV = this.featureFlags) || void 0 === XV || XV.resetPersonPropertiesForFlags(VV)
+         this.markers = oU, this.keys = new Set(oU.map((UU => {
+           let {
+             key: oU
+           } = UU;
+           return oU
+         }))), this.notify()
+       }
+       covers(UU) {
+         return this.keys.has(UU)
+       }
+       get() {
+         return this.markers
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7385-L7388` → after: `L11826-L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11826-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11826-L11841) · [Before (L7385-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7385-L7388)

```diff
-         setGroupPropertiesForFlags(VV) {
-           let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           var PV;
-           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (PV = this.featureFlags) || void 0 === PV || PV.setGroupPropertiesForFlags(VV, XV))
+       }
+       bind(UU) {
+         let oU = this.refs.get(UU);
+         return oU || (oU = oU => {
+           const yU = this.elements.get(UU);
+           var qU, RU;
+           yU && (null === (qU = this.onElement) || void 0 === qU || qU.call(this, yU, !1));
+           oU ? (this.elements.set(UU, oU), null === (RU = this.onElement) || void 0 === RU || RU.call(this, oU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
+         }, this.refs.set(UU, oU)), oU
+       }
+       onAfterRender(UU, oU, yU) {
+         for (const qU of this.markers) {
+           const RU = this.elements.get(qU.key);
+           if (!RU) continue;
+           const DU = (0, Bh.d)(RU, UU, oU, qU.pos, 1.05, 24);
+           DU && yU.add(DU, RU, .45, !0)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7390` → after: `L11843-L11867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11843-L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11843-L11867) · [Before (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7390)

```diff
-         resetGroupPropertiesForFlags(VV) {
+       }
+       notify() {
+         for (const UU of this.listeners) UU()
+       }
+     }
+     const Sh = {
+       noFuel: "Coal",
+       outputFull: "Chest",
+       noDeposit: "Iron Deposit",
+       noPower: "Generator",
+       noTree: "Maple Log",
+       noSky: "Sky Tap",
+       noCrops: "Wheat Seeds",
+       noWater: "Fluid Tank",
+       noOutlet: "Fluid Pipe"
+     };
+ ... (9 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7392-L7442` → after: `L11869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11869) · [Before (L7392-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7392-L7442)

```diff
-           null === (XV = this.featureFlags) || void 0 === XV || XV.resetGroupPropertiesForFlags(VV)
-         }
-         reset(VV) {
-           const XV = dP(VV) ? VV : null == VV ? void 0 : VV.resetDeviceID,
-             PV = dP(VV) || null == VV ? void 0 : VV.bootstrap;
-           this._reset(XV, !1, PV)
-         }
-         _reset(VV) {
-           let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             PV = arguments.length > 2 ? arguments[2] : void 0;
-           var tV, pV, fV, IV, SV, gV;
-           if (oI.info("reset"), !this.__loaded) return oI.uninitializedWarning("posthog.reset");
-           const jV = null == PV ? void 0 : PV.sessionID;
-           this.config.bootstrap = PV || (null === (tV = this._originalUserConfig) || void 0 === tV ? void 0 : tV.bootstrap) || {}, null === (pV = this.featureFlags) || void 0 === pV || null === (fV = pV.updateConfig) || void 0 === fV || fV.call(pV, this.config, this._shouldDisabl … [truncated]
-           const ZV = this.get_property(EV),
-             cV = this.get_property(OV),
- ... (35 more removed lines; see GitHub link above)
+           if ("noFuel" === UU) {
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7444-L7497` → after: `L11871-L12095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11871-L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L11871-L12095) · [Before (L7444-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7444-L7497)

```diff
-             this._isConsentTransition = TV, LV && (null === (iV = this.persistence) || void 0 === iV || null === (zV = iV._endCookieSyncSuppression) || void 0 === zV || zV.call(iV, wV))
-           }
-           this.reloadFeatureFlags()
-         }
-         shutdown(VV) {
-           var XV = this;
-           return GP((function*() {
-             if (!XV.__loaded) return void oI.uninitializedWarning("posthog.shutdown");
-             XV._isShutdown = !0, clearTimeout(XV._extensionInitTimeout), XV._extensionInitTimeout = void 0;
-             const VV = XV._featureFlagsReloadingUnsubscribe;
-             XV._featureFlagsReloadingUnsubscribe = void 0;
-             for (const PV of [() => {
-                 var VV;
-                 return null === (VV = XV.sessionRecording) || void 0 === VV ? void 0 : VV.dispose()
-               }, () => {
-                 var VV;
- ... (38 more removed lines; see GitHub link above)
+             const UU = null === (qU = ao[oU]) || void 0 === qU || null === (RU = qU.fuels) || void 0 === RU ? void 0 : RU.find((UU => Eo.includes(UU)));
+             return null !== UU && void 0 !== UU ? UU : Sh.noFuel
+           }
+           return void 0 !== (null === (yU = ao[oU]) || void 0 === yU ? void 0 : yU.cryoMade) ? "noOutlet" === UU ? "Fluid Pipe" : "noInput" === UU ? "Biomass" : Sh[UU] : Sh[UU]
+         }(oU, yU);
+         return (0, kD.jsxs)("div", {
+           className: ZR()("Baf2StallMarker", oU),
+           ref: qU,
+           hidden: !0,
+           children: [DU && (0, kD.jsx)("div", {
+             className: "Baf2StallMarkerIcon",
+             children: (0, kD.jsx)(mR.d, {
+               itemName: DU,
+               amount: 0
+             })
+           }), (0, kD.jsx)("span", {
+ ... (209 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7499-L7530` → after: `L12097-L12102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12097-L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12097-L12102) · [Before (L7499-L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7499-L7530)

```diff
-           }))()
-         }
-         setIdentity(VV, XV) {
-           var PV;
-           delete this.config.identity_claims, this.config.identity_distinct_id = VV, this.config.identity_hash = XV, this.alias(VV), null === (PV = this.conversations) || void 0 === PV || PV._onIdentityChanged()
-         }
-         clearIdentity() {
-           var VV;
-           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (VV = this.conversations) || void 0 === VV || VV._onIdentityCleared()
-         }
-         get_distinct_id() {
-           return this.get_property("distinct_id")
-         }
-         getGroups() {
-           return this.get_property("$groups") || {}
-         }
- ... (16 more removed lines; see GitHub link above)
+             let MU = yU.kind;
+             if (null === MU) {
+               if (MU = oU.kindOf(yU.name), null === MU) continue;
+               yU.kind = MU, yU.slot = MU.take(), yU.hidden = !0, yU.drawn = NaN
+             } else if (qU === yU.drawn && !yU.hidden && !VU) continue;
+             kP(UU, qU), MU.write(yU.slot, qP[0], qP[1], qP[2]), yU.hidden = !1, yU.drawn = qU
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7534-L7568` → after: `L12105-L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12105-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12105-L12151) · [Before (L7534-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7534-L7568)

```diff
-         alias(VV, XV) {
-           return VV === this.get_property("$people_distinct_id") ? (oI.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lP(XV) && (XV = this.get_distinct_id()), VV !== XV ? (this._register_single( … [truncated]
-             alias: VV,
-             distinct_id: XV
-           })) : (oI.warn("alias matches current distinct_id - skipping api call."), this.identify(VV), -1)) : void 0
-         }
-         set_config(VV) {
-           const XV = sp({}, this.config);
-           if (UP(VV)) {
-             var PV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV;
-             JI(this.config, Nc(VV));
-             const UV = this._is_persistence_disabled();
-             if (this.persistence) {
-               const VV = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
-               var nV, eV;
-               if (VV && this.sessionPersistence !== this.persistence && (null === (nV = this.sessionPersistence) || void 0 === nV || nV.remove(), null === (eV = this.sessionPersistence) || void 0 === eV || eV.destroy()), this.persistence.update_config(this.config, XV, UV), VV) th … [truncated]
- ... (19 more removed lines; see GitHub link above)
+         oU.commit()
+       }
+       dispose() {
+         var UU;
+         window.removeEventListener("resize", this.mF), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
+       }
+       setView(UU, oU) {
+         const {
+           cameraDir: yU,
+           lastDir: qU
+         } = this, RU = UU.cameraDirection;
+         for (let nU = 0; nU < 3; nU++) qU[nU] = yU[nU], yU[nU] = RU[nU];
+         const DU = yU[0] * qU[0] + yU[1] * qU[1] + yU[2] * qU[2],
+           VU = Number.isNaN(DU) ? 0 : Math.acos(Math.min(1, Math.max(-1, DU))),
+           {
+             width: kU,
+ ... (31 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7571-L7605` → after: `L12154-L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12154-L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12154-L12173) · [Before (L7571-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7571-L7605)

```diff
-         _overrideSDKInfo(VV, XV) {
-           fV.LIB_NAME = VV, fV.LIB_VERSION = XV
-         }
-         startSessionRecording(VV) {
-           const XV = !0 === VV,
-             PV = {
-               sampling: XV || !!(null == VV ? void 0 : VV.sampling),
-               linked_flag: XV || !!(null == VV ? void 0 : VV.linked_flag),
-               url_trigger: XV || !!(null == VV ? void 0 : VV.url_trigger),
-               event_trigger: XV || !!(null == VV ? void 0 : VV.event_trigger)
-             };
-           var tV, pV, fV, IV, SV;
-           Object.values(PV).some(Boolean) && (null === (tV = this.sessionManager) || void 0 === tV || tV.checkAndGetSessionAndWindowId(), PV.sampling && (null === (pV = this.sessionRecording) || void 0 === pV || pV.overrideSampling()), PV.linked_flag && (null === (fV = this.sessi … [truncated]
-             disable_session_recording: !1
-           })
-         }
- ... (19 more removed lines; see GitHub link above)
+         this.pendingHead === oU.length ? (oU.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > oU.length && (oU.splice(0, this.pendingHead), this.pendingHead = 0)
+       }
+       applyLines(UU, oU) {
+         this.clearIsland(UU.baf2BeltIsland);
+         for (const yU of UU.baf2BeltLineList) this.lines.set(yU[0], RP(UU.baf2BeltIsland, yU, oU));
+         this.shown = [...this.lines.values()]
+       }
+       applyMove(UU, oU, yU) {
+         let {
+           name: qU,
+           pos: RU,
+           idx: DU
+         } = oU;
+         UU.changed = !0, UU.loop && (DP(UU, yU), (0, ky.x)(UU.items, UU.length, yU, UU.cellsPerMs)), null !== qU && null !== RU ? (0, ky.B)(UU.items, UU.length, yP(qU, yU), RU, yU, UU.cellsPerMs) : null !== qU ? UU.items.push(yP(qU, yU)) : UU.items.length > DU && this.release((0, … [truncated]
+       }
+       clearIsland(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7607-L7616` → after: `L12175-L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12175-L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12175-L12388) · [Before (L7607-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7607-L7616)

```diff
-         }
-         addExceptionStep(VV, XV) {
-           var PV;
-           null === (PV = this.exceptions) || void 0 === PV || PV.addExceptionStep(VV, XV)
-         }
-         captureLog(VV) {
-           var XV;
-           null === (XV = this.logs) || void 0 === XV || XV.captureLog(VV)
-         }
-         get logger() {
+       }
+       release(UU) {
+         null !== UU.kind && (UU.kind.release(UU.slot), UU.kind = null, UU.slot = -1, UU.hidden = !0, UU.drawn = NaN)
+       }
+     }
+     var nP = yU(39550),
+       TP = yU(41445);
+ 
+     function hP(UU) {
+       let {
+         depth: oU,
+         store: yU,
+         t: RU
+       } = UU;
+       const DU = function(UU) {
+         const [oU, yU] = (0, qU.useState)(UU.lastPlayerY());
+ ... (198 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7618-L7622` → after: `L12390-L12517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12390-L12517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12390-L12517) · [Before (L7618-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7618-L7622)

```diff
-           return null !== (XV = null === (PV = this.logs) || void 0 === PV ? void 0 : PV.logger) && void 0 !== XV ? XV : VV._noopLogger
-         }
-         startExceptionAutocapture(VV) {
-           this.set_config({
-             capture_exceptions: null == VV || VV
+           if (YR(UU)) return null;
+           const qU = null === (oU = UU.chapters) || void 0 === oU ? void 0 : oU.find((oU => {
+             let [yU] = oU;
+             return yU === UU.tier
+           }));
+           if (!qU) return null;
+           const RU = qU[1].filter((UU => !UU[4]));
+           if (0 === RU.length) return null;
+           const DU = null === (yU = UU.name) || void 0 === yU ? void 0 : yU[0],
+             VU = UU => RU.findIndex((oU => oU[0] === DU && (!UU || !oU[3]))),
+             kU = VU(!0),
+             MU = kU >= 0 ? kU : VU(!1);
+           if (MU >= 0) return [MU + 1, RU.length];
+           const ZU = RU.filter((UU => UU[3])).length;
+           return [Math.min(ZU + 1, RU.length), RU.length]
+         }(RU);
+ ... (112 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7624-L7627` → after: `L12519-L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12519-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12519-L12711) · [Before (L7624-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7624-L7627)

```diff
-         }
-         stopExceptionAutocapture() {
-           this.set_config({
-             capture_exceptions: !1
+         })
+       })
+     }
+     const FP = "baf2ToastView";
+     class eP {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
+         this.covered = UU, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
+       }
+       get() {
+         return this.view
+       }
+       show(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.covered()) return this.covering = {
+           message: UU,
+ ... (177 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7629-L7663` → after: `L12713-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12713-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12713-L12737) · [Before (L7629-L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7629-L7663)

```diff
-         }
-         loadToolbar(VV) {
-           var XV, PV;
-           return null !== (XV = null === (PV = this.toolbar) || void 0 === PV ? void 0 : PV.loadToolbar(VV)) && void 0 !== XV && XV
-         }
-         get_property(VV) {
-           var XV;
-           return null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.props[VV]
-         }
-         getSessionProperty(VV) {
-           var XV;
-           return null === (XV = this.sessionPersistence) || void 0 === XV ? void 0 : XV.props[VV]
-         }
-         toString() {
-           var VV;
-           let XV = null !== (VV = this.config.name) && void 0 !== VV ? VV : hc;
- ... (19 more removed lines; see GitHub link above)
+         })]
+       }, RU.id)
+     }
+     const GP = "baf2GearGauge";
+     class YP {
+       constructor() {
+         this.view = null, this.lingerTimer = null
+       }
+       get() {
+         return this.view
+       }
+       iC(UU) {
+         var oU;
+         if (this.clearLinger(), null === UU.gearPowerKind) return void this.set(null);
+         const yU = "jetpack" === UU.gearPowerKind && (qU = UU.gearChargeState, RU = UU.gearCharge, "flying" === qU || "charging" === qU || "outOfCharge" === qU || "ceiling" === qU || "offPlot" === qU || "noPower" === qU && RU <= 0);
+         var qU, RU;
+ ... (9 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7666-L7667` → after: `L12838-L12871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12838-L12871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12838-L12871) · [Before (L7666-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7666-L7667)

```diff
-         _requirePersonProcessing(VV) {
-           return "never" === this.config.person_profiles ? (oI.error(VV + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(EX, !0), !0)
+       }(yU, oU);
+       return null === qU ? null : (0, kD.jsx)(nP.d, {
+         children: (0, kD.jsx)("div", {
+           className: ZR()("Baf2GearPill SmallTextBold", {
+             NoPower: "noPower" === oU.gearChargeState || "outOfCharge" === oU.gearChargeState
+           }),
+           role: "status",
+           children: qU
+         })
+       })
+     }
+     const xP = (() => {
+       const UU = UU => {
+         const oU = UU * Math.PI / 180;
+         return `${(40*Math.cos(oU)).toFixed(2)} ${(40*Math.sin(oU)).toFixed(2)}`
+       };
+ ... (18 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7669-L7672` → after: `L12873-L12875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12873-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12873-L12875) · [Before (L7669-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7669-L7672)

```diff
-         _is_persistence_disabled() {
-           if ("always" === this.config.cookieless_mode) return !0;
-           const VV = this.consent.isOptedOut();
-           return this.config.disable_persistence || VV && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
+         if (this.changes++, oU) {
+           this.snapshot = [...this.labels.values()];
+           for (const UU of this.listeners) UU()
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7674` → after: `L12877-L12881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12877-L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12877-L12881) · [Before (L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7674)

```diff
-         _sync_opt_out_with_persistence() {
+       }
+       bindCount(UU) {
+         const oU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
+         let yU = this.countRefs.get(oU);
+         return yU || (yU = yU => {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7676-L7699` → after: `L12883-L12910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12883-L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12883-L12910) · [Before (L7676-L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7676-L7699)

```diff
-           const PV = this._is_persistence_disabled();
-           var tV, pV, fV;
-           return this.is_capturing() || null === (tV = this.logs) || void 0 === tV || tV._onOptOut(), (null === (VV = this.persistence) || void 0 === VV ? void 0 : VV._disabled) !== PV && (null === (pV = this.persistence) || void 0 === pV || pV.set_disabled(PV)), (null === (XV =  … [truncated]
-         }
-         opt_in_capturing(XV) {
-           var PV;
-           if ("always" !== this.config.cookieless_mode) {
-             if (this._inCookielessMode()) {
-               var tV, pV, fV, IV, SV, gV;
-               null === (tV = this.sessionRecording) || void 0 === tV || tV.dispose({
-                 discardBufferedEvents: !0
-               }), this._reset(!0, !0), null === (pV = this.sessionManager) || void 0 === pV || pV.destroy(), null === (fV = this.pageViewManager) || void 0 === fV || fV.destroy(), this.sessionManager = new HZ(this), this.pageViewManager = new dg(this), this.persistence && (this.s … [truncated]
-               const XV = null !== (IV = null === (SV = this.config.__extensionClasses) || void 0 === SV ? void 0 : SV.sessionRecording) && void 0 !== IV ? IV : null === (gV = VV.__defaultExtensionClasses) || void 0 === gV ? void 0 : gV.sessionRecording;
-               var jV, ZV;
-               XV && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new XV(this)), this._lastRemoteConfig && (null === (jV = this.sessionRecording) || void 0 === jV || null === (ZV = jV.onRemoteConfig) || void 0 === ZV || ZV.call(jV, this._lastRemoteConfig) … [truncated]
-             }
- ... (8 more removed lines; see GitHub link above)
+           yU ? (this.countElements.set(oU, yU), this.writeCount(UU, null !== (qU = null === (RU = this.labels.get(UU)) || void 0 === RU ? void 0 : RU.count) && void 0 !== qU ? qU : -1)) : (this.countElements.delete(oU), this.countRefs.delete(oU))
+         }, this.countRefs.set(oU, yU)), yU
+       }
+       setCountWords(UU) {
+         this.countWords = UU;
+         for (const [oU, yU] of this.labels) this.writePart(`words|${oU}`, UU(yU.count), yU.count)
+       }
+       writeCount(UU, oU) {
+         this.writePart(`bare|${UU}`, qD(oU), oU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(oU), oU)
+       }
+       writePart(UU, oU, yU) {
+         const qU = this.countElements.get(UU);
+         if (!qU || yU < 0) return;
+         const RU = qU.firstChild;
+         RU && 3 === RU.nodeType && !RU.nextSibling ? RU.nodeValue !== oU && (RU.nodeValue = oU) : qU.textContent !== oU && (qU.textContent = oU)
+       }
+ ... (12 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7701` → after: `L12912-L12916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12912-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12912-L12916) · [Before (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7701)

```diff
-         _enterCookielessMode() {
+       }
+       bind(UU) {
+         let oU = this.refs.get(UU);
+         return oU || (oU = oU => {
+           const yU = this.elements.get(UU);
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7703-L7765` → after: `L12918-L12928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12918-L12928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12918-L12928) · [Before (L7703-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7703-L7765)

```diff
-           const PV = this.sessionRecording;
-           null == PV || PV.dispose({
-             discardBufferedEvents: !0
-           }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
-             distinct_id: OX,
-             $device_id: null
-           }), this._removeExtension(PV), this.sessionRecording = void 0, null === (VV = this.sessionManager) || void 0 === VV || VV.destroy(), null === (XV = this.pageViewManager) || void 0 === XV || XV.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, t … [truncated]
-         }
-         has_opted_in_capturing() {
-           return this.consent.isOptedIn()
-         }
-         has_opted_out_capturing() {
-           return this.consent.isOptedOut()
-         }
-         get_explicit_consent_status() {
-           const VV = this.consent.consent;
- ... (47 more removed lines; see GitHub link above)
+           yU && (null === (qU = this.onElement) || void 0 === qU || qU.call(this, yU, !1));
+           oU ? (this.elements.set(UU, oU), null === (RU = this.onElement) || void 0 === RU || RU.call(this, oU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
+         }, this.refs.set(UU, oU)), oU
+       }
+       onAfterRender(UU, oU, yU, qU) {
+         for (const RU of this.snapshot) {
+           const DU = this.elements.get(RU.key);
+           if (!DU) continue;
+           if (qU(RU.key)) {
+             (0, zh.d)(DU, !0);
+             continue
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7767-L7773` → after: `L12930-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12930-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12930-L12931) · [Before (L7767-L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7767-L7773)

```diff
-           for (const fV of PV)
-             if (pV.properties && KP(pV.properties[fV])) return oI.warn(`Event '${VV.event}' had its '${fV}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
-           return pV
-         }
-         getPageViewId() {
-           var VV;
-           return null === (VV = this.pageViewManager._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
+           const VU = (0, Bh.d)(DU, UU, oU, RU.pos, 1.1, 24);
+           VU && yU.add(VU, DU, 0, !1)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7775-L7778` → after: `L12933-L12943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12933-L12943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L12933-L12943) · [Before (L7775-L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7775-L7778)

```diff
-         captureTraceFeedback(VV, XV) {
-           this.capture("$ai_feedback", {
-             $ai_trace_id: String(VV),
-             $ai_feedback_text: XV
+       }
+     }
+     const zP = (0, qU.memo)((function(UU) {
+         let {
+           item: oU
+         } = UU;
+         return (0, kD.jsx)("div", {
+           className: "Baf2IslandLabelIcon",
+           children: (0, kD.jsx)(mR.d, {
+             itemName: oU,
+             amount: 0
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7781-L7786` → after: `L13039-L13079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13039-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13039-L13079) · [Before (L7781-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7781-L7786)

```diff
-         captureTraceMetric(VV, XV, PV) {
-           this.capture("$ai_metric", {
-             $ai_trace_id: String(VV),
-             $ai_metric_name: XV,
-             $ai_metric_value: String(PV)
-           })
+         this.changed()
+       }
+       all() {
+         return [...this.plans.keys()].map((UU => this.planByKey(UU)))
+       }
+       planAt(UU) {
+         return this.planByKey(LP(UU))
+       }
+       predictSize(UU, oU) {
+         this.predicted.set(LP(UU), oU), this.changed()
+       }
+       unpredict(UU) {
+         this.predicted.delete(LP(UU)) && this.changed()
+       }
+       lastFormed() {
+         return this.formed
+ ... (25 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7788-L7791` → after: `L13081-L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13081-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13081-L13136) · [Before (L7788-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7788-L7791)

```diff
-         _checkLocalStorageForDebug(VV) {
-           const XV = dP(VV) && !VV,
-             PV = kS._is_supported() && "true" === kS._get("ph_debug");
-           return !XV && (!!PV || VV)
+       }
+       dispose() {
+         this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
+       }
+       planByKey(UU) {
+         const oU = this.plans.get(UU);
+         if (!oU) return null;
+         const yU = this.predicted.get(UU);
+         return yU ? {
+           ...oU,
+           box: zy(oU.box, oU.kind, yU[0], yU[1], yU[2])
+         } : oU
+       }
+       changed() {
+         this.version++;
+         for (const UU of this.listeners) UU()
+ ... (40 more added lines; see GitHub link above)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7794-L7828` → after: `L13160-L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13160-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13160-L13162) · [Before (L7794-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7794-L7828)

```diff
-     Mc.__defaultExtensionClasses = {}, Mc._noopLogger = (() => {
-         const VV = () => {};
-         return {
-           trace: VV,
-           debug: VV,
-           info: VV,
-           warn: VV,
-           error: VV,
-           fatal: VV
-         }
-       })(),
-       function(VV, XV) {
-         for (let PV = 0; XV.length > PV; PV++) VV.prototype[XV[PV]] = RI(VV.prototype[XV[PV]])
-       }(Mc, ["identify"]);
-     var Ac = class {
-       constructor(VV) {
- ... (19 more removed lines; see GitHub link above)
+       if (yU) {
+         const DU = Sy(UU.box, [Math.floor(yU[0]), Math.floor(yU[1]), Math.floor(yU[2])]);
+         if (DU >= 0 && (qU(DU) || (RU = DU, "reactor" === UU.kind && "inside" === dy(UU.box, RU) && "Air" === oU(jy(UU.box, RU))))) return DU
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7830-L7832` → after: `L13164-L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13164-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13164-L13177) · [Before (L7830-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7830-L7832)

```diff
-     };
-     const yc = "$copy_autocapture",
-       xc = hI("[AutoCapture]");
+       var RU;
+       const DU = gy(UU.box);
+       for (let VU = 0; VU < DU; VU++)
+         if (qU(VU)) return VU;
+       return -1
+     }
+ 
+     function cP(UU, oU) {
+       return Math.floor(oU / (UU.w * UU.d))
+     }
+ 
+     function iP(UU, oU, yU) {
+       return yU >= 0 && cP(UU, oU) > cP(UU, yU)
+     }
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7835` → after: `L13180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13180) · [Before (L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7835)

```diff
-       return XV.length > VV ? XV.slice(0, VV) + "..." : XV
+       return oU >= 0 && UU.h >= 3 && cP(UU, oU) === UU.h - 1
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7839-L7844` → after: `L13184-L13185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13184-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13184-L13185) · [Before (L7839-L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7839-L7844)

```diff
-       if (VV.previousElementSibling) return VV.previousElementSibling;
-       let XV = VV;
-       do {
-         XV = XV.previousSibling
-       } while (XV && !aS(XV));
-       return XV
+       const oU = sy(UU);
+       return oU === ny || "Collider" === oU || "Laser" === oU || oU.startsWith("_Collider ")
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7846-L7884` → after: `L13187-L13287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13187-L13287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13187-L13287) · [Before (L7846-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7846-L7884)

```diff
-     var Vb = class {
-         _clearPointer() {
-           this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
-         }
-         _isExcludedPointerTarget(VV) {
-           var XV;
-           if (!Sg(VV)) return !0;
-           const PV = null !== (XV = this._refreshConfig().css_selector_ignorelist) && void 0 !== XV ? XV : RS,
-             tV = new Set;
-           let pV = VV;
-           for (; pV;) {
-             if (tV.size >= 1e3 || tV.has(pV)) return !0;
-             tV.add(pV);
-             const VV = pV,
-               XV = BS(VV);
-             if (bP(XV, "ph-no-capture") || bP(XV, "ph-sensitive") || gg(VV) || PV.some((XV => GS(VV, XV)))) return !0;
- ... (23 more removed lines; see GitHub link above)
+ 
+     function op(UU, oU, yU, qU) {
+       if (qU(UU)) return null;
+       if (!EP.every((oU => {
+           let [qU, RU, DU] = oU;
+           const VU = yU([UU[0] + qU, UU[1] + RU, UU[2] + DU]);
+           return null !== VU && !Qy("reactor", VU) && "reactor" !== ry(VU)
+         }))) return null;
+       const RU = Ay("reactor").min,
+         DU = xy([UU[0], UU[1], UU[2]], function(UU, oU) {
+           const yU = oU[0] - (UU[0] + .5),
+             qU = oU[2] - (UU[2] + .5);
+           return Math.abs(yU) >= Math.abs(qU) ? yU >= 0 ? 2 : 4 : qU >= 0 ? 1 : 3
+         }(UU, oU), RU, RU, RU, Ny("reactor", RU)),
+         VU = Iy(DU);
+       let kU = !0;
+ ... (85 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7886-L7899` → after: `L13289-L13352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13289-L13352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13289-L13352) · [Before (L7886-L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7886-L7899)

```diff
-         _recoverClickTarget(VV) {
-           var XV;
-           const PV = this._pointerDown;
-           this._clearPointer();
-           const tV = hS(VV);
-           if ((null == PV ? void 0 : PV.released) && PV.target.isConnected && PV.distinctId === (null === (XV = this._client) || void 0 === XV ? void 0 : XV.distinctId) && VV.pointerId === PV.id && (VV.detail > 0 || "touch" === VV.pointerType || "pen" === VV.pointerType) && 0 === … [truncated]
-             var pV;
-             if (PV.excluded) return null;
-             const VV = null !== (pV = this._refreshConfig().css_selector_ignorelist) && void 0 !== pV ? pV : RS;
-             return [tV, null == mX ? void 0 : mX.documentElement, null == mX ? void 0 : mX.body].some((XV => {
-               if (!XV) return !1;
-               const PV = BS(XV);
-               return bP(PV, "ph-no-capture") || bP(PV, "ph-sensitive") || !Sg(XV) || gg(XV) || VV.some((VV => GS(XV, VV)))
-             })) ? null : PV.target
+         if (yU - this.lastCheckMs < 150) return;
+         this.lastCheckMs = yU;
+         const qU = this.plans.all().filter((UU => {
+             const [yU, qU, RU] = UU.box.ctrl;
+             return (!UU.formed || null !== this.plans.layoutOf(UU.box.ctrl)) && (yU - oU[0]) ** 2 + (qU - oU[1]) ** 2 + (RU - oU[2]) ** 2 <= 2304
+           })),
+           RU = function(UU, oU) {
+             const yU = jP.f.rT,
+               qU = new Map;
+             for (const DU of oU) {
+               const oU = jy(DU.box, 0),
+                 VU = jy(DU.box, gy(DU.box) - 1),
+                 kU = [Math.min(oU[0], VU[0]), Math.min(oU[1], VU[1]), Math.min(oU[2], VU[2])].map((UU => Math.floor(UU / yU))),
+                 MU = [Math.max(oU[0], VU[0]), Math.max(oU[1], VU[1]), Math.max(oU[2], VU[2])].map((UU => Math.floor(UU / yU)));
+               for (let yU = kU[0]; yU <= MU[0]; yU++)
+                 for (let oU = kU[1]; oU <= MU[1]; oU++)
+ ... (48 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7902-L7960` → after: `L13355-L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13355-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13355-L13368) · [Before (L7902-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7902-L7960)

```diff
-         constructor(VV) {
-           this._configSource = VV, this.name = Yc, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
-             enabled: !1,
-             rageclick: !1,
-             maskAllElementAttributes: !1,
-             maskAllText: !1,
-             disableCaptureUrlHashes: !1,
-             remoteRequestsDisabled: !1
-           }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ac(this._config.rageclick), this._elementSelectors = null
-         }
-         setup(VV) {
-           this._compileUrlPatterns(), this._client = VV;
-           const XV = VV.onRemoteConfig(this.onRemoteConfig.bind(this));
-           this._disposed ? XV.dispose() : (this._remoteConfigSubscription = XV, this.startIfEnabled())
-         }
-         dispose() {
- ... (43 more removed lines; see GitHub link above)
+         if (DU && this.startsBattery && this.goal) {
+           const [UU, oU, RU] = this.goal, DU = [];
+           for (const [qU, VU, kU] of Rp) {
+             const MU = [UU + qU, oU + VU, RU + kU];
+             "Air" === yU(MU) && DU.push(MU)
+           }
+           if (DU.length > 0) {
+             var VU;
+             const UU = null !== (VU = qU.get("cell")) && void 0 !== VU ? VU : {
+               draw: {
+                 ghost: "cell",
+                 dim: !1
+               },
+               list: []
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7962-L7968` → after: `L13370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13370) · [Before (L7962-L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7962-L7968)

```diff
-             HI(mX, "copy", VV, {
-               capture: !0
-             }), HI(mX, "cut", VV, {
-               capture: !0
-             }), HI(mX, "paste", VV, {
-               capture: !0
-             })
+             UU.list.push(...DU), qU.set("cell", UU)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7971-L8076` → after: `L13373-L13377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13373-L13377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13373-L13377) · [Before (L7971-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L7971-L8076)

```diff
-         _removeDomEventHandlers() {
-           this._clearPointer(), this._domEventHandler && (null == yX || yX.removeEventListener("blur", this._domEventHandler), GI(["pointerdown", "pointermove", "pointerup", "pointercancel"], (VV => {
-             null == mX || mX.removeEventListener(VV, this._domEventHandler, !0)
-           })), null == mX || mX.removeEventListener("submit", this._domEventHandler, !0), null == mX || mX.removeEventListener("change", this._domEventHandler, !0), null == mX || mX.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._co … [truncated]
-         }
-         startIfEnabled() {
-           this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
-         }
-         onRemoteConfig(VV) {
-           if (this._disposed) return;
-           if (this._hasReceivedConfigResponse = !0, !VV.ok) return void this.startIfEnabled();
-           const XV = VV.config;
-           XV.elementsChainAsString && (this._elementsChainAsString = XV.elementsChainAsString);
-           const PV = XV.autocapture_opt_out;
-           var tV;
-           dP(PV) && (null === (tV = this._client) || void 0 === tV || tV.kv.set("$autocapture_disabled_server_side", PV), this._isDisabledServerSide = PV), this.startIfEnabled()
- ... (90 more removed lines; see GitHub link above)
+         const kU = [...qU.keys()].sort(),
+           MU = [...kU.map((UU => `${UU}:${qU.get(UU).list.join(";")}`)), `cue:${RU.join(";")}`].join("|");
+         if (MU !== this.shownKey) {
+           this.shownKey = MU, this.clearMeshes(UU);
+           for (const oU of kU) {
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L8078-L8254` → after: `L13379-L13382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR13379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L13379-L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/299.js#L13379-L13382) · [Before (L8078-L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/299.js#L8078-L8254)

```diff
-               props: PV,
-               explicitNoCapture: fV,
-               target: IV
-             } = function(VV, XV) {
-               let {
-                 e: PV,
-                 maskAllElementAttributes: tV,
-                 maskAllText: pV,
-                 elementAttributeIgnoreList: fV,
-                 elementsChainAsString: IV,
-                 disableCaptureUrlHashes: SV
-               } = XV;
-               var gV, jV;
-               if (!aS(VV)) return {
-                 props: {}
-               };
- ... (161 more removed lines; see GitHub link above)
+               draw: yU,
+               list: RU
+             } = qU.get(oU);
+             this.meshes.push(this.build(UU, yU, RU))
```
