# Changed — Bundle Modifications Report (Part 007 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `7 / 79` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (255 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 151. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2404-L2415` → after: `L16282-L16283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16282-L16283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16282-L16283) · [Before (L2404-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2404-L2415)

```diff
-       "Pink Strongbed": {
-         positions: [{
-           block: "Pink Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       clamp() {
+         return new iU(fU(this.h), Uo(this.s), Uo(this.l), uU(this.opacity))
```

#### 152. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2417-L2428` → after: `L16285-L16286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16285-L16286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16285-L16286) · [Before (L2417-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2417-L2428)

```diff
-       "Pink Strongbed|meta|rot2": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       displayable() {
+         return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
```

#### 153. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2430-L2441` → after: `L16288-L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16288-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16288-L16590) · [Before (L2430-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2430-L2441)

```diff
-       "Pink Strongbed|meta|rot3": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       formatHsl() {
+         const UU = uU(this.opacity);
+         return `${1===UU?"hsl(":"hsla("}${fU(this.h)}, ${100*Uo(this.s)}%, ${100*Uo(this.l)}%${1===UU?")":`, ${UU})`}`
+       }
+     }));
+     const qo = UU => () => UU;
+ 
+     function Ro(UU, oU) {
+       return function(yU) {
+         return UU + yU * oU
+       }
+     }
+ 
+     function Do(UU) {
+       return 1 === (UU = +UU) ? Vo : function(oU, yU) {
+         return yU - oU ? function(UU, oU, yU) {
+ ... (287 more added lines; see GitHub link above)
```

#### 154. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2443-L2454` → after: `L16592-L16605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16592-L16605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16592-L16605) · [Before (L2443-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2443-L2454)

```diff
-       "Pink Strongbed|meta|rot4": {
-         positions: [{
-           block: "Pink Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pink Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       e: (UU, oU) => UU.toExponential(oU),
+       f: (UU, oU) => UU.toFixed(oU),
+       g: (UU, oU) => UU.toPrecision(oU),
+       o: UU => Math.round(UU).toString(8),
+       p: (UU, oU) => vo(100 * UU, oU),
+       r: vo,
+       s: function(UU, oU) {
+         var yU = No(UU, oU);
+         if (!yU) return Qo = void 0, UU.toPrecision(oU);
+         var qU = yU[0],
+           RU = yU[1],
+           DU = RU - (Qo = 3 * Math.max(-8, Math.min(8, Math.floor(RU / 3)))) + 1,
+           VU = qU.length;
+         return DU === VU ? qU : DU > VU ? qU + new Array(DU - VU + 1).join("0") : DU > 0 ? qU.slice(0, DU) + "." + qU.slice(DU) : "0." + new Array(1 - DU).join("0") + No(UU, Math.max(0, oU + DU - 1))[0]
```

#### 155. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2456-L2467` → after: `L16607-L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16607-L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L16607-L17392) · [Before (L2456-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2456-L2467)

```diff
-       "Gray Strongbed": {
-         positions: [{
-           block: "Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       X: UU => Math.round(UU).toString(16).toUpperCase(),
+       x: UU => Math.round(UU).toString(16)
+     };
+ 
+     function go(UU) {
+       return UU
+     }
+     var Lo, Io, Bo, jo = Array.prototype.map,
+       So = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
+ 
+     function uo(UU) {
+       var oU, yU, qU = void 0 === UU.grouping || void 0 === UU.thousands ? go : (oU = jo.call(UU.grouping, Number), yU = UU.thousands + "", function(UU, qU) {
+           for (var RU = UU.length, DU = [], VU = 0, kU = oU[0], MU = 0; RU > 0 && kU > 0 && (MU + kU + 1 > qU && (kU = Math.max(1, qU - MU)), DU.push(UU.substring(RU -= kU, RU + kU)), !((MU += kU + 1) > qU));) kU = oU[VU = (VU + 1) % oU.length];
+           return DU.reverse().join(yU)
+         }),
+         RU = void 0 === UU.currency ? "" : UU.currency[0] + "",
+ ... (770 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2469-L2480` → after: `L17394-L18214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R17394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L17394-L18214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L17394-L18214) · [Before (L2469-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2469-L2480)

```diff
-       "Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Aq = /^\s*\d+/,
+       Hq = /^%/,
+       bq = /[\\^$*+?|[\]().{}]/g;
+ 
+     function xq(UU, oU, yU) {
+       var qU = UU < 0 ? "-" : "",
+         RU = (qU ? -UU : UU) + "",
+         DU = RU.length;
+       return qU + (DU < yU ? new Array(yU - DU + 1).join(oU) + RU : RU)
+     }
+ 
+     function Nq(UU) {
+       return UU.replace(bq, "\\$&")
+     }
+ 
+     function zq(UU) {
+ ... (805 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2482-L2493` → after: `L18216-L18217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18216-L18217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18216-L18217) · [Before (L2482-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2482-L2493)

```diff
-       "Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       WD = {
+         "@@functional/placeholder": !0
```

#### 158. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2495-L2506` → after: `L18219-L18220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18219-L18220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18219-L18220) · [Before (L2495-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2495-L2506)

```diff
-       "Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       cD = function(UU) {
+         return UU === WD
```

#### 159. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2508-L2519` → after: `L18222-L18225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18222-L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18222-L18225) · [Before (L2508-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2508-L2519)

```diff
-       "Light Gray Strongbed": {
-         positions: [{
-           block: "Light Gray Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       iD = function(UU) {
+         return function oU() {
+           return 0 === arguments.length || 1 === arguments.length && cD(arguments.length <= 0 ? void 0 : arguments[0]) ? oU : UU.apply(void 0, arguments)
+         }
```

#### 160. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2521-L2532` → after: `L18227-L18240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18227-L18240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18227-L18240) · [Before (L2521-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2521-L2532)

```diff
-       "Light Gray Strongbed|meta|rot2": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       fD = function UU(oU, yU) {
+         return 1 === oU ? yU : iD((function() {
+           for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
+           var VU = RU.filter((function(UU) {
+             return UU !== WD
+           })).length;
+           return VU >= oU ? yU.apply(void 0, RU) : UU(oU - VU, iD((function() {
+             for (var UU = arguments.length, oU = new Array(UU), qU = 0; qU < UU; qU++) oU[qU] = arguments[qU];
+             var DU = RU.map((function(UU) {
+               return cD(UU) ? oU.shift() : UU
+             }));
+             return yU.apply(void 0, uD(DU).concat(oU))
+           })))
+         }))
```

#### 161. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2534-L2545` → after: `L18242-L18243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18242-L18243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18242-L18243) · [Before (L2534-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2534-L2545)

```diff
-       "Light Gray Strongbed|meta|rot3": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       UV = function(UU) {
+         return fD(UU.length, UU)
```

#### 162. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2547-L2558` → after: `L18245-L18247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18245-L18247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18245-L18247) · [Before (L2547-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2547-L2558)

```diff
-       "Light Gray Strongbed|meta|rot4": {
-         positions: [{
-           block: "Light Gray Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Light Gray Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       oV = function(UU, oU) {
+         for (var yU = [], qU = UU; qU < oU; ++qU) yU[qU - UU] = qU;
+         return yU
```

#### 163. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2560-L2571` → after: `L18249-L18264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18249-L18264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18249-L18264) · [Before (L2560-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2560-L2571)

```diff
-       "Cyan Strongbed": {
-         positions: [{
-           block: "Cyan Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       yV = UV((function(UU, oU) {
+         return Array.isArray(oU) ? oU.map(UU) : Object.keys(oU).map((function(UU) {
+           return oU[UU]
+         })).map(UU)
+       })),
+       qV = function() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         if (!oU.length) return ED;
+         var qU = oU.reverse(),
+           RU = qU[0],
+           DU = qU.slice(1);
+         return function() {
+           return DU.reduce((function(UU, oU) {
+             return oU(UU)
+           }), RU.apply(void 0, arguments))
+         }
```

#### 164. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2573-L2584` → after: `L18266-L18267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18266-L18267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18266-L18267) · [Before (L2573-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2573-L2584)

```diff
-       "Cyan Strongbed|meta|rot2": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       RV = function(UU) {
+         return Array.isArray(UU) ? UU.reverse() : UU.split("").reverse.join("")
```

#### 165. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2586-L2597` → after: `L18269-L18282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18269-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18269-L18282) · [Before (L2586-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2586-L2597)

```diff
-       "Cyan Strongbed|meta|rot3": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       DV = function(UU) {
+         var oU = null,
+           yU = null;
+         return function() {
+           for (var qU = arguments.length, RU = new Array(qU), DU = 0; DU < qU; DU++) RU[DU] = arguments[DU];
+           return oU && RU.every((function(UU, yU) {
+             return UU === oU[yU]
+           })) ? yU : (oU = RU, yU = UU.apply(void 0, RU))
+         }
+       };
+     const VV = {
+       rangeStep: function(UU, oU, yU) {
+         for (var qU = new(dD())(UU), RU = 0, DU = []; qU.lt(oU) && RU < 1e5;) DU.push(qU.toNumber()), qU = qU.add(yU), RU++;
+         return DU
```

#### 166. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2599-L2610` → after: `L18284-L18285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18284-L18285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18284-L18285) · [Before (L2599-L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2599-L2610)

```diff
-       "Cyan Strongbed|meta|rot4": {
-         positions: [{
-           block: "Cyan Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Cyan Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       getDigitCount: function(UU) {
+         return 0 === UU ? 1 : Math.floor(new(dD())(UU).abs().log(10).toNumber()) + 1
```

#### 167. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2612-L2623` → after: `L18287-L18603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18287-L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18287-L18603) · [Before (L2612-L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2612-L2623)

```diff
-       "Purple Strongbed": {
-         positions: [{
-           block: "Purple Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       interpolateNumber: UV((function(UU, oU, yU) {
+         var qU = +UU;
+         return qU + yU * (+oU - qU)
+       })),
+       uninterpolateNumber: UV((function(UU, oU, yU) {
+         var qU = oU - +UU;
+         return (yU - UU) / (qU = qU || 1 / 0)
+       })),
+       uninterpolateTruncation: UV((function(UU, oU, yU) {
+         var qU = oU - +UU;
+         return qU = qU || 1 / 0, Math.max(0, Math.min(1, (yU - UU) / qU))
+       }))
+     };
+ 
+     function kV(UU) {
+       return function(UU) {
+ ... (301 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2625-L2636` → after: `L18605-L18621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18605-L18621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18605-L18621) · [Before (L2625-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2625-L2636)

```diff
-       "Purple Strongbed|meta|rot2": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       AV = function(UU) {
+         var oU, yU, qU = UU.type.displayName,
+           RU = null !== (oU = UU.type) && void 0 !== oU && oU.defaultProps ? OV(OV({}, UU.type.defaultProps), UU.props) : UU.props,
+           DU = RU.stroke,
+           VU = RU.fill;
+         switch (qU) {
+           case "Line":
+             yU = DU;
+             break;
+           case "Area":
+           case "Radar":
+             yU = DU && "none" !== DU ? DU : VU;
+             break;
+           default:
+             yU = VU
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2638-L2649` → after: `L18623-L18651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18623-L18651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18623-L18651) · [Before (L2638-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2638-L2649)

```diff
-       "Purple Strongbed|meta|rot3": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       HV = function(UU) {
+         var oU = UU.barSize,
+           yU = UU.totalSize,
+           qU = UU.stackGroups,
+           RU = void 0 === qU ? {} : qU;
+         if (!RU) return {};
+         for (var DU = {}, VU = Object.keys(RU), kU = 0, MU = VU.length; kU < MU; kU++)
+           for (var ZU = RU[VU[kU]].stackGroups, nU = Object.keys(ZU), TU = 0, hU = nU.length; TU < hU; TU++) {
+             var PU = ZU[nU[TU]],
+               pU = PU.items,
+               mU = PU.cateAxisId,
+               CU = pU.filter((function(UU) {
+                 return (0, FV.l)(UU.type).indexOf("Bar") >= 0
+               }));
+             if (CU && CU.length) {
+               var wU = CU[0].type.defaultProps,
+ ... (13 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2651-L2662` → after: `L18653-L18713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18653-L18713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18653-L18713) · [Before (L2651-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2651-L2662)

```diff
-       "Purple Strongbed|meta|rot4": {
-         positions: [{
-           block: "Purple Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Purple Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       bV = function(UU) {
+         var oU = UU.barGap,
+           yU = UU.barCategoryGap,
+           qU = UU.bandSize,
+           RU = UU.sizeList,
+           DU = void 0 === RU ? [] : RU,
+           VU = UU.maxBarSize,
+           kU = DU.length;
+         if (kU < 1) return null;
+         var MU, ZU = (0, KV.p)(oU, qU, 0, !0),
+           nU = [];
+         if (DU[0].barSize === +DU[0].barSize) {
+           var TU = !1,
+             hU = qU / kU,
+             PU = DU.reduce((function(UU, oU) {
+               return UU + oU.barSize || 0
+ ... (45 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2664-L2675` → after: `L18715-L18734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18715-L18734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18715-L18734) · [Before (L2664-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2664-L2675)

```diff
-       "Blue Strongbed": {
-         positions: [{
-           block: "Blue Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       xV = function(UU, oU, yU, qU) {
+         var RU = yU.children,
+           DU = yU.width,
+           VU = yU.margin,
+           kU = DU - (VU.left || 0) - (VU.right || 0),
+           MU = (0, eV.c)({
+             children: RU,
+             legendWidth: kU
+           });
+         if (MU) {
+           var ZU = qU || {},
+             nU = ZU.width,
+             TU = ZU.height,
+             hU = MU.align,
+             PU = MU.verticalAlign,
+             pU = MU.layout;
+ ... (4 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2677-L2688` → after: `L18736-L18760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18736-L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18736-L18760) · [Before (L2677-L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2677-L2688)

```diff
-       "Blue Strongbed|meta|rot2": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       NV = function(UU, oU, yU, qU, RU) {
+         var DU = oU.props.children,
+           VU = (0, FV.f)(DU, wV.d).filter((function(UU) {
+             return function(UU, oU, yU) {
+               return !!JD()(oU) || ("horizontal" === UU ? "yAxis" === oU : "vertical" === UU || "x" === yU ? "xAxis" === oU : "y" !== yU || "yAxis" === oU)
+             }(qU, RU, UU.props.direction)
+           }));
+         if (VU && VU.length) {
+           var kU = VU.map((function(UU) {
+             return UU.props.dataKey
+           }));
+           return UU.reduce((function(UU, oU) {
+             var qU = GV(oU, yU);
+             if (JD()(qU)) return UU;
+             var RU = Array.isArray(qU) ? [aD()(qU), sD()(qU)] : [qU, qU],
+               DU = kU.reduce((function(UU, yU) {
+ ... (9 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2690-L2701` → after: `L18762-L18770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18762-L18770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18762-L18770) · [Before (L2690-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2690-L2701)

```diff
-       "Blue Strongbed|meta|rot3": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       zV = function(UU, oU, yU, qU, RU) {
+         var DU = oU.map((function(oU) {
+           return NV(UU, oU, yU, RU, qU)
+         })).filter((function(UU) {
+           return !JD()(UU)
+         }));
+         return DU && DU.length ? DU.reduce((function(UU, oU) {
+           return [Math.min(UU[0], oU[0]), Math.max(UU[1], oU[1])]
+         }), [1 / 0, -1 / 0]) : null
```

#### 174. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2703-L2714` → after: `L18772-L18784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18772-L18784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18772-L18784) · [Before (L2703-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2703-L2714)

```diff
-       "Blue Strongbed|meta|rot4": {
-         positions: [{
-           block: "Blue Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Blue Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       vV = function(UU, oU, yU, qU, RU) {
+         var DU = oU.map((function(oU) {
+           var DU = oU.props.dataKey;
+           return "number" === yU && DU && NV(UU, oU, DU, qU) || YV(UU, DU, yU, RU)
+         }));
+         if ("number" === yU) return DU.reduce((function(UU, oU) {
+           return [Math.min(UU[0], oU[0]), Math.max(UU[1], oU[1])]
+         }), [1 / 0, -1 / 0]);
+         var VU = {};
+         return DU.reduce((function(UU, oU) {
+           for (var yU = 0, qU = oU.length; yU < qU; yU++) VU[oU[yU]] || (VU[oU[yU]] = !0, UU.push(oU[yU]));
+           return UU
+         }), [])
```

#### 175. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2716-L2727` → after: `L18786-L18787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18786-L18787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18786-L18787) · [Before (L2716-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2716-L2727)

```diff
-       "Brown Strongbed": {
-         positions: [{
-           block: "Brown Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       tV = function(UU, oU) {
+         return "horizontal" === UU && "xAxis" === oU || "vertical" === UU && "yAxis" === oU || "centric" === UU && "angleAxis" === oU || "radial" === UU && "radiusAxis" === oU
```

#### 176. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2729-L2740` → after: `L18789-L18796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18789-L18796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18789-L18796) · [Before (L2729-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2729-L2740)

```diff
-       "Brown Strongbed|meta|rot2": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       gV = function(UU, oU, yU, qU) {
+         if (qU) return UU.map((function(UU) {
+           return UU.coordinate
+         }));
+         var RU, DU, VU = UU.map((function(UU) {
+           return UU.coordinate === oU && (RU = !0), UU.coordinate === yU && (DU = !0), UU.coordinate
+         }));
+         return RU || VU.push(oU), DU || VU.push(yU), VU
```

#### 177. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2742-L2753` → after: `L18798-L18835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18798-L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18798-L18835) · [Before (L2742-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2742-L2753)

```diff
-       "Brown Strongbed|meta|rot3": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       LV = function(UU, oU, yU) {
+         if (!UU) return null;
+         var qU = UU.scale,
+           RU = UU.duplicateDomain,
+           DU = UU.type,
+           VU = UU.range,
+           kU = "scaleBand" === UU.realScaleType ? qU.bandwidth() / 2 : 2,
+           MU = (oU || yU) && "category" === DU && qU.bandwidth ? qU.bandwidth() / kU : 0;
+         return MU = "angleAxis" === UU.axisType && (null === VU || void 0 === VU ? void 0 : VU.length) >= 2 ? 2 * (0, KV.z)(VU[0] - VU[1]) * MU : MU, oU && (UU.ticks || UU.niceTicks) ? (UU.ticks || UU.niceTicks).map((function(UU) {
+           var oU = RU ? RU.indexOf(UU) : UU;
+           return {
+             coordinate: qU(oU) + MU,
+             value: UU,
+             offset: MU
+           }
+         })).filter((function(UU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2755-L2766` → after: `L18837-L18846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18837-L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18837-L18846) · [Before (L2755-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2755-L2766)

```diff
-       "Brown Strongbed|meta|rot4": {
-         positions: [{
-           block: "Brown Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Brown Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       IV = new WeakMap,
+       BV = function(UU, oU) {
+         if ("function" !== typeof oU) return UU;
+         IV.has(UU) || IV.set(UU, new WeakMap);
+         var yU = IV.get(UU);
+         if (yU.has(oU)) return yU.get(oU);
+         var qU = function() {
+           UU.apply(void 0, arguments), oU.apply(void 0, arguments)
+         };
+         return yU.set(oU, qU), qU
```

#### 179. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2768-L2779` → after: `L18848-L18881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18848-L18881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18848-L18881) · [Before (L2768-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2768-L2779)

```diff
-       "Green Strongbed": {
-         positions: [{
-           block: "Green Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       jV = function(UU, oU, yU) {
+         var DU = UU.scale,
+           VU = UU.type,
+           kU = UU.layout,
+           MU = UU.axisType;
+         if ("auto" === DU) return "radial" === kU && "radiusAxis" === MU ? {
+           scale: RU.c(),
+           realScaleType: "band"
+         } : "radial" === kU && "angleAxis" === MU ? {
+           scale: Wo(),
+           realScaleType: "linear"
+         } : "category" === VU && oU && (oU.indexOf("LineChart") >= 0 || oU.indexOf("AreaChart") >= 0 || oU.indexOf("ComposedChart") >= 0 && !yU) ? {
+           scale: RU.d(),
+           realScaleType: "point"
+         } : "category" === VU ? {
+           scale: RU.c(),
+ ... (18 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2781-L2792` → after: `L18883-L18894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18883-L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18883-L18894) · [Before (L2781-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2781-L2792)

```diff
-       "Green Strongbed|meta|rot2": {
-         positions: [{
-           block: "Green Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       SV = 1e-4,
+       dV = function(UU) {
+         var oU = UU.domain();
+         if (oU && !(oU.length <= 2)) {
+           var yU = oU.length,
+             qU = UU.range(),
+             RU = Math.min(qU[0], qU[1]) - SV,
+             DU = Math.max(qU[0], qU[1]) + SV,
+             VU = UU(oU[0]),
+             kU = UU(oU[yU - 1]);
+           (VU < RU || VU > DU || kU < RU || kU > DU) && UU.domain([oU[0], oU[yU - 1]])
+         }
```

#### 181. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2794-L2805` → after: `L18896-L18900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18896-L18900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18896-L18900) · [Before (L2794-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2794-L2805)

```diff
-       "Green Strongbed|meta|rot3": {
-         positions: [{
-           block: "Green Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       uV = function(UU, oU) {
+         if (!UU) return null;
+         for (var yU = 0, qU = UU.length; yU < qU; yU++)
+           if (UU[yU].item === oU) return UU[yU].position;
+         return null
```

#### 182. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2807-L2818` → after: `L18902-L18907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18902-L18907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18902-L18907) · [Before (L2807-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2807-L2818)

```diff
-       "Green Strongbed|meta|rot4": {
-         positions: [{
-           block: "Green Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Green Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       XV = function(UU, oU) {
+         if (!oU || 2 !== oU.length || !(0, KV.x)(oU[0]) || !(0, KV.x)(oU[1])) return UU;
+         var yU = Math.min(oU[0], oU[1]),
+           qU = Math.max(oU[0], oU[1]),
+           RU = [UU[0], UU[1]];
+         return (!(0, KV.x)(UU[0]) || UU[0] < yU) && (RU[0] = yU), (!(0, KV.x)(UU[1]) || UU[1] > qU) && (RU[1] = qU), RU[0] > qU && (RU[0] = qU), RU[1] < yU && (RU[1] = yU), RU
```

#### 183. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2820-L2831` → after: `L18909-L18962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18909-L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18909-L18962) · [Before (L2820-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2820-L2831)

```diff
-       "Red Strongbed": {
-         positions: [{
-           block: "Red Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       EV = {
+         sign: function(UU) {
+           var oU = UU.length;
+           if (!(oU <= 0))
+             for (var yU = 0, qU = UU[0].length; yU < qU; ++yU)
+               for (var RU = 0, DU = 0, VU = 0; VU < oU; ++VU) {
+                 var kU = vD()(UU[VU][yU][1]) ? UU[VU][yU][0] : UU[VU][yU][1];
+                 kU >= 0 ? (UU[VU][yU][0] = RU, UU[VU][yU][1] = RU + kU, RU = UU[VU][yU][1]) : (UU[VU][yU][0] = DU, UU[VU][yU][1] = DU + kU, DU = UU[VU][yU][1])
+               }
+         },
+         expand: function(UU, oU) {
+           if ((qU = UU.length) > 0) {
+             for (var yU, qU, RU, DU = 0, VU = UU[0].length; DU < VU; ++DU) {
+               for (RU = yU = 0; yU < qU; ++yU) RU += UU[yU][DU][1] || 0;
+               if (RU)
+                 for (yU = 0; yU < qU; ++yU) UU[yU][DU][1] /= RU
+ ... (38 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2833-L2844` → after: `L18964-L18996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18964-L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18964-L18996) · [Before (L2833-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2833-L2844)

```diff
-       "Red Strongbed|meta|rot2": {
-         positions: [{
-           block: "Red Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       WV = function(UU, oU, yU) {
+         var qU = oU.map((function(UU) {
+             return UU.props.dataKey
+           })),
+           RU = EV[yU],
+           DU = function() {
+             var UU = (0, wD.e)([]),
+               oU = KD,
+               yU = mD,
+               qU = FD;
+ 
+             function RU(RU) {
+               var DU, VU, kU = Array.from(UU.apply(this, arguments), eD),
+                 MU = kU.length,
+                 ZU = -1;
+               for (const UU of RU)
+ ... (17 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2846-L2857` → after: `L18998-L19037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R18998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L18998-L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L18998-L19037) · [Before (L2846-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2846-L2857)

```diff
-       "Red Strongbed|meta|rot3": {
-         positions: [{
-           block: "Red Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       cV = function(UU, oU, yU, qU, RU, DU) {
+         if (!UU) return null;
+         var VU = (DU ? oU.reverse() : oU).reduce((function(UU, oU) {
+           var RU, DU = null !== (RU = oU.type) && void 0 !== RU && RU.defaultProps ? OV(OV({}, oU.type.defaultProps), oU.props) : oU.props,
+             VU = DU.stackId;
+           if (DU.hide) return UU;
+           var kU = DU[yU],
+             MU = UU[kU] || {
+               hasStack: !1,
+               stackGroups: {}
+             };
+           if ((0, KV.v)(VU)) {
+             var ZU = MU.stackGroups[VU] || {
+               numericAxisId: yU,
+               cateAxisId: qU,
+               items: []
+ ... (24 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2859-L2870` → after: `L19039-L19090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19039-L19090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19039-L19090) · [Before (L2859-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2859-L2870)

```diff
-       "Red Strongbed|meta|rot4": {
-         positions: [{
-           block: "Red Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Red Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       iV = function(UU, oU) {
+         var yU = oU.realScaleType,
+           qU = oU.type,
+           RU = oU.tickCount,
+           DU = oU.originalDomain,
+           VU = oU.allowDecimals,
+           kU = yU || oU.scale;
+         if ("auto" !== kU && "linear" !== kU) return null;
+         if (RU && "number" === qU && DU && ("auto" === DU[0] || "auto" === DU[1])) {
+           var MU = UU.domain();
+           if (!MU.length) return null;
+           var ZU = mV(MU, RU, VU);
+           return UU.domain([aD()(ZU), sD()(ZU)]), {
+             niceTicks: ZU
+           }
+         }
+ ... (36 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2872-L2883` → after: `L19092-L19100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19092-L19100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19092-L19100) · [Before (L2872-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2872-L2883)

```diff
-       "Black Strongbed": {
-         positions: [{
-           block: "Black Strongbed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       yk = function(UU) {
+         var oU = UU.numericAxis,
+           yU = oU.scale.domain();
+         if ("number" === oU.type) {
+           var qU = Math.min(yU[0], yU[1]),
+             RU = Math.max(yU[0], yU[1]);
+           return qU <= 0 && RU >= 0 ? 0 : RU < 0 ? RU : qU
+         }
+         return yU[0]
```

#### 188. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2885-L2896` → after: `L19102-L19111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19102-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19102-L19111) · [Before (L2885-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2885-L2896)

```diff
-       "Black Strongbed|meta|rot2": {
-         positions: [{
-           block: "Black Strongbed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       qk = function(UU, oU) {
+         var yU, qU = (null !== (yU = UU.type) && void 0 !== yU && yU.defaultProps ? OV(OV({}, UU.type.defaultProps), UU.props) : UU.props).stackId;
+         if ((0, KV.v)(qU)) {
+           var RU = oU[qU];
+           if (RU) {
+             var DU = RU.items.indexOf(UU);
+             return DU >= 0 ? RU.stackedData[DU] : null
+           }
+         }
+         return null
```

#### 189. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2898-L2909` → after: `L19113-L19124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19113-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19113-L19124) · [Before (L2898-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2898-L2909)

```diff
-       "Black Strongbed|meta|rot3": {
-         positions: [{
-           block: "Black Strongbed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       Rk = function(UU, oU, yU) {
+         return Object.keys(UU).reduce((function(qU, RU) {
+           var DU = UU[RU].stackedData.reduce((function(UU, qU) {
+             var RU = qU.slice(oU, yU + 1).reduce((function(UU, oU) {
+               return [aD()(oU.concat([UU[0]]).filter(KV.x)), sD()(oU.concat([UU[1]]).filter(KV.x))]
+             }), [1 / 0, -1 / 0]);
+             return [Math.min(UU[0], RU[0]), Math.max(UU[1], RU[1])]
+           }), [1 / 0, -1 / 0]);
+           return [Math.min(DU[0], qU[0]), Math.max(DU[1], qU[1])]
+         }), [1 / 0, -1 / 0]).map((function(UU) {
+           return UU === 1 / 0 || UU === -1 / 0 ? 0 : UU
+         }))
```

#### 190. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2911-L2922` → after: `L19126-L19142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19126-L19142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19126-L19142) · [Before (L2911-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2911-L2922)

```diff
-       "Black Strongbed|meta|rot4": {
-         positions: [{
-           block: "Black Strongbed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Black Strongbed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       Dk = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
+       Vk = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
+       kk = function(UU, oU, yU) {
+         if (YD()(UU)) return UU(oU, yU);
+         if (!Array.isArray(UU)) return oU;
+         var qU = [];
+         if ((0, KV.x)(UU[0])) qU[0] = yU ? UU[0] : Math.min(UU[0], oU[0]);
+         else if (Dk.test(UU[0])) {
+           var RU = +Dk.exec(UU[0])[1];
+           qU[0] = oU[0] - RU
+         } else YD()(UU[0]) ? qU[0] = UU[0](oU[0]) : qU[0] = oU[0];
+         if ((0, KV.x)(UU[1])) qU[1] = yU ? UU[1] : Math.max(UU[1], oU[1]);
+         else if (Vk.test(UU[1])) {
+           var DU = +Vk.exec(UU[1])[1];
+           qU[1] = oU[1] + DU
+         } else YD()(UU[1]) ? qU[1] = UU[1](oU[1]) : qU[1] = oU[1];
+ ... (1 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2924-L2935` → after: `L19144-L19159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19144-L19159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19144-L19159) · [Before (L2924-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2924-L2935)

```diff
-       "Leaf Bed": {
-         positions: [{
-           block: "Leaf Bed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head",
-           x: 0,
-           y: 0,
-           z: -1
-         }]
+       Mk = function(UU, oU, yU) {
+         if (UU && UU.scale && UU.scale.bandwidth) {
+           var qU = UU.scale.bandwidth();
+           if (!yU || qU > 0) return qU
+         }
+         if (UU && oU && oU.length >= 2) {
+           for (var RU = jD()(oU, (function(UU) {
+               return UU.coordinate
+             })), DU = 1 / 0, VU = 1, kU = RU.length; VU < kU; VU++) {
+             var MU = RU[VU],
+               ZU = RU[VU - 1];
+             DU = Math.min((MU.coordinate || 0) - (ZU.coordinate || 0), DU)
+           }
+           return DU === 1 / 0 ? 0 : DU
+         }
+         return yU ? void 0 : 0
```

#### 192. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2937-L2948` → after: `L19161-L19162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19161-L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19161-L19162) · [Before (L2937-L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2937-L2948)

```diff
-       "Leaf Bed|meta|rot2": {
-         positions: [{
-           block: "Leaf Bed|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot2",
-           x: -1,
-           y: 0,
-           z: 0
-         }]
+       Zk = function(UU, oU, yU) {
+         return UU && UU.length ? ID()(UU, bD()(yU, "type.defaultProps.domain")) ? oU : UU : oU
```

#### 193. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2950-L2961` → after: `L19164-L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19164-L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19164-L19247) · [Before (L2950-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2950-L2961)

```diff
-       "Leaf Bed|meta|rot3": {
-         positions: [{
-           block: "Leaf Bed|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 1
-         }]
+       nk = function(UU, oU) {
+         var yU = UU.type.defaultProps ? OV(OV({}, UU.type.defaultProps), UU.props) : UU.props,
+           qU = yU.dataKey,
+           RU = yU.name,
+           DU = yU.unit,
+           VU = yU.formatter,
+           kU = yU.tooltipType,
+           MU = yU.chartType,
+           ZU = yU.hide;
+         return OV(OV({}, (0, FV.c)(UU, !1)), {}, {
+           dataKey: qU,
+           unit: DU,
+           formatter: VU,
+           name: RU || qU,
+           color: AV(UU),
+           value: GV(oU, qU),
+ ... (68 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2963-L2974` → after: `L19249-L19256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19249-L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19249-L19256) · [Before (L2963-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2963-L2974)

```diff
-       "Leaf Bed|meta|rot4": {
-         positions: [{
-           block: "Leaf Bed|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Leaf Bed Head|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
-         }]
+       ZU = {
+         position: "absolute",
+         top: "-20000px",
+         left: 0,
+         padding: 0,
+         margin: 0,
+         border: "none",
+         whiteSpace: "pre"
```

#### 195. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2976-L2987` → after: `L19258-L19292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19258-L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19258-L19292) · [Before (L2976-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2976-L2987)

```diff
-       "Vending Machine": {
-         positions: [{
-           block: "Vending Machine",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       nU = "recharts_measurement_span";
+     var TU = function(UU) {
+         var oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         if (void 0 === UU || null === UU || qU.b.isSsr) return {
+           width: 0,
+           height: 0
+         };
+         var yU = function(UU) {
+             var oU = VU({}, UU);
+             return Object.keys(oU).forEach((function(UU) {
+               oU[UU] || delete oU[UU]
+             })), oU
+           }(oU),
+           RU = JSON.stringify({
+             text: UU,
+             copyStyle: yU
+ ... (19 more added lines; see GitHub link above)
```

#### 196. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2989-L3000` → after: `L19294-L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19294-L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19294-L19328) · [Before (L2989-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L2989-L3000)

```diff
-       "Vending Machine|meta|rot2": {
-         positions: [{
-           block: "Vending Machine|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot2",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       hU = function(UU) {
+         return {
+           top: UU.top + window.scrollY - document.documentElement.clientTop,
+           left: UU.left + window.scrollX - document.documentElement.clientLeft
+         }
+       }
+   },
+   6658: (UU, oU, yU) => {
+     yU.d(oU, {
+       D: () => FU,
+       e: () => JU,
+       i: () => aU,
+       m: () => lU,
+       n: () => OU,
+       p: () => eU,
+       s: () => sU,
+ ... (19 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3002-L3013` → after: `L19330-L19331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19330-L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19330-L19331) · [Before (L3002-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3002-L3013)

```diff
-       "Vending Machine|meta|rot3": {
-         positions: [{
-           block: "Vending Machine|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       pU = function(UU) {
+         return RU()(UU) && UU.indexOf("%") === UU.length - 1
```

#### 198. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3015-L3026` → after: `L19333-L19334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19333-L19334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19333-L19334) · [Before (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3015-L3026)

```diff
-       "Vending Machine|meta|rot4": {
-         positions: [{
-           block: "Vending Machine|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Vending Machine Top|meta|rot4",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       mU = function(UU) {
+         return nU()(UU) && !VU()(UU)
```

#### 199. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3028-L3100` → after: `L19336-L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19336-L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19336-L19337) · [Before (L3028-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3028-L3100)

```diff
-       ...br("White"),
-       ...br("Orange"),
-       ...br("Magenta"),
-       ...br("Light Blue"),
-       ...br("Yellow"),
-       ...br("Lime"),
-       ...br("Pink"),
-       ...br("Gray"),
-       ...br("Light Gray"),
-       ...br("Cyan"),
-       ...br("Purple"),
-       ...br("Blue"),
-       ...br("Brown"),
-       ...br("Green"),
-       ...br("Red"),
-       ...br("Black"),
- ... (57 more removed lines; see GitHub link above)
+       CU = function(UU) {
+         return hU()(UU)
```

#### 200. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3102-L3128` → after: `L19339-L19340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19339-L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19339-L19340) · [Before (L3102-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3102-L3128)

```diff
-       "Auto Miner|meta|rot2": {
-         positions: [{
-           block: "Auto Miner|meta|rot2",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot2",
-           x: -1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot2",
-           x: -2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       wU = function(UU) {
+         return mU(UU) || RU()(UU)
```

#### 201. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3130-L3156` → after: `L19342-L19345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19342-L19345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19342-L19345) · [Before (L3130-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3130-L3156)

```diff
-       "Auto Miner|meta|rot3": {
-         positions: [{
-           block: "Auto Miner|meta|rot3",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 1
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot3",
-           x: 0,
-           y: 1,
-           z: 2
- ... (11 more removed lines; see GitHub link above)
+       KU = 0,
+       FU = function(UU) {
+         var oU = ++KU;
+         return "".concat(UU || "").concat(oU)
```

#### 202. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3158-L3184` → after: `L19347-L19355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19347-L19355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19347-L19355) · [Before (L3158-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3158-L3184)

```diff
-       "Auto Miner|meta|rot4": {
-         positions: [{
-           block: "Auto Miner|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Auto Miner Body|meta|rot4",
-           x: 1,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Auto Miner Drill Front|meta|rot4",
-           x: 2,
-           y: 1,
-           z: 0
- ... (11 more removed lines; see GitHub link above)
+       eU = function(UU, oU) {
+         var yU, qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           DU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (!mU(UU) && !RU()(UU)) return qU;
+         if (pU(UU)) {
+           var kU = UU.indexOf("%");
+           yU = oU * parseFloat(UU.slice(0, kU)) / 100
+         } else yU = +UU;
+         return VU()(yU) && (yU = qU), DU && yU > oU && (yU = oU), yU
```

#### 203. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3186-L3300` → after: `L19357-L19366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19357-L19366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19357-L19366) · [Before (L3186-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3186-L3300)

```diff
-       ... function() {
-         const rr = "Lunite Auto Miner";
-         return {
-           [rr]: {
-             positions: [{
-               block: rr,
-               x: 0,
-               y: 0,
-               z: 0
-             }, {
-               block: "_Lunite Auto Miner Body",
-               x: 0,
-               y: 1,
-               z: -1
-             }, {
-               block: "_Lunite Auto Miner Drill Front",
- ... (99 more removed lines; see GitHub link above)
+       lU = function(UU) {
+         if (!UU) return null;
+         var oU = Object.keys(UU);
+         return oU && oU.length ? UU[oU[0]] : null
+       },
+       sU = function(UU) {
+         if (!Array.isArray(UU)) return !1;
+         for (var oU = UU.length, yU = {}, qU = 0; qU < oU; qU++) {
+           if (yU[UU[qU]]) return !0;
+           yU[UU[qU]] = !0
```

#### 204. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3302-L3338` → after: `L19368-L19374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19368-L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19368-L19374) · [Before (L3302-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3302-L3338)

```diff
-       }(),
-       ... function() {
-         const rr = {
-             1: rr => ({
-               x: 0,
-               z: rr
-             }),
-             2: rr => ({
-               x: rr,
-               z: 0
-             }),
-             3: rr => ({
-               x: 0,
-               z: -rr
-             }),
-             4: rr => ({
- ... (21 more removed lines; see GitHub link above)
+         return !1
+       },
+       rU = function(UU, oU) {
+         return mU(UU) && mU(oU) ? function(yU) {
+           return UU + yU * (oU - UU)
+         } : function() {
+           return oU
```

#### 205. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3340-L3369` → after: `L19376-L19391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19376-L19391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19376-L19391) · [Before (L3340-L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3340-L3369)

```diff
-         return Lr
-       }(),
-       ... function() {
-         const rr = {};
-         for (let Lr = 1; Lr <= pr.l; Lr++) {
-           const tr = (0, pr.mc)(Lr),
-             sr = pr.o[Lr - 1],
-             Kr = [{
-               block: tr,
-               x: 0,
-               y: 0,
-               z: 0
-             }];
-           for (const rr of pr.h)
-             for (let Lr = 1; Lr <= sr; Lr++) {
-               if ("southwest" === rr && 1 === Lr) continue;
- ... (14 more removed lines; see GitHub link above)
+       };
+ 
+     function aU(UU, oU, yU) {
+       return UU && UU.length ? UU.find((function(UU) {
+         return UU && ("function" === typeof oU ? oU(UU) : MU()(UU, oU)) === yU
+       })) : null
+     }
+     var OU = function(UU) {
+         if (!UU || !UU.length) return null;
+         for (var oU = UU.length, yU = 0, qU = 0, RU = 0, DU = 0, VU = 1 / 0, kU = -1 / 0, MU = 0, ZU = 0, nU = 0; nU < oU; nU++) yU += MU = UU[nU].cx || 0, qU += ZU = UU[nU].cy || 0, RU += MU * ZU, DU += MU * MU, VU = Math.min(VU, MU), kU = Math.max(kU, MU);
+         var TU = oU * DU !== yU * yU ? (oU * RU - yU * qU) / (oU * DU - yU * yU) : 0;
+         return {
+           xmin: VU,
+           xmax: kU,
+           a: TU,
+           b: (qU - TU * yU) / oU
```

#### 206. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3442-L3463` → after: `L19394-L19405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19394-L19405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19394-L19405) · [Before (L3442-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3442-L3463)

```diff
-       "Solar Panel|meta|rot4": {
-         positions: [{
-           block: "Solar Panel|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE|meta|rot4",
-           x: 0,
-           y: 0,
-           z: 1
-         }, {
-           block: "_Solar Panel NW|meta|rot4",
-           x: 1,
-           y: 0,
-           z: 0
- ... (6 more removed lines; see GitHub link above)
+       JU = function(UU, oU) {
+         return mU(UU) && mU(oU) ? UU - oU : RU()(UU) && RU()(oU) ? UU.localeCompare(oU) : UU instanceof Date && oU instanceof Date ? UU.getTime() - oU.getTime() : String(UU).localeCompare(String(oU))
+       }
+   },
+   7456: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU
+     });
+     var qU = {
+       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
+       get: function(UU) {
+         return qU[UU]
```

#### 207. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3465-L3481` → after: `L19407-L19414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19407-L19414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19407-L19414) · [Before (L3465-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3465-L3481)

```diff
-       "Homestead Core": {
-         positions: [{
-           block: "Homestead Core",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Homestead Core Mid",
-           x: 0,
-           y: 1,
-           z: 0
-         }, {
-           block: "_Homestead Core Top",
-           x: 0,
-           y: 2,
-           z: 0
- ... (1 more removed lines; see GitHub link above)
+       set: function(UU, oU) {
+         if ("string" === typeof UU) qU[UU] = oU;
+         else {
+           var yU = Object.keys(UU);
+           yU && yU.length && yU.forEach((function(oU) {
+             qU[oU] = UU[oU]
+           }))
+         }
```

#### 208. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3483` → after: `L19416-L19442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19416-L19442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19416-L19442) · [Before (L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3483)

```diff
-     };
+     }
+   },
+   7707: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU
+     });
+     var qU = function(UU, oU) {
+       var yU = UU.alwaysShow,
+         qU = UU.ifOverflow;
+       return yU && (qU = "extendDomain"), qU === oU
+     }
+   },
+   6897: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+ ... (11 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3486-L3642` → after: `L19445-L19458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19445-L19458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19445-L19458) · [Before (L3486-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3486-L3642)

```diff
-       return {
-         [`${rr} Banner`]: {
-           positions: [{
-             block: `${rr} Banner`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${rr} Banner Flag|meta|rot1|bot`,
-             x: 0,
-             y: 1,
-             z: 0
-           }]
-         },
-         [`${rr} Banner|meta|rot2|bot`]: {
-           positions: [{
- ... (141 more removed lines; see GitHub link above)
+       return qU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, qU(UU)
+     }
+ 
+     function RU(UU, oU) {
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
+         }))), yU.push.apply(yU, qU)
```

#### 210. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3647-L3740` → after: `L19464-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19464-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19464-L19470) · [Before (L3647-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3647-L3740)

```diff
-       const Lr = (0, Kr.qc)(rr);
-       return {
-         [Lr]: {
-           positions: [{
-             block: Lr,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${Lr} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${Lr} Top Right`,
-             x: -1,
- ... (78 more removed lines; see GitHub link above)
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? RU(Object(yU), !0).forEach((function(oU) {
+           VU(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : RU(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
+         }))
```

#### 211. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3744-L3812` → after: `L19475-L19518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19475-L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19475-L19518) · [Before (L3744-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3744-L3812)

```diff
-     function Sr(rr) {
-       const Lr = `_${rr} Back`,
-         tr = `_${rr} Dish`;
-       return {
-         [rr]: {
-           positions: [{
-             block: rr,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: Lr,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
- ... (53 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU) {
+       return (oU = function(UU) {
+         var oU = function(UU, oU) {
+           if ("object" != qU(UU) || !UU) return UU;
+           var yU = UU[Symbol.toPrimitive];
+           if (void 0 !== yU) {
+             var RU = yU.call(UU, oU || "default");
+             if ("object" != qU(RU)) return RU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === oU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == qU(oU) ? oU : oU + ""
+       }(oU)) in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+         enumerable: !0,
+ ... (28 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3814-L3818` → after: `L19520-L19575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19520-L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19520-L19575) · [Before (L3814-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3814-L3818)

```diff
-             block: `${tr}|meta|rot4`,
-             x: 1,
-             y: 1,
-             z: 0
-           }]
+             x: RU,
+             y: DU
+           });
+         if (VU <= 0) return {
+           radius: VU
+         };
+         var kU = (yU - RU) / VU,
+           ZU = Math.acos(kU);
+         return qU > DU && (ZU = 2 * Math.PI - ZU), {
+           radius: VU,
+           angle: MU(ZU),
+           angleInRadian: ZU
+         }
+       },
+       TU = function(UU, oU) {
+         var yU = oU.startAngle,
+ ... (40 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3824-L3844` → after: `L19633-L19637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19633-L19637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19633-L19637) · [Before (L3824-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3824-L3844)

```diff
-       const Lr = `Small ${rr} Pod`;
-       return {
-         [Lr]: {
-           positions: [{
-             block: Lr,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${rr} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${rr} Pod Top`,
-             x: 0,
- ... (5 more removed lines; see GitHub link above)
+       return lU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, lU(UU)
```

#### 214. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3846-L3849` → after: `L19639-L19675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19639-L19675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19639-L19675) · [Before (L3846-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3846-L3849)

```diff
-     for (const yr in Cr) {
-       for (const rr of Cr[yr].positions)
-         if (rr.id = sr.i[rr.block].id, yr === rr.block && (0 !== rr.x || 0 !== rr.y || 0 !== rr.z)) throw new Error(`Multiblock "${yr}" has main block "${rr.block}" at non-origin position (${rr.x}, ${rr.y}, ${rr.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       Cr[sr.i[yr].id] = Cr[yr]
+     var sU = {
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
+       },
+ ... (21 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3851-L3857` → after: `L19677-L19720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19677-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19677-L19720) · [Before (L3851-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3851-L3857)

```diff
-     const Nr = {};
-     for (const yr in Cr)
-       for (const {
-           block: rr,
-           x: Lr,
-           y: tr,
-           z: pr
+ 
+     function YU(UU, oU) {
+       var yU = GU(UU, oU);
+       return yU && yU[0]
+     }
+     var QU = function(UU) {
+         if (!UU || !UU.props) return !1;
+         var oU = UU.props,
+           yU = oU.width,
+           qU = oU.height;
+         return !(!(0, mU.x)(yU) || yU <= 0 || !(0, mU.x)(qU) || qU <= 0)
+       },
+       AU = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       HU = function(UU) {
+         return UU && UU.type && MU()(UU.type) && AU.indexOf(UU.type) >= 0
+       },
+ ... (28 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3859-L3866` → after: `L19722-L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19722-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19722-L19759) · [Before (L3859-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3859-L3866)

```diff
-         of Cr[yr].positions) {
-         const Kr = {
-           mainMultiblock: yr,
-           compX: Lr,
-           compY: tr,
-           compZ: pr
-         };
-         Nr[rr] = Kr, Nr[sr.i[rr].id] = Kr
+         return !0
+       },
+       zU = function(UU, oU) {
+         if (VU()(UU) && VU()(oU)) return !0;
+         if (!VU()(UU) && !VU()(oU)) {
+           var yU = UU.props || {},
+             qU = yU.children,
+             RU = eU(yU, KU),
+             DU = oU.props || {},
+             kU = DU.children,
+             MU = eU(DU, FU);
+           return qU && kU ? (0, CU.e)(RU, MU) && NU(qU, kU) : !qU && !kU && (0, CU.e)(RU, MU)
+         }
+         return !1
+       },
+       vU = function(UU, oU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3869` → after: `L19762-L19774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19762-L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19762-L19774) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3869)

```diff
-   40460: (rr, Lr, tr) => {
+   6922: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       for (var yU in UU)
+         if ({}.hasOwnProperty.call(UU, yU) && (!{}.hasOwnProperty.call(oU, yU) || UU[yU] !== oU[yU])) return !1;
+       for (var qU in oU)
+         if ({}.hasOwnProperty.call(oU, qU) && !{}.hasOwnProperty.call(UU, qU)) return !1;
+       return !0
+     }
+     yU.d(oU, {
+       e: () => qU
+     })
+   },
+   7677: (UU, oU, yU) => {
```

#### 218. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3874-L3883` → after: `L19778-L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19778-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19778-L19780) · [Before (L3874-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3874-L3883)

```diff
-     var pr = tr(10657),
-       sr = tr(10706),
-       Kr = tr(10709);
-     const Cr = sr.r.map((rr => {
-       let {
-         dx: Lr,
-         dz: tr
-       } = rr;
-       return [Lr, 0, tr]
-     }));
+     var qU = yU(7525),
+       RU = yU(7606),
+       DU = yU(6904);
```

#### 219. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3886-L3887` → after: `L19783-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19783-L19787) · [Before (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3886-L3887)

```diff
-       const Lr = pr.i[rr];
-       return !!Lr && rr !== pr.e && !Lr.model && !Lr.oq && !1 !== Lr.solid && !Lr.Fe
+       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, VU(UU)
```

#### 220. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3889-L3898` → after: `L19789-L19796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19789-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19789-L19796) · [Before (L3889-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3889-L3898)

```diff
-     class kr {
-       constructor(rr) {
-         this.model = rr, this.reshapeOffsets = [...Cr, [0, -1, 0]]
-       }
-       handles(rr) {
-         const Lr = pr.i[rr];
-         return (null === Lr || void 0 === Lr ? void 0 : Lr.model) === this.model && void 0 !== Lr.attachedTop
-       }
-       affects(rr) {
-         return this.handles(rr) || br(rr) || (0, Kr.t)(pr.i[rr])
+ 
+     function kU(UU, oU) {
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+           return Object.getOwnPropertyDescriptor(UU, oU).enumerable
+         }))), yU.push.apply(yU, qU)
```

#### 221. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3900-L3912` → after: `L19798-L19808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19798-L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19798-L19808) · [Before (L3900-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3900-L3912)

```diff
-       shape(rr, Lr, tr, Cr, kr) {
-         let Sr = this.handles(rr(Lr, tr + 1, Cr)) ? sr.j : 0;
-         return sr.r.forEach(((kr, Rr) => {
-           let {
-             dx: Nr,
-             dz: yr
-           } = kr;
-           const qr = rr(Lr + Nr, tr, Cr + yr);
-           (this.handles(qr) || br(qr) || function(rr, Lr) {
-             const tr = pr.i[rr];
-             return (0, Kr.t)(tr) && (0, Kr.q)(tr.meta.rot) === (0 !== sr.r[Lr].dx)
-           }(qr, Rr)) && (Sr |= 1 << Rr)
-         })), (0, pr.m)((0, sr.l)(pr.i[kr].meta.rootName, Sr))
+       return yU
+     }
+ 
+     function MU(UU) {
+       for (var oU = 1; oU < arguments.length; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? kU(Object(yU), !0).forEach((function(oU) {
+           ZU(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : kU(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
+         }))
```

#### 222. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3915-L3937` → after: `L19812-L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19812-L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19812-L19851) · [Before (L3915-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3915-L3937)

```diff
-   },
-   40234: (rr, Lr, tr) => {
-     function pr(rr, Lr) {
-       var tr;
-       Lr || (Lr = {});
-       const pr = null !== (tr = Lr.customAttributes) && void 0 !== tr ? tr : {};
-       var sr, Kr, Cr;
-       "Gun" === (null === rr || void 0 === rr ? void 0 : rr.type) && (pr.shotsLeft = null !== (sr = null !== (Kr = pr.shotsLeft) && void 0 !== Kr ? Kr : null === (Cr = pr.gunStats) || void 0 === Cr ? void 0 : Cr.clipSize) && void 0 !== sr ? sr : rr.clipSize);
-       if (pr.enchantmentTier && (pr.enchantmentTier = pr.enchantmentTier.toString()), pr.enchantments)
-         for (const Nr in pr.enchantments) {
-           const rr = pr.enchantments[Nr];
-           if ("number" !== typeof rr) {
-             const Lr = parseInt(rr);
-             isNaN(Lr) || Lr < 0 ? pr.enchantments[Nr] = void 0 : pr.enchantments[Nr] = Lr > 1e9 ? 1e9 : Lr
-           }
-         }
- ... (7 more removed lines; see GitHub link above)
+ 
+     function ZU(UU, oU, yU) {
+       return (oU = function(UU) {
+         var oU = function(UU, oU) {
+           if ("object" != VU(UU) || !UU) return UU;
+           var yU = UU[Symbol.toPrimitive];
+           if (void 0 !== yU) {
+             var qU = yU.call(UU, oU || "default");
+             if ("object" != VU(qU)) return qU;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === oU ? String : Number)(UU)
+         }(UU, "string");
+         return "symbol" == VU(oU) ? oU : oU + ""
+       }(oU)) in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+ ... (24 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3939-L3943` → after: `L19853-L19867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19853-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19853-L19867) · [Before (L3939-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3939-L3943)

```diff
-           const Lr = rr.icon,
-             tr = rr.description;
-           var br, kr, Sr, Rr;
-           if ("string" !== typeof Lr) pr.enchantmentData[Nr].icon = null !== (br = null === Lr || void 0 === Lr || null === (kr = Lr.toString) || void 0 === kr ? void 0 : kr.call(Lr)) && void 0 !== br ? br : void 0;
-           if ("string" !== typeof tr) pr.enchantmentData[Nr].description = null !== (Sr = null === tr || void 0 === tr || null === (Rr = tr.toString) || void 0 === Rr ? void 0 : Rr.call(tr)) && void 0 !== Sr ? Sr : void 0
+         })))
+       }), []) : (yU || []).map((function(UU) {
+         var oU = UU.item,
+           yU = oU.type.defaultProps,
+           qU = void 0 !== yU ? MU(MU({}, yU), oU.props) : {},
+           DU = qU.dataKey,
+           VU = qU.name,
+           kU = qU.legendType;
+         return {
+           inactive: qU.hide,
+           dataKey: DU,
+           type: hU.iconType || kU || "square",
+           color: (0, RU.H)(oU),
+           value: VU || DU,
+           payload: qU
```

#### 224. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3945` → after: `L19869-L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19869-L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19869-L19872) · [Before (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3945)

```diff
-       return Lr.customAttributes = pr, Lr
+       })), MU(MU(MU({}, hU), qU.c.getWithHeight(ZU, VU)), {}, {
+         payload: nU,
+         item: ZU
+       })
```

#### 225. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3948-L3949` → after: `L19877-L19886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19877-L19886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19877-L19886) · [Before (L3948-L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3948-L3949)

```diff
-       b: () => pr
-     })
+       c: () => kU
+     });
+     var qU = yU(7466),
+       RU = yU.n(qU),
+       DU = yU(6739),
+       VU = yU.n(DU);
+ 
+     function kU(UU, oU, yU) {
+       return !0 === oU ? RU()(UU, yU) : VU()(oU) ? RU()(UU, oU) : UU
+     }
```

#### 226. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3951` → after: `L19888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19888) · [Before (L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3951)

```diff
-   40453: (rr, Lr, tr) => {
+   6931: (UU, oU, yU) => {
```

#### 227. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3954-L3957` → after: `L19891-L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19891-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19891-L19894) · [Before (L3954-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3954-L3957)

```diff
-       f: () => Zr,
-       j: () => kr,
-       k: () => Nr,
-       m: () => lr
+       h: () => ZU,
+       l: () => kU,
+       m: () => TU,
+       p: () => hU
```

#### 228. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3959-L3963` → after: `L19896-L19898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19896-L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19896-L19898) · [Before (L3959-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3959-L3963)

```diff
-     var pr = tr(10657),
-       sr = tr(10687),
-       Kr = tr(40460);
-     const Cr = (0, pr.m)("Noticeboard"),
-       br = (0, pr.m)("Standing Noticeboard|meta|rot4|lrud");
+     var qU = yU(68),
+       RU = yU(6586),
+       DU = yU.n(RU);
```

#### 229. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3966` → after: `L19901-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19901-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19901-L19905) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3966)

```diff
-       return Cr <= rr && rr <= br
+       return VU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
+         return typeof UU
+       } : function(UU) {
+         return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
+       }, VU(UU)
```

#### 230. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3968-L3972` → after: `L19907-L19953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19907-L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19907-L19953) · [Before (L3968-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3968-L3972)

```diff
-     const Sr = new Uint8Array(br - Cr + 1);
-     for (let fr = Cr; fr <= br; fr++) Sr[fr - Cr] = (0, sr.n)(pr.i[fr].meta.metaStr);
-     const Rr = 64,
-       Nr = Rr * Rr,
-       [yr, qr, Br, ar] = [0, 1, 2, 3];
+     var kU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       MU = ["points", "pathLength"],
+       ZU = {
+         svg: ["viewBox", "children"],
+         polygon: MU,
+         polyline: MU
+       },
+       nU = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       TU = function(UU, oU) {
+         if (!UU || "function" === typeof UU || "boolean" === typeof UU) return null;
+         var yU = UU;
+         if ((0, qU.isValidElement)(UU) && (yU = UU.props), !DU()(yU)) return null;
+         var RU = {};
+         return Object.keys(yU).forEach((function(UU) {
+           nU.includes(UU) && (RU[UU] = oU || function(oU) {
+             return yU[UU](yU, oU)
+ ... (31 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3975-L3976` → after: `L19956-L19983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19956-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19956-L19983) · [Before (L3975-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3975-L3976)

```diff
-       var Lr, tr;
-       return "string" === typeof(null === rr || void 0 === rr || null === (Lr = rr.persisted) || void 0 === Lr || null === (tr = Lr.shared) || void 0 === tr ? void 0 : tr.text)
+       if ("object" === typeof UU && null !== UU) {
+         var oU = UU.$$typeof;
+         switch (oU) {
+           case qU:
+             switch (UU = UU.type) {
+               case DU:
+               case kU:
+               case VU:
+               case hU:
+               case PU:
+                 return UU;
+               default:
+                 switch (UU = UU && UU.$$typeof) {
+                   case nU:
+                   case ZU:
+                   case TU:
+ ... (12 more added lines; see GitHub link above)
```

#### 232. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3978-L3980` → after: `L19985-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19985-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19985-L19986) · [Before (L3978-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3978-L3980)

```diff
- 
-     function Zr(rr) {
-       return er(rr) && "" !== rr.persisted.shared.text.trim()
+     yU = Symbol.for("react.module.reference"), oU.isFragment = function(UU) {
+       return wU(UU) === DU
```

#### 233. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3982-L3986` → after: `L19988-L20002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R19988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L19988-L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L19988-L20002) · [Before (L3982-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3982-L3986)

```diff
- 
-     function vr(rr, Lr) {
-       let [tr, , pr] = Lr;
-       const [Kr, , Cr] = sr.t[rr][qr];
-       return tr * Kr + pr * Cr
+   },
+   6911: (UU, oU, yU) => {
+     UU.exports = yU(6916)
+   },
+   6577: (UU, oU, yU) => {
+     function qU(UU) {
+       var oU, yU, RU = "";
+       if ("string" == typeof UU || "number" == typeof UU) RU += UU;
+       else if ("object" == typeof UU)
+         if (Array.isArray(UU)) {
+           var DU = UU.length;
+           for (oU = 0; oU < DU; oU++) UU[oU] && (yU = qU(UU[oU])) && (RU && (RU += " "), RU += yU)
+         } else
+           for (yU in UU) UU[yU] && (RU && (RU += " "), RU += yU);
+       return RU
```

#### 234. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3988-L3990` → after: `L20004-L20009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20004-L20009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20004-L20009) · [Before (L3988-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3988-L3990)

```diff
- 
-     function wr(rr, Lr, tr) {
-       return tr[1] - Lr[1] || vr(rr, Lr) - vr(rr, tr)
+     yU.d(oU, {
+       e: () => RU
+     });
+     const RU = function() {
+       for (var UU, oU, yU = 0, RU = "", DU = arguments.length; yU < DU; yU++)(UU = arguments[yU]) && (oU = qU(UU)) && (RU && (RU += " "), RU += oU);
+       return RU
```

#### 235. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L3993-L3999` → after: `L20020-L20029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20020-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20020-L20029) · [Before (L3993-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L3993-L3999)

```diff
-     function xr(rr, Lr, tr, Kr, br) {
-       var kr;
-       let Rr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr(Lr[0], Lr[1], Lr[2]);
-       if (!(Sr[Rr - Cr] & 1 << tr)) return null;
-       const [Nr, yr, qr] = sr.t[br][tr], Br = [Lr[0] + Nr, Lr[1] + yr, Lr[2] + qr], ar = rr(Br[0], Br[1], Br[2]), er = null === (kr = pr.i[ar]) || void 0 === kr ? void 0 : kr.meta;
-       return (null === er || void 0 === er ? void 0 : er.rootId) === Kr && er.rot === br && Sr[ar - Cr] & 1 << (1 ^ tr) ? Br : null
-     }
+     function DU() {
+       var UU, oU, yU = (0, RU.c)().unknown(void 0),
+         VU = yU.domain,
+         kU = yU.range,
+         MU = 0,
+         ZU = 1,
+         nU = !1,
+         TU = 0,
+         hU = 0,
+         PU = .5;
```

#### 236. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4001-L4025` → after: `L20031-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20031-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20031-L20044) · [Before (L4001-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4001-L4025)

```diff
-     function jr(rr, Lr, tr, Kr) {
-       const Cr = rr(Lr, tr, Kr);
-       if (!kr(Cr)) return null;
-       const {
-         rootId: br,
-         rot: Sr
-       } = pr.i[Cr].meta, Nr = (Lr, tr) => {
-         let pr = Lr,
-           sr = 1;
-         for (let Kr = xr(rr, pr, tr, br, Sr); Kr && sr < Rr; Kr = xr(rr, pr, tr, br, Sr)) pr = Kr, sr++;
-         return {
-           end: pr,
-           cells: sr
-         }
-       }, er = Nr(Nr([Lr, tr, Kr], yr).end, Br).end, Zr = Nr(er, qr).cells, [vr, , wr] = sr.t[Sr][qr];
-       let jr = 1;
- ... (9 more removed lines; see GitHub link above)
+       function pU() {
+         var yU = VU().length,
+           qU = ZU < MU,
+           RU = qU ? ZU : MU,
+           DU = qU ? MU : ZU;
+         UU = (DU - RU) / Math.max(1, yU - TU + 2 * hU), nU && (UU = Math.floor(UU)), RU += (DU - RU - UU * (yU - TU)) * PU, oU = UU * (1 - TU), nU && (RU = Math.round(RU), oU = Math.round(oU));
+         var pU = function(UU, oU, yU) {
+           UU = +UU, oU = +oU, yU = (RU = arguments.length) < 2 ? (oU = UU, UU = 0, 1) : RU < 3 ? 1 : +yU;
+           for (var qU = -1, RU = 0 | Math.max(0, Math.ceil((oU - UU) / yU)), DU = new Array(RU); ++qU < RU;) DU[qU] = UU + qU * yU;
+           return DU
+         }(yU).map((function(oU) {
+           return RU + UU * oU
+         }));
+         return kU(qU ? pU.reverse() : pU)
```

#### 237. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4029-L4043` → after: `L20071-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20071-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20071-L20075) · [Before (L4029-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4029-L4043)

```diff
-     function gr(rr, Lr) {
-       for (const tr of function(rr) {
-           let {
-             anchor: Lr,
-             rot: tr,
-             width: pr,
-             height: Kr
-           } = rr;
-           const [Cr, , br] = sr.t[tr][qr], kr = [];
-           for (let sr = 0; sr < Kr; sr++)
-             for (let rr = 0; rr < pr; rr++) kr.push([Lr[0] + Cr * rr, Lr[1] - sr, Lr[2] + br * rr]);
-           return kr
-         }(rr))
-         if (er(Lr(tr[0], tr[1], tr[2]))) return tr;
-       return null
+     function VU(UU) {
+       var oU = UU.copy;
+       return UU.padding = UU.paddingOuter, delete UU.paddingInner, delete UU.paddingOuter, UU.copy = function() {
+         return VU(oU())
+       }, UU
```

#### 238. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4046-L4072` → after: `L20078-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20078-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20078-L20091) · [Before (L4046-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4046-L4072)

```diff
-     function cr(rr, Lr, tr, sr, Kr) {
-       const Cr = rr(tr, sr, Kr);
-       if (!kr(Cr)) return null;
-       const {
-         rootId: br,
-         rot: Sr
-       } = pr.i[Cr].meta, Rr = [
-         [tr, sr, Kr]
-       ], yr = new Set([Rr[0].join()]);
-       let qr = Rr[0],
-         Br = null;
-       for (let pr = 0; pr < Rr.length; pr++) {
-         const tr = Rr[pr];
-         if (wr(Sr, tr, qr) < 0 && (qr = tr), er(Lr(tr[0], tr[1], tr[2]))) {
-           const Lr = jr(rr, tr[0], tr[1], tr[2]);
-           (!Br || wr(Sr, Lr.anchor, Br.anchor) < 0) && (Br = Lr)
- ... (11 more removed lines; see GitHub link above)
+     function kU() {
+       return VU(DU.apply(null, arguments).paddingInner(1))
+     }
+   },
+   7619: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(UU);
+           break;
+         default:
+           this.range(oU).domain(UU)
```

#### 239. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4076-L4093` → after: `L20096-L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20096-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20096-L20104) · [Before (L4076-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4076-L4093)

```diff
-     function lr(rr, Lr, tr, Cr, br) {
-       if (null !== tr && kr(tr)) {
-         const {
-           rootName: rr,
-           rot: Lr
-         } = pr.i[tr].meta;
-         if (sr.t[Lr].some((rr => {
-             let [Lr, tr, pr] = rr;
-             return Lr === Cr[0] && tr === Cr[1] && pr === Cr[2]
-           }))) return {
-           root: rr,
-           rot: Lr
-         }
-       }
-       const [Sr, Rr] = sr.j[br], Nr = rr(Lr[0] - Sr, Lr[1], Lr[2] - Rr);
-       return {
- ... (2 more removed lines; see GitHub link above)
+     function RU(UU, oU) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof UU ? this.interpolator(UU) : this.range(UU);
+           break;
+         default:
+           this.domain(UU), "function" === typeof oU ? this.interpolator(oU) : this.range(oU)
```

#### 240. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4097` → after: `L20113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20113) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4097)

```diff
-   40446: (rr, Lr, tr) => {
+   7626: (UU, oU, yU) => {
```

#### 241. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4101-L4108` → after: `L20116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20116) · [Before (L4101-L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4101-L4108)

```diff
-       d: () => xr,
-       h: () => cr,
-       l: () => lr,
-       n: () => Br,
-       p: () => Nr,
-       t: () => qr,
-       w: () => fr,
-       y: () => ur
+       d: () => ZU
```

#### 242. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4110-L4316` → after: `L20118-L20144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20118-L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20118-L20144) · [Before (L4110-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4110-L4316)

```diff
-     var pr = tr(7733),
-       sr = tr(39235),
-       Kr = tr(10657);
-     const Cr = (0, Kr.m)("Water"),
-       br = (0, Kr.m)("Lava"),
-       kr = (0, Kr.m)("Air"),
-       Sr = {
-         physicsState: {
-           type: pr.k.CAR,
-           tier: pr.f.KART
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null
-       },
-       Rr = {
- ... (191 more removed lines; see GitHub link above)
+     class qU extends Map {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+             },
+             _key: {
+               value: oU
+             }
+           }), null != UU)
+           for (const [yU, qU] of UU) this.set(yU, qU)
+       }
+       get(UU) {
+         return super.get(RU(this, UU))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4318-L4321` → after: `L20146-L20152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20146-L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20146-L20152) · [Before (L4318-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4318-L4321)

```diff
-     function qr(rr) {
-       for (const Lr of sr.e)
-         if (Nr[Lr].meshItemName === rr) return Lr;
-       return null
+     function RU(UU, oU) {
+       let {
+         _intern: yU,
+         _key: qU
+       } = UU;
+       const RU = qU(oU);
+       return yU.has(RU) ? yU.get(RU) : oU
```

#### 244. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4325-L4330` → after: `L20156-L20161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20156-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20156-L20161) · [Before (L4325-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4325-L4330)

```diff
-       const tr = rr.validBlockIds;
-       if (Array.isArray(tr)) return tr.includes(Lr);
-       if (Lr === kr) return !1;
-       if ("solidBlocks" === tr) return !0 !== Kr.i[Lr].oq;
-       if ("solidBlocksOrFluid" === tr) return !0;
-       throw new Error(`Unsupported validBlockIds for ${Lr}: ${JSON.stringify(tr)}`)
+       let {
+         _intern: yU,
+         _key: qU
+       } = UU;
+       const RU = qU(oU);
+       return yU.has(RU) ? yU.get(RU) : (yU.set(RU, oU), oU)
```

#### 245. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4454-L4456` → after: `L20164-L20170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20164-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20164-L20170) · [Before (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4454-L4456)

```diff
-     function Zr(rr) {
-       var Lr;
-       return null === rr || void 0 === rr ? null : null !== (Lr = er[rr]) && void 0 !== Lr ? Lr : null
+     function VU(UU, oU) {
+       let {
+         _intern: yU,
+         _key: qU
+       } = UU;
+       const RU = qU(oU);
+       return yU.has(RU) && (oU = yU.get(RU), yU.delete(RU)), oU
```

#### 246. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4497-L4498` → after: `L20174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20174) · [Before (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4497-L4498)

```diff
-       var Lr;
-       return null === rr || void 0 === rr ? null : null !== (Lr = wr[rr]) && void 0 !== Lr ? Lr : null
+       return null !== UU && "object" === typeof UU ? UU.valueOf() : UU
```

#### 247. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4500-L4501` → after: `L20176-L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20176-L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20176-L20177) · [Before (L4500-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4500-L4501)

```diff
-     const jr = new Set(Object.values(er).map((rr => rr.physicsState.type))),
-       gr = new Set(Object.values(wr).map((rr => rr.physicsState.type)));
+     var MU = yU(7619);
+     const ZU = Symbol("implicit");
```

#### 248. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4503-L4504` → after: `L20179-L20204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20179-L20204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20179-L20204) · [Before (L4503-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4503-L4504)

```diff
-     function cr(rr) {
-       return jr.has(rr)
+     function nU() {
+       var UU = new qU,
+         oU = [],
+         yU = [],
+         RU = ZU;
+ 
+       function DU(qU) {
+         let DU = UU.get(qU);
+         if (void 0 === DU) {
+           if (RU !== ZU) return RU;
+           UU.set(qU, DU = oU.push(qU) - 1)
+         }
+         return yU[DU % yU.length]
+       }
+       return DU.domain = function(yU) {
+         if (!arguments.length) return oU.slice();
+ ... (10 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4508` → after: `L20214-L20221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20214-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20214-L20221) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4508)

```diff
-       return gr.has(rr)
+       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
+     }
+   },
+   7575: (UU, oU, yU) => {
+     function qU(UU) {
+       return function() {
+         return UU
+       }
```

#### 250. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4512-L4514` → after: `L20237-L20308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20237-L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20237-L20308) · [Before (L4512-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4512-L4514)

```diff
-       return rr === pr.k.DEFAULT || function(rr) {
-         return jr.has(rr) || gr.has(rr)
-       }(rr)
+       this._ += UU[0];
+       for (let oU = 1, yU = UU.length; oU < yU; ++oU) this._ += arguments[oU] + UU[oU]
+     }
+     class MU {
+       constructor(UU) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? kU : function(UU) {
+           let oU = Math.floor(UU);
+           if (!(oU >= 0)) throw new Error(`invalid digits: ${UU}`);
+           if (oU > 15) return kU;
+           const yU = 10 ** oU;
+           return function(UU) {
+             this._ += UU[0];
+             for (let oU = 1, qU = UU.length; oU < qU; ++oU) this._ += Math.round(arguments[oU] * yU) / yU + UU[oU]
+           }
+         }(UU)
+       }
+ ... (56 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4518` → after: `L20312-L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20312-L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20312-L20322) · [Before (L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4518)

```diff
-       return !fr(rr) && rr !== pr.k.SLEEPING
+       let oU = 3;
+       return UU.digits = function(yU) {
+         if (!arguments.length) return oU;
+         if (null == yU) oU = null;
+         else {
+           const UU = Math.floor(yU);
+           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${yU}`);
+           oU = UU
+         }
+         return UU
+       }, () => new MU(oU)
```

#### 252. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4521-L4554` → after: `L20326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20326) · [Before (L4521-L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4521-L4554)

```diff
-   7733: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Cr,
-       d: () => sr,
-       f: () => kr,
-       g: () => Kr,
-       j: () => Sr,
-       k: () => pr,
-       l: () => br
-     });
-     let pr = function(rr) {
-         return rr[rr.DEFAULT = 0] = "DEFAULT", rr[rr.BOAT = 1] = "BOAT", rr[rr.GLIDER = 2] = "GLIDER", rr[rr.BALLOON = 3] = "BALLOON", rr[rr.SLEEPING = 4] = "SLEEPING", rr[rr.RIDING_MOB = 5] = "RIDING_MOB", rr[rr.CAR = 6] = "CAR", rr[rr.HOVERCRAFT = 7] = "HOVERCRAFT", rr
-       }({}),
-       sr = function(rr) {
-         return rr[rr.WOOD = 0] = "WOOD", rr[rr.OBSIDIAN = 1] = "OBSIDIAN", rr[rr.SPEED = 2] = "SPEED", rr
-       }({}),
- ... (18 more removed lines; see GitHub link above)
+   7433: (UU, oU, yU) => {
```

#### 253. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4556-L4559` → after: `L20328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20328) · [Before (L4556-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4556-L4559)

```diff
-       e: () => Kr,
-       i: () => Cr,
-       m: () => sr,
-       q: () => br
+       b: () => DU
```

#### 254. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4561-L4563` → after: `L20330-L20331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20330-L20331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20330-L20331) · [Before (L4561-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4561-L4563)

```diff
-     var pr = tr(391);
-     const sr = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...tr(667).r.map((rr => `${rr} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       Kr = ["Obby RPG"];
+     var qU = !0,
+       RU = "Invariant failed";
```

#### 255. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4565-L4572` → after: `L20333-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R20333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L20333-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/136.js#L20333-L20338) · [Before (L4565-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/136.js#L4565-L4572)

```diff
-     function Cr(rr) {
-       const Lr = rr.indexOf("|");
-       return -1 === Lr ? {
-         item: rr,
-         clientPredictedThrower: null
-       } : {
-         item: rr.slice(0, Lr),
-         clientPredictedThrower: rr.slice(Lr + 1)
+     function DU(UU, oU) {
+       if (!UU) {
+         if (qU) throw new Error(RU);
+         var yU = "function" === typeof oU ? oU() : oU,
+           DU = yU ? "".concat(RU, ": ").concat(yU) : RU;
+         throw new Error(DU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/137.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   7736: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
+   7908: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       Graph: () => LU,
+       debug: () => Hy,
+       default: () => xy,
+       graphlib: () => DU,
+       layout: () => my,
+       util: () => by,
+       version: () => Do
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/137.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/137.js#L8-L47)

```diff
-     const pr = {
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
- ... (24 more removed lines; see GitHub link above)
+     var qU = Object.defineProperty,
+       RU = (UU, oU, yU) => ((UU, oU, yU) => oU in UU ? qU(UU, oU, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: yU
+       }) : UU[oU] = yU)(UU, "symbol" != typeof oU ? oU + "" : oU, yU),
+       DU = {};
+     ((UU, oU) => {
+       for (var yU in oU) qU(UU, yU, {
+         get: oU[yU],
+         enumerable: !0
+       })
+     })(DU, {
+       Graph: () => LU,
+       alg: () => wU
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L50-L148` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L460-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/137.js#L460-L2529) · [Before (L50-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/137.js#L50-L148)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
-       middleTextTop: "",
- ... (83 more removed lines; see GitHub link above)
+       sU = () => 1;
+ 
+     function rU(UU, oU, yU, qU) {
+       return function(UU, oU, yU, qU) {
+         let RU, DU, VU = {},
+           kU = new lU,
+           MU = function(UU) {
+             let oU = UU.v !== RU ? UU.v : UU.w,
+               qU = VU[oU];
+             if (!qU) return;
+             let MU = yU(UU),
+               ZU = DU.distance + MU;
+             if (MU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + MU);
+             ZU < qU.distance && (qU.distance = ZU, qU.predecessor = RU, kU.decrease(oU, ZU))
+           };
+         for (UU.nodes().forEach((function(UU) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L150-L173` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2531-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/137.js#L2531-L2549) · [Before (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/137.js#L150-L173)

```diff
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
-       _health: null,
- ... (8 more removed lines; see GitHub link above)
+       Gy = ["labelpos"];
+ 
+     function Yy(UU) {
+       let oU = new LU({
+           multigraph: !0,
+           compound: !0
+         }),
+         yU = Ay(UU.graph());
+       return oU.setGraph(Object.assign({}, ly, Qy(yU, ey), oo(yU, sy))), UU.nodes().forEach((yU => {
+         let qU = Qy(Ay(UU.node(yU)), ry);
+         Object.keys(ay).forEach((UU => {
+           void 0 === qU[UU] && (qU[UU] = ay[UU])
+         })), oU.setNode(yU, qU);
+         let RU = UU.parent(yU);
+         void 0 !== RU && oU.setParent(yU, RU)
+       })), UU.edges().forEach((yU => {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4-L15) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   7747: (rr, Lr, tr) => {
+   39584: (UU, oU, yU) => {
+     function qU(UU, oU, yU, qU) {
+       return !(yU && !UU.aimable) && (!oU || UU.gun && "head" !== qU)
+     }
+ 
+     function RU(UU) {
+       return Math.max(.1 * UU, 1)
+     }
+ 
+     function DU(UU, oU) {
+       return !UU && oU
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6-L8` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L17-L25) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L6-L8)

```diff
-       e: () => Cr,
-       i: () => sr,
-       m: () => Kr
+       d: () => DU,
+       h: () => RU,
+       l: () => qU
+     })
+   },
+   39586: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => kU,
+       g: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L10-L13` → after: `L27-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L27-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L27-L55) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L10-L13)

```diff
-     var pr = tr(1894);
-     class sr extends Error {
-       constructor(rr) {
-         super("The game server didn't answer in time"), this.leg = rr, this.name = "SeatRequestTimedOut"
+     let qU = null;
+     const RU = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       DU = {
+         crosshairAccuracy: UU => {
+           const oU = RU.crosshairAccuracy.at(-1);
+           oU ? oU.hook(UU) : qU = UU
+         },
+         turnDamageIndicators: UU => {
+           var oU;
+           null === (oU = RU.turnDamageIndicators.at(-1)) || void 0 === oU || oU.hook(UU)
+         },
+         turnSoundCues: UU => {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L16-L18` → after: `L80-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L80-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L80-L3481) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L16-L18)

```diff
-     const Kr = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
+   },
+   40721: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => TU,
+       f: () => VU
+     });
+     var qU = yU(11146),
+       RU = yU(11120),
+       DU = yU(411);
+     const VU = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+ ... (3386 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L20-L21` → after: `L3483-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3483-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3483-L3642) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+     };
+ 
+     function kU(UU) {
+       return {
+         [`${UU} Banner`]: {
+           positions: [{
+             block: `${UU} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${UU} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+ ... (144 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L23-L24` → after: `L3644-L3740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3644-L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3644-L3740) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+     }
+ 
+     function MU(UU) {
+       const oU = (0, DU.Ec)(UU);
+       return {
+         [oU]: {
+           positions: [{
+             block: oU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${oU} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L26-L28` → after: `L3742-L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3742-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3742-L3819) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const rr of this.waiting) rr()
+     }
+ 
+     function ZU(UU) {
+       const oU = `_${UU} Back`,
+         yU = `_${UU} Dish`;
+       return {
+         [UU]: {
+           positions: [{
+             block: UU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: oU,
+             x: 0,
+             y: 0,
+ ... (62 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L30-L31` → after: `L3821-L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3821-L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3821-L3843) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L30-L31)

```diff
-       remove() {
-         this.count--
+     }
+ 
+     function nU(UU) {
+       const oU = `Small ${UU} Pod`;
+       return {
+         [oU]: {
+           positions: [{
+             block: oU,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${UU} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L33-L41` → after: `L3845-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3845-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3845-L3866) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L33-L41)

```diff
-       whenSlow(rr) {
-         return this.count > 0 || rr.aborted ? Promise.resolve(!rr.aborted) : new Promise((Lr => {
-           const tr = () => {
-             this.waiting.delete(tr), Lr(!rr.aborted)
-           };
-           this.waiting.add(tr), rr.addEventListener("abort", tr, {
-             once: !0
-           })
-         }))
+     }
+     for (const hU in VU) {
+       for (const UU of VU[hU].positions)
+         if (UU.id = RU.i[UU.block].id, hU === UU.block && (0 !== UU.x || 0 !== UU.y || 0 !== UU.z)) throw new Error(`Multiblock "${hU}" has main block "${UU.block}" at non-origin position (${UU.x}, ${UU.y}, ${UU.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       VU[RU.i[hU].id] = VU[hU]
+     }
+     const TU = {};
+     for (const hU in VU)
+       for (const {
+           block: UU,
+           x: oU,
+           y: yU,
+           z: qU
+         }
+         of VU[hU].positions) {
+         const DU = {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L43` → after: `L3868-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3868-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3868-L3888) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L43)

```diff
-     };
+   },
+   41147: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU,
+       h: () => kU
+     });
+     var qU = yU(11120),
+       RU = yU(11164),
+       DU = yU(11170);
+     const VU = RU.t.map((UU => {
+       let {
+         dx: oU,
+         dz: yU
+       } = UU;
+       return [oU, 0, yU]
+     }));
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L46-L54` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3891) · [Before (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L46-L54)

```diff
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new pr.b(45e3, rr), this.slow = new pr.b(8e3, (() => {
-           this.countedSlow = !0, Kr.add()
-         }))
-       }
-       restart() {
-         Kr.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
-       }
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+         this.model = UU, this.reshapeOffsets = [...VU, [0, -1, 0]]
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L56-L57` → after: `L3893-L3895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3893-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3893-L3895) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L56-L57)

```diff
-       answered() {
-         this.stop(), Kr.answer()
+       handles(UU) {
+         const oU = qU.i[UU];
+         return (null === oU || void 0 === oU ? void 0 : oU.model) === this.model && void 0 !== oU.attachedTop
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L59-L60` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3897-L3898) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), Kr.answer()
+       affects(UU) {
+         return this.handles(UU) || kU(UU) || (0, DU.s)(qU.i[UU])
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L62-L63` → after: `L3900-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3900-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3900-L3912) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Kr.remove())
+       shape(UU, oU, yU, VU, MU) {
+         let ZU = this.handles(UU(oU, yU + 1, VU)) ? RU.f : 0;
+         return RU.t.forEach(((MU, nU) => {
+           let {
+             dx: TU,
+             dz: hU
+           } = MU;
+           const PU = UU(oU + TU, yU, VU + hU);
+           (this.handles(PU) || kU(PU) || function(UU, oU) {
+             const yU = qU.i[UU];
+             return (0, DU.s)(yU) && (0, DU.p)(yU.meta.rot) === (0 !== RU.t[oU].dx)
+           }(PU, nU)) && (ZU |= 1 << nU)
+         })), (0, qU.j)((0, RU.j)(qU.i[MU].meta.rootName, ZU))
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L67` → after: `L3916-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3916-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3916-L3946) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L67)

```diff
-   38066: (rr, Lr, tr) => {
+   40941: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       var yU;
+       oU || (oU = {});
+       const qU = null !== (yU = oU.customAttributes) && void 0 !== yU ? yU : {};
+       var RU, DU, VU;
+       "Gun" === (null === UU || void 0 === UU ? void 0 : UU.type) && (qU.shotsLeft = null !== (RU = null !== (DU = qU.shotsLeft) && void 0 !== DU ? DU : null === (VU = qU.gunStats) || void 0 === VU ? void 0 : VU.clipSize) && void 0 !== RU ? RU : UU.clipSize);
+       if (qU.enchantmentTier && (qU.enchantmentTier = qU.enchantmentTier.toString()), qU.enchantments)
+         for (const TU in qU.enchantments) {
+           const UU = qU.enchantments[TU];
+           if ("number" !== typeof UU) {
+             const oU = parseInt(UU);
+             isNaN(oU) || oU < 0 ? qU.enchantments[TU] = void 0 : qU.enchantments[TU] = oU > 1e9 ? 1e9 : oU
+           }
+         }
+       if (qU.enchantmentData)
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L69-L70` → after: `L3948-L3955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3948-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3948-L3955) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L69-L70)

```diff
-       c: () => pr,
-       g: () => sr,
+       d: () => qU
+     })
+   },
+   41143: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => rU,
+       d: () => wU,
+       f: () => MU,
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L72` → after: `L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3957) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L72)

```diff
-       m: () => Cr
+       n: () => aU
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L74-L75` → after: `L3959-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3959-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3959-L3963) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L74-L75)

```diff
-     const pr = 1024,
-       sr = 1024 * pr;
+     var qU = yU(11120),
+       RU = yU(11150),
+       DU = yU(41147);
+     const VU = (0, qU.j)("Noticeboard"),
+       kU = (0, qU.j)("Standing Noticeboard|meta|rot4|lrud");
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L78` → after: `L3966-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3966-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3966-L3976) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L78)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, rr / sr)))
+       return VU <= UU && UU <= kU
+     }
+     const ZU = new Uint8Array(kU - VU + 1);
+     for (let OU = VU; OU <= kU; OU++) ZU[OU - VU] = (0, RU.s)(qU.i[OU].meta.metaStr);
+     const nU = 64,
+       TU = nU * nU,
+       [hU, PU, pU, mU] = [0, 1, 2, 3];
+ 
+     function CU(UU) {
+       var oU, yU;
+       return "string" === typeof(null === UU || void 0 === UU || null === (oU = UU.persisted) || void 0 === oU || null === (yU = oU.shared) || void 0 === yU ? void 0 : yU.text)
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L82` → after: `L3980-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3980-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L3980-L4094) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L82)

```diff
-       return (rr / sr).toFixed(1)
+       return CU(UU) && "" !== UU.persisted.shared.text.trim()
+     }
+ 
+     function KU(UU, oU) {
+       let [yU, , qU] = oU;
+       const [DU, , VU] = RU.A[UU][PU];
+       return yU * DU + qU * VU
+     }
+ 
+     function FU(UU, oU, yU) {
+       return yU[1] - oU[1] || KU(UU, oU) - KU(UU, yU)
+     }
+ 
+     function eU(UU, oU, yU, DU, kU) {
+       var MU;
+       let nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU(oU[0], oU[1], oU[2]);
+ ... (99 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L85` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4097) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L85)

```diff
-   38312: (rr, Lr, tr) => {
+   40547: (UU, oU, yU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L89` → after: `L4100-L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4100-L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4100-L4101) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L89)

```diff
-       f: () => br,
+       g: () => aU,
+       k: () => QU,
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L91-L93` → after: `L4103-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4103-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4103-L4106) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L91-L93)

```diff
-       m: () => Sr,
-       q: () => Rr,
-       r: () => yr
+       l: () => AU,
+       p: () => JU,
+       r: () => bU,
+       v: () => HU
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L95-L105` → after: `L4108-L4571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4108-L4571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4108-L4571) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L95-L105)

```diff
-     var pr = tr(192);
-     const sr = 32 * tr(38066).g,
-       Kr = 6144,
-       Cr = 4608,
-       br = 512,
-       kr = function() {
-         const rr = yr(pr.i.maxChunkHorizAddDistance + 1, pr.i.maxChunkVertAddDistance + 1);
-         let Lr = rr;
-         for (; Nr(Lr) < rr;) Lr++;
-         return Lr
-       }();
+     var qU = yU(7938),
+       RU = yU(40554),
+       DU = yU(411);
+     const VU = {
+         KZ: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(DU.ad.map((UU => [UU, !0]))),
+         pose: "sitting",
+ ... (448 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L108` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4574) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L108)

```diff
-       return Math.floor(sr * rr / Kr)
+       return GU[UU]
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L111-L120` → after: `L4577-L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4577-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4577-L4578) · [Before (L111-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L111-L120)

```diff
-     function Rr(rr) {
-       const Lr = Nr(rr);
-       let tr = pr.i.maxChunkHorizAddDistance,
-         sr = pr.i.maxChunkVertAddDistance;
-       if (yr(tr + 1, sr + 1) <= Lr) return null;
-       for (; yr(tr + 1, sr + 1) > Lr && (tr > 0 || sr > 0);) tr > sr ? tr-- : sr--;
-       return {
-         horizontal: tr,
-         vertical: sr
-       }
+     function QU(UU, oU) {
+       return GU[UU].getAllSettingsForTier(oU)
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L123-L124` → after: `L4581-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4581-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4581-L4585) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L123-L124)

```diff
-     function Nr(rr) {
-       return rr - Math.floor(rr / 6)
+     function* AU() {
+       for (const UU in GU) {
+         const oU = Number(UU);
+         yield oU
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L127-L133` → after: `L4588-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4588-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4588-L4590) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L127-L133)

```diff
-     function yr(rr, Lr) {
-       const tr = Math.max(rr, Lr);
-       let pr = 0;
-       for (let sr = -tr; sr <= tr; sr++)
-         for (let Kr = -tr; Kr <= tr; Kr++)
-           for (let Cr = -tr; Cr <= tr; Cr++) qr(rr, Lr, sr, Kr, Cr) && pr++;
-       return pr
+     function HU(UU, oU, yU) {
+       const qU = oU ? UU.fluidSpeedMultiplier : yU ? UU.landSpeedMultiplier : UU.airSpeedMultiplier;
+       return UU.speedMultiplier * qU
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L136-L138` → after: `L4593-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4593-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4593-L4594) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L136-L138)

```diff
-     function qr(rr, Lr, tr, pr, sr) {
-       const Kr = tr * tr + sr * sr;
-       return rr === Lr ? Kr + pr * pr <= rr * rr : rr > Lr ? Math.abs(pr) <= Lr && Kr + pr * pr <= rr * rr : Kr <= rr * rr && Kr + pr * pr <= Lr * Lr
+     function bU(UU, oU, yU) {
+       return null !== UU.fixedHeading ? UU.fixedHeading : UU.steering ? oU : yU
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L141` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4597) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L141)

```diff
-   38308: (rr, Lr, tr) => {
+   40562: (UU, oU, yU) => {
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L143-L149` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4599) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L143-L149)

```diff
-       c: () => Hr,
-       d: () => Mr,
-       h: () => Xr,
-       i: () => Ir,
-       l: () => Jr,
-       o: () => dr,
-       r: () => Or
+       b: () => VU
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L151-L171` → after: `L4601-L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4601-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4601-L4606) · [Before (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L151-L171)

```diff
-     var pr = tr(192),
-       sr = tr(107),
-       Kr = tr(144),
-       Cr = tr(308),
-       br = tr(4368),
-       kr = tr(5464),
-       Sr = tr(702),
-       Rr = tr(728),
-       Nr = tr(5473),
-       yr = tr(5491),
-       qr = tr(38312),
-       Br = tr(38320),
-       ar = tr(38325);
-     const er = 1048576,
-       Zr = 1024 * er,
-       vr = 400 * er,
- ... (5 more removed lines; see GitHub link above)
+     var qU = yU(422),
+       RU = yU.n(qU),
+       DU = yU(2298);
+     let VU;
+     var kU, MU, ZU, nU, TU, hU, PU, pU, mU;
+     const CU = [1, 2, 0, 8, "c", 155, 7, "e", 6, 57, 255, "length", "undefined", 144, 63, "fromCodePoint", 12, "push", 80, 96, 3, "h", 185, 194, 91, 5, 105, 8191, 88, 13, 14, 4, "b", 188, 42, 221, "i", "g", 237, "d", void 0, 21, 1023, "a", 103, 65536, 10, 55296, 56320, 218, 227,  … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L173-L208` → after: `L4608-L4620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4608-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4608-L4620) · [Before (L173-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L173-L208)

```diff
-     function lr(rr, Lr) {
-       const {
-         os: tr,
-         deviceMemory: pr
-       } = rr;
-       if ("ios" === tr) switch ((0, Cr.d)(rr)) {
-         case "ipad_m":
-           return {
-             footprintBytes: ur(qr.c, Lr), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
-             footprintBytes: cr, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
- ... (20 more removed lines; see GitHub link above)
+     function wU(...UU) {
+       return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
+         for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = '*2%,x"wp^89@DYRt_leHCr05${#i~TFSv.byk6PBf3!Zm=1j]}>Q[|L(+hcNIV?/X&;n:7OJ<uoqEWAUaszKgMd4)`G', UU[CU[1]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[1]].length, UU[CU[9]] = [], UU[CU[7]] = CU[2], UU[CU[8]] = CU[2], UU[CU[6]] = -CU[0 … [truncated]
+           if (UU[-CU[5]] = UU[CU[0]].indexOf(UU[CU[1]][UU[CU[3]]]), UU[-CU[5]] !== -CU[0])
+             if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[-CU[5]];
+             else {
+               YU(UU[CU[6]] += UU[-CU[5]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[CU[8]], UU[CU[8]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+               do {
+                 YU(UU[CU[9]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[CU[8]] -= CU[3])
+               } while (UU[CU[8]] > CU[6]);
+               UU[CU[6]] = -CU[0]
+             } return UU[CU[6]] > -CU[0] && UU[CU[9]].push((UU[CU[7]] | UU[CU[6]] << UU[CU[8]]) & CU[10]), KU(UU[CU[9]])
+       }(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
```

#### 34. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L211-L213` → after: `L4623-L4624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4623-L4624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4623-L4624) · [Before (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L211-L213)

```diff
-     function fr(rr) {
-       var Lr;
-       return vr + (0, Br.f)(null !== (Lr = rr.jsFloor) && void 0 !== Lr ? Lr : null) - Br.d
+     function KU(...UU) {
+       return UU[CU[11]] = CU[0], typeof nU !== CU[12] && nU ? (new nU).decode(new TU(UU[CU[2]])) : typeof hU !== CU[12] && hU ? hU.from(UU[CU[2]]).toString("utf-8") : mU(UU[CU[2]])
```

#### 35. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L216-L218` → after: `L4627-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4627-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4627-L4691) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L216-L218)

```diff
-     function ur(rr) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vr) + rr * wr
-     }
+     function FU() {}
+     YU(kU = {}, MU = ["t}OS&10Xs/T?5zw", 'bo">`.Jq?+^_jRblVL)LkfAevD[Nsk~yi1u^9d^FN?{70"9', "yt)Lu(~DXIzW_I*e", 'r/uQ@sX$Zlw:`}#kd,Wo~[Y/il;a+K2ShLj8a?af"', "g{0x*U<e./P,2gQ3A+>ii", "Z:O}!LdfQD2iuk`_.LJ~X]sy{cfNr_^", "RZ6o.Nl{fCScP{f6`Q8</cBy#R`ISRu{Zf}wrN}H{CNa*", "%;lF@P&5v;MvC … [truncated]
+       var UU, oU, yU, qU = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }];
+       YU(UU = void 0, oU = []);
+       try {
+         YU(UU = Object, oU[CU[17]]("".__proto__.constructor.name))
+       } catch (TU) {}
+       UU: for (yU = CU[2]; yU < qU[CU[11]]; yU++) try {
+ ... (49 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L220-L229` → after: `L4693-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4693-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4693-L4701) · [Before (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L220-L229)

```diff
-     function Hr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dr(),
-         Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kr.siteUsed;
-       if ("android" !== rr.os || "mobileAndroid" === Lr) return !0;
-       const {
-         footprintBytes: tr,
-         basis: pr
-       } = lr(rr, fr(rr));
-       return "android" === pr || tr > 2 * Zr
-     }
+           function qU(...UU) {
+             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = yU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+           }
+           UU[CU[11]] = CU[2],
+             function(...UU) {
+               function yU(...UU) {
+                 for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = [], UU[CU[1]] = CU[2], UU[CU[20]] = UU[CU[2]].length, UU[-CU[41]] = CU[40], UU[CU[25]] = CU[40]); UU[CU[1]] < UU[CU[20]];) YU(UU[-CU[41]] = UU[CU[2]].charCodeAt(UU[CU[1]]++), UU[-CU[41]] >= CU[47] && UU[-CU[41]] <= 56319 &&  … [truncated]
+                 return UU[CU[0]]
+               }
```

#### 37. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L231-L234` → after: `L4703-L4706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4703-L4706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4703-L4706) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L231-L234)

```diff
-     function Er(rr, Lr) {
-       const tr = Math.min(rr, ur(qr.c, Lr));
-       return Lr + Math.max(0, tr - Lr) / 2
-     }
+               function qU(...oU) {
+                 for (YU(oU[CU[11]] = CU[0], oU[CU[43]] = oU[CU[2]].length, oU[CU[32]] = -CU[0], oU[CU[44]] = CU[40], oU[CU[39]] = ""); ++oU[CU[32]] < oU[CU[43]];) oU[CU[44]] = oU[CU[2]][oU[CU[32]]], oU[CU[44]] > 65535 && YU(oU[CU[44]] -= CU[45], oU[CU[39]] += UU[CU[43]](oU[CU[44] … [truncated]
+                 return oU[CU[39]]
+               }
```

#### 38. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L236-L264` → after: `L4708-L4721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4708-L4721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4708-L4721) · [Before (L236-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L236-L264)

```diff
-     function Yr(rr, Lr, tr) {
-       var sr, Kr, Cr, kr, Sr;
-       let Rr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Br = fr(rr);
-       let {
-         footprintBytes: ar,
-         basis: er,
-         namesLimit: Zr
-       } = lr(rr, Br);
-       tr && (ar = Er(ar, Br), er += "+killed", Zr = !0), null !== Lr && ur(Lr, Br) < ar && (ar = ur(Lr, Br), er += "+learned", Zr = !0), er += (0, yr.C)(null !== (sr = rr.x32) && void 0 !== sr ? sr : null) + (0, Nr.f)(null !== (Kr = rr.lowRam) && void 0 !== Kr ? Kr : null) + (0,  … [truncated]
-       const xr = function(rr) {
-           let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vr;
-           const tr = Math.floor((rr - Lr) / wr);
-           return Math.min(qr.c, Math.max(qr.f, tr))
-         }(ar, Br),
-         gr = Zr && xr < qr.c ? Math.min(xr, qr.d) : xr,
- ... (13 more removed lines; see GitHub link above)
+               function RU(...UU) {
+                 if (UU[CU[11]] = CU[0], UU[CU[2]] >= CU[47] && UU[CU[2]] <= 57343) {
+                   function oU(...UU) {
+                     for (YU(UU[CU[11]] = CU[0], UU[CU[52]] = '|kALZS;m<TpB8JY(Xe>=?l6sw9:@Ci"NF%Hh0cK*W2[,/D7r]$x.j`&3n1+v^RIMGd}#EOfPyVqa~5)z4u_QbUg{o!t', UU[-CU[49]] = "" + (UU[CU[2]] || ""), UU[CU[51]] = UU[-CU[49]].length, UU[CU[39]] = [], UU[CU[7]] = CU[2], UU[-CU[53]] = CU[ … [truncated]
+                       if (UU[CU[36]] = UU[CU[52]].indexOf(UU[-CU[49]][UU[-CU[50]]]), UU[CU[36]] !== -CU[0])
+                         if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[CU[36]];
+                         else {
+                           YU(UU[CU[6]] += UU[CU[36]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[-CU[53]], UU[-CU[53]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                           do {
+                             YU(UU[CU[39]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[-CU[53]] -= CU[3])
+                           } while (UU[-CU[53]] > CU[6]);
+                           UU[CU[6]] = -CU[0]
+                         } return UU[CU[6]] > -CU[0] && UU[CU[39]].push((UU[CU[7]] | UU[CU[6]] << UU[-CU[53]]) & CU[10]), KU(UU[CU[39]])
+                   }
```

#### 39. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L266-L278` → after: `L4723-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4723-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4723-L4728) · [Before (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L266-L278)

```diff
-     function Dr() {
-       var rr, Lr, tr;
-       return Fr ??= {
-         os: (0, sr.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, Cr.e)()
-       }, {
-         ...Fr,
-         x32: null !== (rr = (0, yr.z)()) && void 0 !== rr ? rr : void 0,
-         lowRam: null !== (Lr = (0, Nr.e)()) && void 0 !== Lr ? Lr : void 0,
-         jsFloor: null !== (tr = (0, br.c)()) && void 0 !== tr ? tr : void 0
-       }
-     }
+                   function yU(...UU) {
+                     return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = oU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+                   }
+                   throw Error(yU(98) + yU(99) + yU(100) + UU[CU[2]].toString(16).toUpperCase() + (yU(101) + yU(102) + yU(CU[44]) + CU[7]))
+                 }
+               }
```

#### 40. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L280-L282` → after: `L4730-L4732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4730-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4730-L4732) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L280-L282)

```diff
-     function Tr() {
-       return Yr(Dr(), (0, kr.h)(), (0, Sr.J)("wasm").length > 0, Or())
-     }
+               function DU(...oU) {
+                 return oU[CU[11]] = CU[1], UU[CU[43]](oU[CU[2]] >> oU[CU[0]] & CU[14] | CU[54])
+               }
```

#### 41. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L284-L290` → after: `L4734-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4734-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4734-L4890) · [Before (L284-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L284-L290)

```diff
-     function Jr() {
-       return nr ??= (0, ar.k)(Yr(Dr(), null, !1, Or()).chunkCap), nr
-     }
-     const Wr = "wasmMemoryRecord",
-       Pr = {
-         halvedAt: null,
-         reloadSpent: !1
+               function VU(oU) {
+                 var yU;
+                 return (4294967168 & oU) == CU[2] ? UU[CU[43]](oU) : (yU = "", (4294965248 & oU) == CU[2] ? yU = UU[CU[43]](oU >> CU[8] & CU[55] | CU[52]) : (4294901760 & oU) == CU[2] ? YU(RU(oU), yU = UU[CU[43]](oU >> CU[16] & CU[56] | CU[67]), yU += DU(oU, CU[8])) : (4292870144 … [truncated]
+               }
+ 
+               function ZU(...UU) {
+                 for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = yU(UU[CU[2]]), UU[CU[1]] = UU[CU[0]].length, UU[CU[4]] = -CU[0], UU[CU[58]] = CU[40], UU[CU[59]] = ""); ++UU[CU[4]] < UU[CU[1]];) YU(UU[CU[58]] = UU[CU[0]][UU[CU[4]]], UU[CU[59]] += VU(UU[CU[58]]));
+                 return UU[CU[59]]
+               }
+ 
+               function nU(...oU) {
+                 function yU(UU) {
+                   var oU, yU, qU, RU, DU, VU, kU, MU = '[oDgilFCtGqsd6(_S]08<"&vQ^J=LOn.W3KBY`H?Up}Vz2E+5I#uAbxM,wkjr>ac7@/9)|mhfR$y:N!1X%{e;P4~Z*T';
+                   for (YU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = CU[2], DU = CU[2], VU = -CU[0]), kU = CU[2]; kU < yU; kU++) {
+                     var ZU = MU.indexOf(oU[kU]);
+                     if (ZU !== -CU[0])
+ ... (141 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L294-L299` → after: `L4894-L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4894-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4894-L4909) · [Before (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L294-L299)

```diff
-       let rr = null;
-       try {
-         var Lr;
-         rr = JSON.parse(null !== (Lr = (0, Rr.r)((0, Rr.x)(), Wr)) && void 0 !== Lr ? Lr : "null")
-       } catch {
-         return Pr
+       YU = function() {}
+     }
+     VU = (...UU) => {
+       function oU(...UU) {
+         return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = function(...UU) {
+           for (YU(UU[CU[11]] = CU[0], UU[CU[73]] = 'B,=WTt]hlaMvOC%1#&YP2/}0c6~7!*$)3:d(FuJoSz[I;xmU4"qe._rEiypjwLk<QK5?@|VD^ZnGH`Af{R9Xb8N+s>g', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[20]] = UU[CU[32]].length, UU[CU[39]] = [], UU[CU[57]] = CU[2], UU[-CU[44]] = CU[2], UU[-CU[ … [truncated]
+             if (UU[CU[74]] = UU[CU[73]].indexOf(UU[CU[32]][UU[CU[21]]]), UU[CU[74]] !== -CU[0])
+               if (UU[-CU[75]] < CU[2]) UU[-CU[75]] = UU[CU[74]];
+               else {
+                 YU(UU[-CU[75]] += UU[CU[74]] * CU[24], UU[CU[57]] |= UU[-CU[75]] << UU[-CU[44]], UU[-CU[44]] += (UU[-CU[75]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(UU[CU[39]].push(UU[CU[57]] & CU[10]), UU[CU[57]] >>= CU[3], UU[-CU[44]] -= CU[3])
+                 } while (UU[-CU[44]] > CU[6]);
+                 UU[-CU[75]] = -CU[0]
+               } return UU[-CU[75]] > -CU[0] && UU[CU[39]].push((UU[CU[57]] | UU[-CU[75]] << UU[-CU[44]]) & CU[10]), KU(UU[CU[39]])
+         }(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
```

#### 43. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L301-L308` → after: `L4911-L5020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4911-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L4911-L5020) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L301-L308)

```diff
-       if ("object" !== typeof rr || null === rr) return Pr;
-       const {
-         halvedAt: tr,
-         reloadSpent: pr
-       } = rr;
-       return {
-         halvedAt: "number" === typeof tr && Number.isFinite(tr) ? tr : null,
-         reloadSpent: !0 === pr
+       UU[CU[11]] = CU[3], wU(117) in FU && (module.exports = async (UU = () => {
+         throw new Error(wU(118))
+       }) => {
+         function oU(UU) {
+           var oU, yU, qU, RU, DU, VU, kU, MU = 'wO^WXcx"DP3SGErYo4pvm%2#~=sH:dN8(U)7J6*.|LA,znBe<!/9$R?t0Cbf1QZq+I@5ayu;{iKj&l>`T]}k_F[hgMV';
+           for (YU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = CU[2], DU = CU[2], VU = -CU[0]), kU = CU[2]; kU < yU; kU++) {
+             var ZU = MU.indexOf(oU[kU]);
+             if (ZU !== -CU[0])
+               if (VU < CU[2]) VU = ZU;
+               else {
+                 YU(VU += ZU * CU[24], RU |= VU << DU, DU += (VU & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(qU.push(RU & CU[10]), RU >>= CU[3], DU -= CU[3])
+                 } while (DU > CU[6]);
+                 VU = -CU[0]
+               }
+ ... (94 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L310` → after: `L5022-L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5022-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5022-L5035) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L310)

```diff
-     }
+       const nU = aU;
+       if (YU(RU()[oU(CU[66])](nU, eU, JU), nU[CU[0]] = CU[2], UU[CU[46]] = RU()[oU(165)](nU)), !ZU) {
+         function NU(...UU) {
+           for (YU(UU[CU[11]] = CU[0], UU[-CU[111]] = 'v4(CL"/H><n@9yBAuK2w0;q56x7+JQmdO].XDg3|~P`t:&{I^p!b}Mj$lE*R?f%S1#_=hVaY)sco,ezNGZi8WTFrU[k', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[4]] = UU[CU[32]].length, UU[CU[31]] = [], UU[CU[7]] = CU[2], UU[CU[61]] = CU[2], UU[CU[6] … [truncated]
+             if (UU[-CU[112]] = UU[-CU[111]].indexOf(UU[CU[32]][UU[CU[3]]]), UU[-CU[112]] !== -CU[0])
+               if (UU[CU[6]] < CU[2]) UU[CU[6]] = UU[-CU[112]];
+               else {
+                 YU(UU[CU[6]] += UU[-CU[112]] * CU[24], UU[CU[7]] |= UU[CU[6]] << UU[CU[61]], UU[CU[61]] += (UU[CU[6]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(UU[CU[31]].push(UU[CU[7]] & CU[10]), UU[CU[7]] >>= CU[3], UU[CU[61]] -= CU[3])
+                 } while (UU[CU[61]] > CU[6]);
+                 UU[CU[6]] = -CU[0]
+               } return UU[CU[6]] > -CU[0] && UU[CU[31]].push((UU[CU[7]] | UU[CU[6]] << UU[CU[61]]) & CU[10]), KU(UU[CU[31]])
+         }
```

#### 45. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L312-L314` → after: `L5037-L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5037-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5037-L5039) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L312-L314)

```diff
-     function Or() {
-       return null !== or().halvedAt
-     }
+         function zU(UU) {
+           return typeof kU[UU] === CU[12] ? kU[UU] = NU(MU[UU]) : kU[UU]
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L316-L322` → after: `L5041-L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5041-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5041-L5056) · [Before (L316-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L316-L322)

```diff
-     function Ar(rr) {
-       const Lr = (0, Rr.x)(),
-         tr = JSON.stringify(rr);
-       try {
-         null === Lr || void 0 === Lr || Lr.setItem(Wr, tr)
-       } catch {
-         return !1
+         function vU(...UU) {
+           YU(UU[CU[11]] = CU[2], UU[CU[32]] = function(...UU) {
+             for (YU(UU[CU[11]] = CU[0], UU[CU[43]] = UU[CU[2]].length, UU[-CU[114]] = [], UU[CU[20]] = CU[2], UU[CU[113]] = CU[2], UU[CU[2]].sort(((UU, oU) => UU - oU))), UU[CU[7]] = CU[2]; UU[CU[7]] < UU[CU[43]]; UU[CU[7]]++)
+               if (!(UU[CU[7]] > CU[2] && UU[CU[2]][UU[CU[7]]] === UU[CU[2]][UU[CU[7]] - CU[0]]))
+                 for (YU(UU[CU[20]] = UU[CU[7]] + CU[0], UU[CU[113]] = UU[CU[43]] - CU[0]); UU[CU[20]] < UU[CU[113]];)
+                   if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] < CU[2]) UU[CU[20]]++;
+                   else if (UU[CU[2]][UU[CU[7]]] + UU[CU[2]][UU[CU[20]]] + UU[CU[2]][UU[CU[113]]] > CU[2]) UU[CU[113]]--;
+             else {
+               for (UU[-CU[114]].push([UU[CU[2]][UU[CU[7]]], UU[CU[2]][UU[CU[20]]], UU[CU[2]][UU[CU[113]]]]); UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[20]]] === UU[CU[2]][UU[CU[20]] + CU[0]];) UU[CU[20]]++;
+               for (; UU[CU[20]] < UU[CU[113]] && UU[CU[2]][UU[CU[113]]] === UU[CU[2]][UU[CU[113]] - CU[0]];) UU[CU[113]]--;
+               YU(UU[CU[20]]++, UU[CU[113]]--)
+             }
+             return UU[-CU[114]]
+           }, console.log(UU[CU[32]]))
+         }
+         zU(CU[115]) + "r" in FU && vU(), UU[CU[46]] *= UU[CU[32]]
```

#### 47. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L324-L325` → after: `L5058-L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5058-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5058-L5074) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L324-L325)

```diff
-       return (0, Rr.r)(Lr, Wr) === tr
-     }
+       const TU = UU[CU[8]][oU(CU[62]) + oU(168) + oU(169)],
+         hU = TU ? Math[oU(170)](TU, UU[CU[46]]) : UU[CU[46]];
+       RU()[oU(171) + oU(CU[113])](nU, nU);
+       const PU = UU[CU[6]] !== CU[83] && UU[CU[6]] !== void CU[2] ? UU[CU[6]] : UU[CU[8]][oU(173) + oU(174) + oU(175) + oU(176)];
+       if (hU > CU[2]) {
+         function tU(...UU) {
+           for (YU(UU[CU[11]] = CU[0], UU[CU[0]] = 'DrO>5<67HSK_o`&jwed:=aU^2f@?3QvA.$+#XJ)lYPy|FsMpZxBkIEWN91g]zCqL[/uRh},mT0*"cV;Gi%tb!({n4~8', UU[CU[32]] = "" + (UU[CU[2]] || ""), UU[CU[20]] = UU[CU[32]].length, UU[CU[115]] = [], UU[CU[25]] = CU[2], UU[CU[61]] = CU[2], UU[CU[37 … [truncated]
+             if (UU[CU[36]] = UU[CU[0]].indexOf(UU[CU[32]][UU[CU[21]]]), UU[CU[36]] !== -CU[0])
+               if (UU[CU[37]] < CU[2]) UU[CU[37]] = UU[CU[36]];
+               else {
+                 YU(UU[CU[37]] += UU[CU[36]] * CU[24], UU[CU[25]] |= UU[CU[37]] << UU[CU[61]], UU[CU[61]] += (UU[CU[37]] & CU[27]) > CU[28] ? CU[29] : CU[30]);
+                 do {
+                   YU(UU[CU[115]].push(UU[CU[25]] & CU[10]), UU[CU[25]] >>= CU[3], UU[CU[61]] -= CU[3])
+                 } while (UU[CU[61]] > CU[6]);
+                 UU[CU[37]] = -CU[0]
+               } return UU[CU[37]] > -CU[0] && UU[CU[115]].push((UU[CU[25]] | UU[CU[37]] << UU[CU[61]]) & CU[10]), KU(UU[CU[115]])
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L327-L338` → after: `L5076-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5076-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5076-L5078) · [Before (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L327-L338)

```diff
-     function dr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const tr = or();
-       return null === tr.halvedAt ? Ar({
-         halvedAt: rr,
-         reloadSpent: Lr
-       }) ? (nr = null, ir = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : tr.reloadSpent ? "spent" : Ar({
-         ...tr,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
-     }
+         function gU(...UU) {
+           return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = tU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L340-L342` → after: `L5080-L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5080-L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5080-L5083) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L340-L342)

```diff
-     function Ir() {
-       return ir ??= Tr(), ir
-     }
+         function LU(...UU) {
+           function oU(...UU) {
+             return UU[CU[11]] = CU[0], UU[CU[2]][CU[0]] * CU[117] + (UU[CU[2]][CU[2]] < CU[2] ? CU[116] | UU[CU[2]][CU[2]] : UU[CU[2]][CU[2]])
+           }
```

#### 50. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L344-L347` → after: `L5085-L5113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5085-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5085-L5113) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L344-L347)

```diff
-     function Xr() {
-       var rr;
-       return (null !== (rr = ir) && void 0 !== rr ? rr : Tr()).basis
-     }
+           function yU(UU) {
+             switch (((UU & CU[116]) !== CU[2]) * CU[0] + (UU < CU[2]) * CU[1]) {
+               case CU[2]:
+                 return [UU % CU[116], Math.trunc(UU / CU[117])];
+               case CU[0]:
+                 return [UU % CU[116] - CU[116], Math.trunc(UU / CU[117]) + CU[0]];
+               case CU[1]:
+                 return [((UU + CU[116]) % CU[116] + CU[116]) % CU[116], Math.round(UU / CU[117])];
+               case CU[20]:
+                 return [UU % CU[116], Math.trunc(UU / CU[117])]
+             }
+           }
+           UU[CU[11]] = CU[2], YU(UU[CU[118]] = oU([CU[1], CU[31]]), UU[CU[4]] = oU([CU[0], CU[1]]), UU[CU[39]] = UU[CU[118]] + UU[CU[4]], UU[CU[7]] = UU[CU[39]] - UU[CU[4]], UU[CU[31]] = UU[CU[7]] * CU[1], UU[CU[37]] = UU[CU[31]] / CU[1], console.log(yU(UU[CU[39]])), console.log( … [truncated]
+         }
+         oU(177) + "8" in FU && LU();
+         let IU = UU[CU[1]][gU(CU[109]) + gU(179)] * PU;
+ ... (13 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L349-L350` → after: `L5115-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5115-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5115-L5134) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L349-L350)

```diff
-     function Mr(rr, Lr) {
-       return rr.setChunkCap(Lr.chunkCap)
+           function SU(...UU) {
+             return UU[CU[11]] = CU[0], typeof kU[UU[CU[2]]] === CU[12] ? kU[UU[CU[2]]] = jU(MU[UU[CU[2]]]) : kU[UU[CU[2]]]
+           }
+ 
+           function dU(...UU) {
+             YU(UU[CU[11]] = CU[2], UU[-CU[80]] = function(UU) {
+               var oU, yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU = UU.length;
+               if (TU < CU[1]) return CU[2];
+               if (YU(oU = Math.max(...UU), yU = Math.min(...UU)), oU === yU) return CU[2];
+               for (YU(qU = Array(TU - CU[0]).fill(Number.MAX_SAFE_INTEGER), RU = Array(TU - CU[0]).fill(Number.MIN_SAFE_INTEGER), DU = Math.ceil((oU - yU) / (TU - CU[0])), VU = CU[2]), kU = CU[2]; kU < TU; kU++) UU[kU] !== yU && UU[kU] !== oU && YU(VU = Math.floor((UU[kU] - yU) / … [truncated]
+               for (YU(MU = Number.MIN_SAFE_INTEGER, ZU = yU), nU = CU[2]; nU < TU - CU[0]; nU++) qU[nU] === Number.MAX_SAFE_INTEGER && RU[nU] === Number.MIN_SAFE_INTEGER || YU(MU = Math.max(MU, qU[nU] - ZU), ZU = RU[nU]);
+               return MU = Math.max(MU, oU - ZU)
+             }, console.log(UU[-CU[80]]))
+           }
+           gU(CU[78]) in FU && dU(), IU *= UU[CU[1]][SU(181) + SU(182)]
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L353` → after: `L5137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5137) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L353)

```diff
-   38320: (rr, Lr, tr) => {
+   40554: (UU, oU, yU) => {
```

#### 53. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L360-L370` → after: `L5142-L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5142-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5142-L5184) · [Before (L360-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L360-L370)

```diff
-     var pr = tr(38066);
-     const sr = 216 * pr.g,
-       Kr = 92 * pr.c,
-       Cr = 64 * pr.g,
-       br = 136 * pr.g,
-       kr = 16 * pr.g;
- 
-     function Sr() {
-       var rr, Lr;
-       return null !== (rr = null === (Lr = performance.memory) || void 0 === Lr ? void 0 : Lr.Gw) && void 0 !== rr ? rr : null
-     }
+     var qU = yU(40562),
+       RU = yU(2298);
+     const DU = 2,
+       VU = 1,
+       kU = {
+         KZ: 1,
+         fluidDrag: -1,
+         fluidDragHorizontal: -1,
+         fluidDragVertical: -1,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.8,
+         canRun: !0,
+         jumpMultiplier: 1,
+         upwardImpulseOnUse: 0,
+         canAutoStep: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L372-L425` → after: `L5186-L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5186-L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5186-L5196) · [Before (L372-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L372-L425)

```diff
-     function Rr(rr) {
-       return "floor" === rr ? br : Cr
-     }
-     class Nr {
-       constructor(rr, Lr) {
-         this.budgetBytes = rr, this.reads = Lr, this.estimate = null, this.shedAt = null
-       }
-       read(rr) {
-         var Lr;
-         const tr = this.reads.storedChunks(),
-           pr = this.reads.gpuBytes(),
-           Cr = Math.max(null !== (Lr = this.reads.jsHeapBytes()) && void 0 !== Lr ? Lr : 0, this.reads.jsHeapFloorBytes),
-           br = sr + rr + Cr + pr + tr * Kr;
-         this.estimate = {
-           wasmBytes: rr,
-           jsHeapBytes: Cr,
- ... (38 more removed lines; see GitHub link above)
+     function MU(UU, oU, yU, kU, MU, ZU, nU) {
+       if (MU.speed) return (0, qU.b)(oU, yU, kU, MU, ZU, nU, UU), void(MU.ticksToReachMaxIdleFriction = DU);
+       const TU = kU.isOnGround(),
+         hU = oU.bloxd.getSyncedClientOptions(oU.bloxd.getPlayerReader(yU)),
+         PU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "groundFrictionScale") : hU.groundFrictionScale,
+         pU = null === hU ? oU.bloxd.getClientPredictedOption(yU, "airFrictionScale") : hU.airFrictionScale,
+         mU = TU ? PU : pU,
+         CU = Math.max(VU, mU),
+         wU = MU.ticksToReachMaxIdleFriction / DU,
+         KU = (0, RU.z)(CU, mU, wU);
+       ZU.friction = UU.standingFriction * ((null === hU ? oU.bloxd.getClientPredictedOption(yU, "airMomentumConservation") : hU.airMomentumConservation) ? KU : mU), MU.ticksToReachMaxIdleFriction > 0 && MU.ticksToReachMaxIdleFriction--
```

#### 55. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L428` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5199) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L428)

```diff
-   38325: (rr, Lr, tr) => {
+   41141: (UU, oU, yU) => {
```

#### 56. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L430` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5201) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L430)

```diff
-       c: () => ur,
+       d: () => FU,
```

#### 57. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L433` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5204) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L433)

```diff
-       i: () => gr,
+       h: () => JU,
```

#### 58. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L435` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5206) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L435)

```diff
-       l: () => lr,
+       m: () => PU,
```

#### 59. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L437` → after: `L5208-L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5208-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5208-L5210) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L437)

```diff
-       q: () => yr
+       q: () => GU,
+       t: () => YU,
+       x: () => pU
```

#### 60. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L439-L446` → after: `L5212-L5236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5212-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5212-L5236) · [Before (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L439-L446)

```diff
-     var pr = tr(38066),
-       sr = tr(38312);
-     const Kr = 64 * pr.c,
-       Cr = 40 * pr.g,
-       br = 36 * pr.g,
-       kr = 20 * pr.g,
-       Sr = 2 * pr.g,
-       Rr = 5 * pr.g;
+     var qU = yU(7938),
+       RU = yU(39925),
+       DU = yU(11120),
+       VU = yU(40547);
+     const kU = (0, DU.j)("Water"),
+       MU = (0, DU.j)("Lava"),
+       ZU = (0, DU.j)("Air"),
+       nU = {
+         physicsState: {
+           type: qU.n.CAR,
+           tier: qU.i.KART
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null
+       },
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L448-L449` → after: `L5238-L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5238-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5238-L5259) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L448-L449)

```diff
-     function Nr(rr) {
-       return "footprint" !== rr && "gcPressure" !== rr
+     function hU(UU, oU, yU) {
+       return {
+         meshItemName: `INTERNAL_MESH_${UU}`,
+         physicsState: {
+           type: qU.n.CAR,
+           tier: oU
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .25, -.2]
+         }],
+         settings: {
+           effect: {
+ ... (6 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L453` → after: `L5470-L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5470-L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5470-L5481) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L453)

```diff
-       return Nr(rr) ? "wasm memory was refused" : "gcPressure" === rr ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       for (const oU of RU.b)
+         if (PU[oU].meshItemName === UU) return oU;
+       return null
+     }
+ 
+     function CU(UU, oU) {
+       const yU = UU.validBlockIds;
+       if (Array.isArray(yU)) return yU.includes(oU);
+       if (oU === ZU) return !1;
+       if ("solidBlocks" === yU) return !0 !== DU.i[oU].bP;
+       if ("solidBlocksOrFluid" === yU) return !0;
+       throw new Error(`Unsupported validBlockIds for ${oU}: ${JSON.stringify(yU)}`)
```

#### 63. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L455-L459` → after: `L5483-L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5483-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5483-L5603) · [Before (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L455-L459)

```diff
-     const qr = 2 * pr.g,
-       Br = 4 * pr.g,
-       ar = 35 * pr.g + qr + Br,
-       er = 6.5 * pr.g,
-       Zr = 132.5 * pr.c;
+     const wU = {
+         meshAttachment: {
+           size: .12,
+           offset: [0, 1.8, -.24],
+           rotation: [0, 0, 0]
+         }
+       },
+       KU = {
+         "Yellow Balloon": {
+           ...wU,
+           physicsState: {
+             type: qU.n.BALLOON,
+             tier: qU.e.YELLOW
+           }
+         },
+         "White Balloon": {
+ ... (105 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L462-L463` → after: `L5606-L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5606-L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5606-L5607) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L462-L463)

```diff
-       const Lr = er + (0, sr.m)(rr) + rr * Zr;
-       return Math.ceil((2 * ar + Lr) / Kr) * Kr
+       var oU;
+       return null === UU || void 0 === UU ? null : null !== (oU = KU[UU]) && void 0 !== oU ? oU : null
```

#### 65. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L467-L468` → after: `L5610-L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5610-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5610-L5614) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L467-L468)

```diff
-         targetBytes: Cr,
-         leastBytes: kr
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
```

#### 66. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L471-L472` → after: `L5617-L5644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5617-L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5617-L5644) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L471-L472)

```diff
-         targetBytes: br,
-         leastBytes: kr
+         "Wood Hang Glider": {
+           ...eU,
+           physicsState: {
+             type: qU.n.GLIDER,
+             tier: qU.l.WOOD
+           }
+         },
+         "Iron Hang Glider": {
+           ...eU,
+           physicsState: {
+             type: qU.n.GLIDER,
+             tier: qU.l.IRON
+           }
+         },
+         "Gold Hang Glider": {
+           ...eU,
+ ... (12 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L476-L479` → after: `L5648-L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5648-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5648-L5649) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L476-L479)

```diff
-       return {
-         targetBytes: rr,
-         leastBytes: 0
-       }
+       var oU;
+       return null === UU || void 0 === UU ? null : null !== (oU = lU[UU]) && void 0 !== oU ? oU : null
```

#### 68. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L483` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5655) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L483)

```diff
-       return rr >= sr.c ? wr : xr
+       return rU.has(UU)
```

#### 69. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L487-L488` → after: `L5658-L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5658-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5658-L5659) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L487-L488)

```diff
-     function lr(rr, Lr, tr) {
-       return rr + Lr + cr > tr
+     function JU(UU) {
+       return aU.has(UU)
```

#### 70. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L490-L695` → after: `L5661-L5669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5661-L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5661-L5669) · [Before (L490-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L490-L695)

```diff
-     const fr = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? rr => {
-         requestIdleCallback(rr)
-       } : null
-     };
-     class ur {
-       constructor(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fr;
-         this.memory = rr, this.readPeakStoredChunks = Lr, this.onError = tr, this.clock = pr, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(rr, Lr, tr) {
-         this.shedding = {
- ... (190 more removed lines; see GitHub link above)
+ 
+     function GU(UU) {
+       return UU === qU.n.DEFAULT || function(UU) {
+         return rU.has(UU) || aU.has(UU)
+       }(UU)
+     }
+ 
+     function YU(UU) {
+       return !GU(UU) && UU !== qU.n.SLEEPING
```

#### 71. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L699-L700` → after: `L5717-L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5717-L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/138.js#L5717-L5724) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/138.js#L699-L700)

```diff
-       const Lr = (rr, Lr) => `${rr}/${(0,pr.m)(Lr)}`;
-       return `memory ${(0,pr.m)(rr.memoryBytes)} live ${(0,pr.m)(rr.liveBytes)} peak ${(0,pr.m)(rr.peakLiveBytes)} unused ${(0,pr.m)(rr.unusedBytes)} ceiling ${(0,pr.m)(rr.ceilingBytes)} MiB; grows upFront ${Lr(rr.grows.upFront,rr.grownBytes.upFront)} ahead ${Lr(rr.grows.ahead,rr … [truncated]
+       const oU = UU.indexOf("|");
+       return -1 === oU ? {
+         item: UU,
+         clientPredictedThrower: null
+       } : {
+         item: UU.slice(0, oU),
+         clientPredictedThrower: UU.slice(oU + 1)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139, 729];
+ export const ids = [139];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L1595` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/139.js#L4-L1595)

```diff
-   38497: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => JL
-     });
-     var pr = tr(375),
-       sr = tr(5098),
-       Kr = tr(5142),
-       Cr = tr(5131),
-       br = tr(5129),
-       kr = tr(1317),
-       Sr = tr(50),
-       Rr = tr(1995),
-       Nr = tr(1595),
-       yr = tr(1678),
-       qr = tr(1218),
-       Br = tr.n(qr),
- ... (1576 more removed lines; see GitHub link above)
+   7940: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1760-L1763` → after: `L9-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L9-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/139.js#L9-L173) · [Before (L1760-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/139.js#L1760-L1763)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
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
+ ... (149 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   10167: (rr, Lr, tr) => {
+   7961: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L9-L32` → after: `L10-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L10-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L10-L43) · [Before (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L9-L32)

```diff
-     var pr = tr(2318);
-     const sr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Kr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && sr.test(rr.keycode),
-       Cr = rr => "Space" === rr ? "_" : pr.i[rr]
-   },
-   38707: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => sr,
-       d: () => Kr
-     });
-     let pr = !1;
- 
-     function sr() {
-       return pr
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+     var qU = yU(921);
+     class RU extends Error {
+       constructor(UU) {
+         super("The game server didn't answer in time"), this.leg = UU, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const DU = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L35-L80` → after: `L46-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L46-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L46-L64) · [Before (L35-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L35-L80)

```diff
-         this.events = rr, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(rr, Lr) {
-         if (null === rr) return this.recent.length = 0, void this.endEpisode(Lr);
-         if (this.sampleSum += rr, this.sampleCount++, this.recent.push(rr), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, rr), this.episode.sum += rr, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const tr = function(rr) {
-           let Lr = 0;
-           for (const tr of rr) Lr += tr;
-           return Lr / rr.length
-         }(this.recent);
-         this.minWindowAvg = null === this.minWindowAvg ? tr : Math.min(this.minWindowAvg, tr), null === this.episode && tr < 20 ? (this.episode = {
-           startedAtMs: Lr - 5e3,
-           minFps: Math.min(...this.recent),
-           sum: 5 * tr,
-           count: 5
-         }, this.events.onEpisodeStarted(tr)) : null !== this.episode && tr >= 25 && this.endEpisode(Lr)
- ... (30 more removed lines; see GitHub link above)
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new qU.c(45e3, UU), this.slow = new qU.c(8e3, (() => {
+           this.countedSlow = !0, DU.add()
+         }))
+       }
+       restart() {
+         DU.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+         this.stop(), DU.answer()
+       }
+       socketOpened() {
+         this.slow.stop(), this.uncountSlow(), DU.answer()
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L83` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L67) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L83)

```diff
-   42300: (rr, Lr, tr) => {
+   38595: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L85` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L69-L72) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L85)

```diff
-       d: () => sr
+       e: () => qU,
+       g: () => RU,
+       i: () => DU,
+       m: () => VU
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L87-L103` → after: `L74-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L74-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L74-L82) · [Before (L87-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L87-L103)

```diff
-     var pr = tr(1454);
- 
-     function sr(rr) {
-       if ("error" === rr.type) {
-         const {
-           error: Lr,
-           filename: tr
-         } = rr;
-         return Lr instanceof Error && (tr.startsWith(window.location.origin) || tr.startsWith("wasm://"))
-       }
-       const Lr = rr.reason;
-       if (Lr instanceof Error) {
-         var tr;
-         const rr = `${Lr.name}: ${Lr.message}`;
-         return !(0, pr.l)(null !== (tr = Lr.stack) && void 0 !== tr ? tr : "") && !(0, pr.g)(rr) && !(0, pr.k)(rr)
-       }
- ... (1 more removed lines; see GitHub link above)
+     const qU = 1024,
+       RU = 1024 * qU;
+ 
+     function DU(UU) {
+       return 2 ** Math.floor(Math.log2(Math.max(1, UU / RU)))
+     }
+ 
+     function VU(UU) {
+       return (UU / RU).toFixed(1)
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L106` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L85) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L106)

```diff
-   42303: (rr, Lr, tr) => {
+   38859: (UU, oU, yU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L108` → after: `L87-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L87-L93) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L108)

```diff
-       e: () => ur
+       e: () => DU,
+       i: () => MU,
+       k: () => kU,
+       n: () => VU,
+       o: () => ZU,
+       p: () => nU,
+       s: () => hU
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L110-L278` → after: `L95-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L95-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L95-L124) · [Before (L110-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L110-L278)

```diff
-     var pr = tr(26),
-       sr = tr(2266),
-       Kr = tr(38707),
-       Cr = tr(33),
-       br = tr(1864),
-       kr = tr(42050),
-       Sr = tr(10167),
-       Rr = tr(1995),
-       Nr = tr(2309),
-       yr = tr(50),
-       qr = tr(42252),
-       Br = tr(2313),
-       ar = tr(7779);
-     const er = [...Object.values(Br.i).flat(), "ShiftLeft", "ShiftRight", "Enter", "KeyT", "Slash", "Escape", "Tab", "MetaLeft", "MetaRight", "ContextMenu", "PrintScreen", "ScrollLock", "Pause", "NumLock", "F1", "F5", "F6", "F7", "F11", "F12", "Mouse4", "Mouse5"],
-       Zr = [
-         [1, "Mouse1"],
- ... (153 more removed lines; see GitHub link above)
+     var qU = yU(224);
+     const RU = 32 * yU(38595).g,
+       DU = 6144,
+       VU = 4608,
+       kU = 512,
+       MU = function() {
+         const UU = hU(qU.f.maxChunkHorizAddDistance + 1, qU.f.maxChunkVertAddDistance + 1);
+         let oU = UU;
+         for (; TU(oU) < UU;) oU++;
+         return oU
+       }();
+ 
+     function ZU(UU) {
+       return Math.floor(RU * UU / DU)
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L282-L309` → after: `L128-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L128-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L128-L138) · [Before (L282-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L282-L309)

```diff
-       return rr.push(Lr), () => {
-         const tr = rr.indexOf(Lr); - 1 !== tr && rr.splice(tr, 1)
-       }
-     }
-     const gr = "replayInput",
-       cr = new Set([...Nr.z, ...Nr.l].filter((rr => "replayViewerOpen" !== rr && "toggleFreeCam" !== rr)));
-     let lr = null;
- 
-     function fr() {
-       var rr;
-       return (null !== (rr = sr.e.get("customButtons")) && void 0 !== rr ? rr : []).filter(Sr.h).map((rr => rr.keycode))
-     }
- 
-     function ur() {
-       return null === lr && "0" !== String(yr.h.getItem(gr)) && (lr = new wr({
-         isInPlay: () => "inGame" === pr.d.get("gameState") && !(0, br.s)() && !(0, Kr.c)(),
- ... (12 more removed lines; see GitHub link above)
+       const yU = Math.max(UU, oU);
+       let qU = 0;
+       for (let RU = -yU; RU <= yU; RU++)
+         for (let DU = -yU; DU <= yU; DU++)
+           for (let VU = -yU; VU <= yU; VU++) PU(UU, oU, RU, DU, VU) && qU++;
+       return qU
+     }
+ 
+     function PU(UU, oU, yU, qU, RU) {
+       const DU = yU * yU + RU * RU;
+       return UU === oU ? DU + qU * qU <= UU * UU : UU > oU ? Math.abs(qU) <= oU && DU + qU * qU <= UU * UU : DU <= UU * UU && DU + qU * qU <= oU * oU
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L312` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L141) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L312)

```diff
-   42050: (rr, Lr, tr) => {
+   38850: (UU, oU, yU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L316-L344` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L145) · [Before (L316-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L316-L344)

```diff
-       e: () => kr
-     });
-     const pr = new Map,
-       sr = [];
- 
-     function Kr() {
-       for (const rr of sr) rr()
-     }
- 
-     function Cr(rr) {
-       var Lr;
-       return pr.set(rr, (null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : 0) + 1), Kr(), () => {
-         const Lr = pr.get(rr) - 1;
-         0 === Lr ? pr.delete(rr) : pr.set(rr, Lr), Kr()
-       }
-     }
- ... (13 more removed lines; see GitHub link above)
+       h: () => SU,
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L346` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L147) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L346)

```diff
-       l: () => Cr,
+       m: () => zU,
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L350-L357` → after: `L151-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L151-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L151-L171) · [Before (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L350-L357)

```diff
-     const pr = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       sr = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Kr = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       Cr = 3;
- 
-     function br(rr) {
-       return void 0 === rr ? -1 : sr.indexOf(rr)
-     }
+     var qU = yU(224),
+       RU = yU(99),
+       DU = yU(142),
+       VU = yU(331),
+       kU = yU(4651),
+       MU = yU(5725),
+       ZU = yU(779),
+       nU = yU(806),
+       TU = yU(5728),
+       hU = yU(5744),
+       PU = yU(38859),
+       pU = yU(38864),
+       mU = yU(38870);
+     const CU = 1048576,
+       wU = 1024 * CU,
+       KU = 400 * CU,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L360` → after: `L174-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L174-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L174-L350) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L360)

```diff
-       return br(Lr) > br(rr) ? Lr : rr
+       const {
+         os: yU,
+         deviceMemory: qU
+       } = UU;
+       if ("ios" === yU) switch ((0, VU.c)(UU)) {
+         case "ipad_m":
+           return {
+             footprintBytes: JU(PU.e, oU), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+             footprintBytes: rU, basis: "ipad", namesLimit: !0
+           };
+         case "iphone_6gb":
+           return {
+             footprintBytes: sU, basis: "iphone-6gb", namesLimit: !0
+ ... (161 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L363` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L353) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L363)

```diff
-   7779: (rr, Lr, tr) => {
+   38864: (UU, oU, yU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L366` → after: `L356-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L356-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L356-L432) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L366)

```diff
-       g: () => Kr,
+       f: () => VU,
+       j: () => nU,
+       k: () => ZU
+     });
+     var qU = yU(38595);
+     const RU = 216 * qU.g,
+       DU = 92 * qU.e,
+       VU = 64 * qU.g,
+       kU = 136 * qU.g,
+       MU = 16 * qU.g;
+ 
+     function ZU() {
+       var UU, oU;
+       return null !== (UU = null === (oU = performance.memory) || void 0 === oU ? void 0 : oU.iK) && void 0 !== UU ? UU : null
+     }
+ 
+ ... (61 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L368` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L434-L437) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L368)

```diff
-       m: () => Sr
+       n: () => KU,
+       q: () => aU,
+       w: () => OU,
+       x: () => hU
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L370-L391` → after: `L439-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L439-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/140.js#L439-L700) · [Before (L370-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/140.js#L370-L391)

```diff
-     const pr = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((rr => `Key${rr}`)), ...Array.from({
-         length: 10
-       }, ((rr, Lr) => `Digit${Lr}`)), ...Array.from({
-         length: 12
-       }, ((rr, Lr) => `F${Lr+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((rr, Lr) => `Numpad${Lr}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       sr = new Map(pr.map(((rr, Lr) => [rr, Lr])));
- 
-     function Kr(rr) {
-       var Lr;
-       return null !== (Lr = sr.get(rr)) && void 0 !== Lr ? Lr : 0
-     }
-     const Cr = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
- 
-     function br(rr) {
- ... (6 more removed lines; see GitHub link above)
+     var qU = yU(38595),
+       RU = yU(38859);
+     const DU = 64 * qU.e,
+       VU = 40 * qU.g,
+       kU = 36 * qU.g,
+       MU = 20 * qU.g,
+       ZU = 2 * qU.g,
+       nU = 5 * qU.g;
+ 
+     function TU(UU) {
+       return "footprint" !== UU && "gcPressure" !== UU
+     }
+ 
+     function hU(UU) {
+       return TU(UU) ? "wasm memory was refused" : "gcPressure" === UU ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     }
+ ... (246 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L2)

```diff
- export const ids = [141, 142];
+ export const ids = [141, 745];
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L1455` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L4-L6) · [Before (L4-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L4-L1455)

```diff
-   7797: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => sr
-     });
-     var pr = tr(1423);
- 
-     function sr(rr) {
-       let {
-         href: Lr,
-         children: tr
-       } = rr;
-       return (0, pr.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Lr,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (1436 more removed lines; see GitHub link above)
+   39041: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => Lo
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1458` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L43-L48) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1458)

```diff
-     function gr() {
+     function tU(UU) {
+       var oU;
+       let {
+         eventName: yU,
+         children: qU
+       } = UU;
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1460-L1484` → after: `L50-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L50-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L50-L91) · [Before (L1460-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1460-L1484)

```diff
-         countries: rr,
-         subdivisions: Lr
-       } = function(rr) {
-         const Lr = [],
-           tr = [];
-         for (const [pr, sr] of Object.entries(vr))
-           if ("bySubdivision" === sr.status) {
-             const Lr = Object.entries(wr).filter((Lr => {
-               let [tr, sr] = Lr;
-               return tr.startsWith(`${pr}-`) && rr(sr)
-             })).map((rr => {
-               let [, Lr] = rr;
-               return Lr.name
-             }));
-             Lr.length > 0 && tr.push({
-               country: sr.name,
- ... (9 more removed lines; see GitHub link above)
+         t: RU
+       } = (0, MU.J)(), DU = GU.c[yU], [VU, kU] = (0, CU.useState)((() => Date.now() >= DU.endsAt.getTime())), [ZU, nU] = (0, CU.useState)("overall"), TU = function(UU, oU) {
+         const {
+           userContext: yU,
+           isUserContextUpdating: qU
+         } = (0, lU.c)(), RU = `${UU}:${oU}`, [DU, VU] = (0, CU.useState)({
+           requestKey: RU,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, CU.useEffect)((() => {
+           if (qU) return;
+           let DU, kU = !1;
+           const MU = async () => {
+             if ("visible" === document.visibilityState) try {
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1486-L1503` → after: `L93-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L93-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L93-L250) · [Before (L1486-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1486-L1503)

```diff
-       }((rr => {
-         let {
-           status: Lr
-         } = rr;
-         return "off" === Lr
-       }));
-       return (0, Br.jsxs)("ul", {
-         children: [(0, Br.jsxs)("li", {
-           children: ["Countries and territories: ", jr.format(rr), "."]
-         }), Lr.map((rr => {
-           let {
-             country: Lr,
-             names: tr
-           } = rr;
-           return (0, Br.jsxs)("li", {
-             children: ["In ", Lr, ": ", jr.format(tr), "."]
- ... (2 more removed lines; see GitHub link above)
+       }(yU, ZU), hU = function(UU) {
+         const oU = (0, CU.useRef)(null),
+           yU = (0, CU.useRef)(0),
+           qU = (0, CU.useRef)(),
+           [RU, DU] = (0, CU.useState)({});
+         return (0, CU.useEffect)((() => {
+           const RU = null === UU || void 0 === UU ? void 0 : UU.entries;
+           if (!RU) return;
+           const VU = new Map(RU.map((UU => [UU.player.name, UU.value]))),
+             kU = oU.current;
+           if (oU.current = VU, null === kU) return;
+           const MU = {};
+           for (const [UU, oU] of VU) {
+             const qU = kU.get(UU);
+             void 0 !== qU && oU > qU && (MU[UU] = {
+               amount: oU - qU,
+ ... (142 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1507-L1535` → after: `L254-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L254-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L254-L297) · [Before (L1507-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1507-L1535)

```diff
-     function cr() {
-       return (0, Br.jsxs)(Br.Fragment, {
-         children: [(0, Br.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, Br.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, Br.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, Br.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, Br.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, and we never use o … [truncated]
-         }), (0, Br.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
-         }), (0, Br.jsx)(gr, {}), (0, Br.jsx)("p", {
- ... (13 more removed lines; see GitHub link above)
+     function gU(UU) {
+       let {
+         event: oU,
+         progress: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, MU.J)(), RU = null !== yU && oU.prizeGoals.some(((UU, oU) => yU[oU] >= UU.target));
+       let DU = 1 === oU.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return RU && (DU = "gameEvents:prizeEarned"), (0, NU.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, NU.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: qU(DU)
+         }), (0, NU.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1540-L1548` → after: `L307-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L307-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L307-L400) · [Before (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1540-L1548)

```diff
-     function lr() {
-       return (0, Br.jsxs)(Br.Fragment, {
-         children: [(0, Br.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, Br.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, Br.jsx)("p", {
-           children: "Only Bloxd staff can use it. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides parts of session recordings, the tool keeps staff accounts, save … [truncated]
-         })]
+     function dU(UU) {
+       let {
+         gameNameWithVariation: oU
+       } = UU;
+       const yU = (0, LU.D)(oU),
+         [qU, RU] = (0, CU.useState)(null);
+       if ((0, CU.useEffect)((() => {
+           if (!yU) return;
+           let UU = !0;
+           return (0, IU.f)(yU).then((oU => {
+             UU && RU(oU)
+           })).catch((UU => {
+             console.error(`Failed to load the page copy for ${yU.name}`, UU)
+           })), () => {
+             UU = !1
+           }
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1552-L1631` → after: `L428-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L428-L449) · [Before (L1552-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1552-L1631)

```diff
-     function fr() {
-       return (0, Br.jsxs)(Br.Fragment, {
-         children: [(0, Br.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Br.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Br.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Br.jsxs)("ul", {
-           children: [(0, Br.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Br.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Br.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Br.jsx)("li", {
- ... (64 more removed lines; see GitHub link above)
+     function wo(UU) {
+       let {
+         preview: oU,
+         isBroken: yU
+       } = UU;
+       const qU = null === oU ? null : (0, DU.e)(oU, "small"),
+         VU = (0, RU.f)(null !== qU && void 0 !== qU ? qU : DU.m);
+       return null === oU ? (0, NU.jsx)("div", {
+         className: pU()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: yU
+         }),
+         children: (0, NU.jsx)(uU.c, {
+           name: yU ? "triangle-exclamation" : "star"
+         })
+       }) : (0, NU.jsx)("div", {
+         className: pU()("FeaturedGamesPopupSlotThumbnail", kU.i),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1638` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L455-L456) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1638)

```diff
-         section: Lr
+         schematicId: oU,
+         gameName: yU
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1640-L1662` → after: `L458-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L458-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L458-L556) · [Before (L1640-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1640-L1662)

```diff
-       return (0, Br.jsxs)(Br.Fragment, {
-         children: [(0, Br.jsxs)("h3", {
-           children: [Lr, " The AI Helper in the Code Editor"]
-         }), (0, Br.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Br.jsxs)("ul", {
-           children: [(0, Br.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: ur.j,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Br.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, Br.jsxs)("li", {
-             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
-               href: ur.o,
- ... (7 more removed lines; see GitHub link above)
+       const {
+         userContext: RU
+       } = (0, lU.c)(), DU = (0, Co.e)(), [VU, kU] = (0, CU.useState)(null), [MU, ZU] = (0, CU.useState)(null), [nU, TU] = (0, CU.useState)(!1), PU = (0, CU.useCallback)((() => {
+         ZU(null), YU.b.getFeaturedGames(RU).then((UU => {
+           DU.current && kU(UU.slots)
+         })).catch((UU => {
+           console.error("Failed to get featured games", UU), DU.current && ZU("Failed to load featured games")
+         }))
+       }), [RU, DU]);
+       (0, CU.useEffect)((() => {
+         PU()
+       }), [PU]);
+       const pU = (UU, oU) => {
+         nU || (TU(!0), YU.b.setFeaturedGame(RU, UU, oU).then((() => {
+           DU.current && PU()
+         })).catch((UU => {
+ ... (83 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1681` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L569-L572) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1681)

```diff
-         section: Lr
+         customLobbies: oU,
+         favouriteLobbies: yU,
+         toggleLikeLobby: qU,
+         showReport: RU
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1683-L1737` → after: `L574-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L574-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L574-L1249) · [Before (L1683-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1683-L1737)

```diff
-       return (0, Br.jsxs)(Br.Fragment, {
-         children: [(0, Br.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Br.jsxs)("table", {
-           children: [(0, Br.jsxs)("tr", {
-             children: [(0, Br.jsx)("td", {
-               children: (0, Br.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Br.jsx)("td", {
-               children: (0, Br.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, Br.jsx)("td", {
-               children: (0, Br.jsx)("p", {
-                 children: "What They Do"
- ... (39 more removed lines; see GitHub link above)
+       const [DU, VU] = (0, CU.useState)(ro);
+       return (0, CU.useEffect)((() => {
+         if (DU >= oU.length) return;
+         let UU = !0;
+         return (0, so.g)().then((() => {
+           UU && VU(DU + ao)
+         })), () => {
+           UU = !1
+         }
+       }), [DU, oU.length]), (0, NU.jsx)(NU.Fragment, {
+         children: oU.slice(0, DU).map((UU => (0, NU.jsx)(eo.f, {
+           customLobby: UU,
+           favouriteLobbies: yU,
+           toggleLikeLobby: qU,
+           showReport: RU
+         }, UU.name)))
+ ... (660 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1739-L1754` → after: `L1251-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1251-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1251-L1255) · [Before (L1739-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1739-L1754)

```diff
-               })
-             }), (0, Br.jsx)("td", {
-               children: (0, Br.jsxs)("p", {
-                 children: ["AI Helper questions, game code and answers, as section ", Lr, " describes"]
-               })
-             }), (0, Br.jsx)("td", {
-               children: (0, Br.jsx)("p", {
-                 children: "Runs the safety check, with your consent."
-               })
-             })]
-           }), (0, Br.jsxs)("tr", {
-             children: [(0, Br.jsx)("td", {
-               children: (0, Br.jsx)("p", {
-                 children: (0, Br.jsx)("a", {
-                   href: ur.c,
-                   children: "DeepSeek"
+               }), go && null === Py && !ro && (0, NU.jsx)(CU.Suspense, {
+                 fallback: null,
+                 children: (0, NU.jsx)(go, {
+                   gameNameWithVariation: oo.gameNameWithVariation,
+                   inEventPanel: !1
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1756-L1763` → after: `L1257-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1257-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1257-L1328) · [Before (L1756-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1756-L1763)

```diff
-               })
-             }), (0, Br.jsx)("td", {
-               children: (0, Br.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", Lr, " describes"]
-               })
-             }), (0, Br.jsx)("td", {
-               children: (0, Br.jsx)("p", {
-                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })]
+             }), sy && (0, NU.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, NU.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, NU.jsxs)("div", {
+                   className: pU()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === jo.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === jo.showWorldsInsteadOfCustomLobbies && (0, NU.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, NU.jsx)(uU.c, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, NU.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1771` → after: `L1432-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1432-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1432-L1448) · [Before (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1771)

```diff
-     function Yr() {
+     function KU(UU) {
+       wU.NotificationProvider.showCustomPopup({
+         body: () => (0, pU.jsx)(FU, {
+           ...UU
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function FU(UU) {
+       let {
+         schematicId: oU,
+         canOverride: yU,
+         onApprovalChanged: TU
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1774` → after: `L1451-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1451-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1451-L1471) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1774)

```diff
-       } = (0, sr.z)(), Lr = !(0, Cr.shouldUseUkPrivacyPolicy)(), tr = yr.b ? "2.7" : "2.5";
+       } = (0, CU.J)(), {
+         userContext: PU
+       } = (0, kU.c)(), wU = (0, VU.e)(), [KU, FU] = (0, qU.useState)(null), [eU, lU] = (0, qU.useState)(null), [sU, rU] = (0, qU.useState)(!1), aU = (0, qU.useCallback)((() => {
+         lU(null), DU.b.getGameApprovalInfo(PU, oU).then((UU => {
+           wU.current && FU(UU)
+         })).catch((UU => {
+           console.error("Failed to get game approval info", UU), wU.current && lU(hU("studio:approvalLoadFailed"))
+         }))
+       }), [PU, oU, wU, hU]);
+       (0, qU.useEffect)((() => {
+         aU()
+       }), [aU]);
+       const OU = UU => {
+         sU || (rU(!0), DU.b.setGameApproval(PU, oU, UU).then((() => {
+           null === TU || void 0 === TU || TU(), wU.current && aU()
+         })).catch((UU => {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1776-L1918` → after: `L1473-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1473-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1473-L1529) · [Before (L1776-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1776-L1918)

```diff
-         className: "LegalText",
-         children: [(0, Br.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: rr("homePage:privacyPolicy")
-         }), (0, Br.jsx)("p", {
-           children: (0, Br.jsxs)("em", {
-             children: ["Last updated: ", Nr.d.toLocaleDateString()]
-           })
-         }), (0, Br.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Br.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, Br.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, Br.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
- ... (127 more removed lines; see GitHub link above)
+         className: "ApprovalInfoPopupBody",
+         children: [(0, pU.jsx)("h1", {
+           className: "ApprovalInfoPopupTitle",
+           children: hU("studio:approvalTitle")
+         }), !KU && !eU && (0, pU.jsx)("div", {
+           className: "ApprovalInfoPopupLoader",
+           children: (0, pU.jsx)(MU.b, {})
+         }), eU && (0, pU.jsx)("div", {
+           className: "ApprovalInfoPopupError",
+           children: eU
+         }), KU && (0, pU.jsxs)(pU.Fragment, {
+           children: [(0, pU.jsx)(mU, {
+             info: KU
+           }), yU && (0, pU.jsxs)("div", {
+             className: "ApprovalInfoPopupActions",
+             children: [!0 !== KU.manualOverride && (0, pU.jsx)(ZU.h, {
+ ... (41 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1933-L1943` → after: `L1554-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1554-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1554-L1573) · [Before (L1933-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1933-L1943)

```diff
-         adMobPrivacyOptionsRequired: rr
-       } = (0, Sr.q)(["adMobPrivacyOptionsRequired"]);
-       if (!rr) return null;
-       return (0, Br.jsx)(br.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await Rr.b.request("ads.showPrivacyOptions", {})
-             } catch (rr) {
-               console.error("Failed to open AdMob privacy options:", rr)
+         t: UU,
+         selectedLanguage: oU
+       } = (0, RU.J)();
+       return {
+         statusText: oU => UU(DU[oU]),
+         rowText: yU => {
+           const DU = (UU, yU) => (0, qU.wb)((0, RU.p)(oU.code, UU), 0, yU),
+             VU = (oU, yU) => null === yU ? oU : UU("studio:approvalWithMinDays", {
+               value: oU,
+               days: yU
+             });
+           switch (yU.kind) {
+             case "ownerAccountAge": {
+               const oU = yU.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: UU("studio:approvalAccountAgeLabel"),
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1945-L1948` → after: `L1575-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1575-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1575-L1615) · [Before (L1945-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1945-L1948)

```diff
-           })()
-         },
-         children: "Manage Privacy Choices"
-       })
+             case "sinceUnbannedOrUnmuted":
+               return {
+                 label: UU("studio:approvalSinceUnbannedLabel"), value: VU(DU("studio:approvalSinceUnbannedLabel", yU.sinceMs), yU.minDays)
+               };
+             case "reportHold": {
+               const {
+                 detail: oU
+               } = yU;
+               if (null === oU) return {
+                 label: UU("studio:approvalUnderInvestigation"),
+                 value: null
+               };
+               const qU = oU.weightedReporters.toFixed(1),
+                 RU = oU.threshold.toFixed(1),
+                 VU = UU("studio:approvalReportHoldLabel", {
+                   hours: oU.windowHours
+ ... (25 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1952-L1967` → after: `L1626-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1626-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/141.js#L1626-L1721) · [Before (L1952-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/141.js#L1952-L1967)

```diff
-       return (0, pr.useEffect)((() => {
-         const rr = window.location.hash.slice(1);
-         var Lr;
-         "" !== rr && (null === (Lr = document.getElementById(rr)) || void 0 === Lr || Lr.scrollIntoView())
-       }), []), (0, Br.jsxs)(Br.Fragment, {
-         children: [(0, Kr.isDiscordClient)() && (0, Br.jsx)(Br.Fragment, {
-           children: (0, Br.jsx)(br.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, kr.m)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Br.jsx)(Fr, {}), (0, Br.jsx)(qr.b, {
-           className: "PrivacyPolicyLinks"
-         }), (0, Br.jsx)(Yr, {})]
+       const [UU, oU] = (0, qU.useState)(!1);
+       return (0, qU.useLayoutEffect)((() => {
+         let UU = !0;
+         return (0, RU.g)().then((() => {
+           UU && oU(!0)
+         })), () => {
+           UU = !1
+         }
+       }), []), UU
+     }
+   },
+   10705: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => CU,
+       f: () => wU
+     });
+ ... (80 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L8` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/142.js#L4-L15) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/142.js#L4-L8)

```diff
-   7793: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       WorldCodeAiChatGptNotice: () => qr,
-       WorldCodeAiDeepSeekNotice: () => yr,
-       WorldCodeAiMistralNotice: () => Nr,
+   10498: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => VU,
+       f: () => DU
+     });
+     var qU = yU(2411);
+     const RU = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       DU = UU => "string" === typeof UU.icon && "" !== UU.icon && "string" === typeof UU.keycode && RU.test(UU.keycode),
+       VU = UU => "Space" === UU ? "_" : qU.e[UU]
+   },
+   39415: (UU, oU, yU) => {
+     yU.d(oU, {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L11-L63` → after: `L368-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L368-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/142.js#L368-L391) · [Before (L11-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/142.js#L11-L63)

```diff
-       j: () => Sr,
-       n: () => kr,
-       o: () => br
-     });
-     var pr = tr(1317),
-       sr = tr(7797),
-       Kr = tr(1423);
-     const Cr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       br = "https://openai.com/policies/terms-of-use/",
-       kr = "https://openai.com/policies/privacy-policy/",
-       Sr = "https://openai.com/enterprise-privacy/",
-       Rr = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function Nr() {
-       const {
-         t: rr
- ... (37 more removed lines; see GitHub link above)
+       j: () => ZU
+     });
+     const qU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+         length: 10
+       }, ((UU, oU) => `Digit${oU}`)), ...Array.from({
+         length: 12
+       }, ((UU, oU) => `F${oU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((UU, oU) => `Numpad${oU}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       RU = new Map(qU.map(((UU, oU) => [UU, oU])));
+ 
+     function DU(UU) {
+       var oU;
+       return null !== (oU = RU.get(UU)) && void 0 !== oU ? oU : 0
+     }
+     const VU = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [142, 143, 727];
+ export const ids = [143, 144];
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   7797: (rr, Lr, tr) => {
+   8036: (UU, oU, yU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L6)

```diff
-       e: () => sr
+       b: () => RU
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L8)

```diff
-     var pr = tr(1423);
+     var qU = yU(1548);
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L27)

```diff
-   7793: (rr, Lr, tr) => {
+   8034: (UU, oU, yU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L32-L33` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L32-L33) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L32-L33)

```diff
-       c: () => Cr,
-       g: () => Rr,
+       b: () => VU,
+       f: () => nU,
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L35-L36` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L35-L36) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L35-L36)

```diff
-       n: () => kr,
-       o: () => br
+       l: () => MU,
+       n: () => kU
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L38-L40) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L38-L40)

```diff
-     var pr = tr(1317),
-       sr = tr(7797),
-       Kr = tr(1423);
+     var qU = yU(1440),
+       RU = yU(8036),
+       DU = yU(1548);
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L50)

```diff
-       } = (0, pr.z)();
+       } = (0, qU.J)();
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L52)

```diff
-         children: [rr("aiHelperSafetyCheck:notice"), " ", (0, Kr.jsx)(sr.e, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L55)

```diff
-         }), " ", (0, Kr.jsx)(sr.e, {
+         }), " ", (0, DU.jsx)(RU.b, {
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L65)

```diff
-       } = (0, pr.z)();
+       } = (0, qU.J)();
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L67)

```diff
-         children: [rr("superBotXd:deepSeekNotice"), " ", (0, Kr.jsx)(sr.e, {
+         children: [UU("superBotXd:deepSeekNotice"), " ", (0, DU.jsx)(RU.b, {
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L77)

```diff
-       } = (0, pr.z)();
+       } = (0, qU.J)();
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L79)

```diff
-         children: [rr("aiHelperChatGpt:notice"), " ", (0, Kr.jsx)(sr.e, {
+         children: [UU("aiHelperChatGpt:notice"), " ", (0, DU.jsx)(RU.b, {
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/143.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/143.js#L82)

```diff
-         }), " ", (0, Kr.jsx)(sr.e, {
+         }), " ", (0, DU.jsx)(RU.b, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/144.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/144.js#L4-L6)

```diff
-   7806: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => Kr
+   8034: (UU, oU, yU) => {
+     yU.d(oU, {
+       WorldCodeAiChatGptNotice: () => PU,
+       WorldCodeAiDeepSeekNotice: () => hU,
+       WorldCodeAiMistralNotice: () => TU,
+       b: () => VU,
+       f: () => nU,
+       j: () => ZU,
+       l: () => MU,
+       n: () => kU
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L9` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/144.js#L15-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/144.js#L8-L9)

```diff
-     var pr = tr(1317),
-       sr = tr(1423);
+     var qU = yU(1440),
+       RU = yU(8036),
+       DU = yU(1548);
+     const VU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       kU = "https://openai.com/policies/terms-of-use/",
+       MU = "https://openai.com/policies/privacy-policy/",
+       ZU = "https://openai.com/enterprise-privacy/",
+       nU = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L14-L224` → after: `L27-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L27-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/144.js#L27-L61) · [Before (L14-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/144.js#L14-L224)

```diff
-       } = (0, pr.z)();
-       return (0, sr.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, sr.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: rr("homePage:termsOfService")
-         }), (0, sr.jsx)("p", {
-           children: (0, sr.jsx)("em", {
-             children: "Last updated: November 30, 2026"
-           })
-         }), (0, sr.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, sr.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, sr.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (195 more removed lines; see GitHub link above)
+       } = (0, qU.J)();
+       return (0, DU.jsxs)(DU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
+           href: ZU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, DU.jsx)(RU.b, {
+           href: nU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function hU() {
+       const {
+         t: UU
+       } = (0, qU.J)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 146];
+ export const ids = [144, 145, 743];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/145.js#L4-L6)

```diff
-   7816: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => er
+   8036: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => RU
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L20` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/145.js#L8-L45) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/145.js#L8-L20)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(646),
-       Cr = tr(1317),
-       br = tr(1678),
-       kr = tr(2369),
-       Sr = tr(1735),
-       Rr = tr(1239),
-       Nr = tr(1231),
-       yr = tr(1554),
-       qr = tr(7820),
-       Br = tr(3489),
-       ar = tr(1423);
+     var qU = yU(1548);
+ 
+     function RU(UU) {
+       let {
+         href: oU,
+         children: yU
+       } = UU;
+       return (0, qU.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: oU,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [yU, " ", (0, qU.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L25-L57` → after: `L50-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/145.js#L50-L58) · [Before (L25-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/145.js#L25-L57)

```diff
-       } = (0, Cr.z)(), {
-         userContext: Lr
-       } = (0, Rr.b)(), tr = (0, Nr.g)(), pr = rr((0, Br.l)(Kr.f.id).nameKey), er = Lr.getPlayerRanks().includes(Kr.f.rank);
-       return (0, ar.jsx)("div", {
-         className: sr()("HyperRankWelcome AnimFadeInScaleUp", {
-           StorePortrait: tr
-         }),
-         children: (0, ar.jsxs)("div", {
-           className: "HyperRankWelcomeBody",
-           children: [(0, ar.jsx)(kr.c, {
-             className: "HyperRankWelcomeLogo"
-           }), (0, ar.jsx)("div", {
-             className: "HyperRankWelcomeTitle FullyFancyText",
-             children: rr("hyperRankWelcome:title", {
-               rank: pr
-             })
- ... (17 more removed lines; see GitHub link above)
+       } = (0, qU.J)();
+       return (0, DU.jsxs)(DU.Fragment, {
+         children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
+           href: ZU,
+           children: UU("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, DU.jsx)(RU.b, {
+           href: nU,
+           children: UU("aiHelperSafetyCheck:privacyPolicy")
+         })]
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L78-L108` → after: `L62-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/145.js#L62-L70) · [Before (L78-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/145.js#L78-L108)

```diff
-     function ar(rr) {
-       let {
-         iconName: Lr,
-         iconCountPerGroup: tr,
-         animation: pr,
-         midShowerStart: sr = !1,
-         customClass: Kr
-       } = rr;
-       const [Cr, br] = (0, yr.useState)({});
-       return (0, yr.useEffect)((() => {
-         const rr = {};
-         for (const Lr of Array.from(Array(3).keys())) {
-           rr[Lr] = [];
-           for (let pr = 0; pr < tr; pr++) rr[Lr].push({
-             left: 100 * Math.random() + "%",
-             animationDelay: 20 * Math.random() * (sr ? -1 : 1) + "s"
- ... (15 more removed lines; see GitHub link above)
+     function hU() {
+       const {
+         t: UU
+       } = (0, qU.J)();
+       return (0, DU.jsxs)(DU.Fragment, {
+         children: [UU("superBotXd:deepSeekNotice"), " ", (0, DU.jsx)(RU.b, {
+           href: VU,
+           children: UU("superBotXd:deepSeekPrivacyPolicy")
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L119-L164` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/145.js#L77-L84) · [Before (L119-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/145.js#L119-L164)

```diff
-       } = (0, er.z)(), {
-         pack: tr
-       } = (0, pr.x)(), {
-         userContext: yr
-       } = (0, Nr.b)();
-       if (tr) {
-         const rr = Cr.b[tr];
-         if (null === rr || void 0 === rr || !rr.purchasable) return (0, Br.jsx)(Rr.NavigatePreserveSearch, {
-           to: "/"
-         })
-       } else if ((0, sr.o)(Date.now()) !== Kr.r) return (0, Br.jsx)(vr.default, {});
-       const wr = tr ? Cr.b[tr] : null,
-         xr = tr ? br.j[(0, kr.l)(tr)] : null,
-         jr = void 0 !== (null === wr || void 0 === wr ? void 0 : wr.characterSet) || null !== wr && void 0 !== wr && wr.singleItem ? wr.displayName : `${null!==(rr=null===wr||void 0===wr?void 0:wr.displayName)&&void 0!==rr?rr:tr} Pack`,
-         gr = Lr((0, Zr.l)(Kr.r.id).nameKey),
-         cr = wr ? `Your ${jr} is Ready!` : `Welcome To ${gr}!`,
- ... (30 more removed lines; see GitHub link above)
+       } = (0, qU.J)();
+       return (0, DU.jsxs)(DU.Fragment, {
+         children: [UU("aiHelperChatGpt:notice"), " ", (0, DU.jsx)(RU.b, {
+           href: kU,
+           children: UU("aiHelperChatGpt:terms")
+         }), " ", (0, DU.jsx)(RU.b, {
+           href: MU,
+           children: UU("aiHelperChatGpt:privacyPolicy")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   7816: (rr, Lr, tr) => {
+   8038: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L8-L20` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/146.js#L8-L9) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/146.js#L8-L20)

```diff
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(646),
-       Cr = tr(1317),
-       br = tr(1678),
-       kr = tr(2369),
-       Sr = tr(1735),
-       Rr = tr(1239),
-       Nr = tr(1231),
-       yr = tr(1554),
-       qr = tr(7820),
-       Br = tr(3489),
-       ar = tr(1423);
+     var qU = yU(1440),
+       RU = yU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L25-L57` → after: `L14-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L14-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/146.js#L14-L239) · [Before (L25-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/146.js#L25-L57)

```diff
-       } = (0, Cr.z)(), {
-         userContext: Lr
-       } = (0, Rr.b)(), tr = (0, Nr.g)(), pr = rr((0, Br.l)(Kr.f.id).nameKey), er = Lr.getPlayerRanks().includes(Kr.f.rank);
-       return (0, ar.jsx)("div", {
-         className: sr()("HyperRankWelcome AnimFadeInScaleUp", {
-           StorePortrait: tr
-         }),
-         children: (0, ar.jsxs)("div", {
-           className: "HyperRankWelcomeBody",
-           children: [(0, ar.jsx)(kr.c, {
-             className: "HyperRankWelcomeLogo"
-           }), (0, ar.jsx)("div", {
-             className: "HyperRankWelcomeTitle FullyFancyText",
-             children: rr("hyperRankWelcome:title", {
-               rank: pr
-             })
- ... (17 more removed lines; see GitHub link above)
+       } = (0, qU.J)();
+       return (0, RU.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, RU.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: UU("homePage:termsOfService")
+         }), (0, RU.jsx)("p", {
+           children: (0, RU.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, RU.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, RU.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, RU.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+ ... (210 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/147.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/147.js#L4-L7)

```diff
-   7820: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => fr,
-       g: () => lr
+   8046: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => hU
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L9-L35` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/147.js#L8-L16) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/147.js#L9-L35)

```diff
-     var pr = tr(646),
-       sr = tr(1317),
-       Kr = tr(5281),
-       Cr = tr(1554),
-       br = tr(5287),
-       kr = tr(7827),
-       Sr = tr(1218),
-       Rr = tr.n(Sr),
-       Nr = tr(72),
-       yr = tr(3227),
-       qr = tr(1423);
- 
-     function Br(rr, Lr, tr) {
-       return "times" === Lr.unit ? rr("store:benefitTimes", {
-         count: tr
-       }) : tr.toLocaleString()
- ... (11 more removed lines; see GitHub link above)
+     var qU = yU(1812),
+       RU = yU(68),
+       DU = yU(116),
+       VU = yU(1877),
+       kU = yU(1479),
+       MU = yU(390),
+       ZU = yU(770);
+     const nU = new URL(kU.k[MU.e.PRODUCTION]).origin;
+     var TU = yU(1548);
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L38-L43` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/147.js#L19) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/147.js#L38-L43)

```diff
-       const {
-         t: rr
-       } = (0, sr.z)(), Lr = function() {
-         const [rr, Lr] = (0, Nr.useState)(yr.r);
-         return (0, Nr.useEffect)((() => (0, yr.t)(Lr)), []), rr
-       }(), tr = (0, Nr.useRef)(null);
+       const UU = (0, VU.x)();
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L45` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/147.js#L21-L27) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/147.js#L45)

```diff
-         Lr && function(rr) {
+         const oU = DU.currentUrl.getSearchParam("code");
+         DU.currentUrl.removeSearchParam("code"), null === oU && (console.error("No authorization code found in the URL"), window.close());
+         const yU = {
+           type: `oauth_authentication_${UU.providerName}`,
+           code: oU
+         };
+         for (const UU of (RU = window.location.origin) === nU ? [RU, `https://${ZU.c}`] : [RU]) {
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L47-L115` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/147.js#L29-L40) · [Before (L47-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/147.js#L47-L115)

```diff
-           let tr = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.parentElement) && void 0 !== Lr ? Lr : null;
-           for (; tr && !(["auto", "scroll"].includes(getComputedStyle(tr).overflowY) && tr.scrollHeight > tr.clientHeight + 1);) tr = tr.parentElement;
-           if (!rr || !tr) return;
-           const pr = rr.getBoundingClientRect(),
-             sr = tr.getBoundingClientRect(),
-             Kr = tr.scrollTop + pr.top - sr.top - (tr.clientHeight - pr.height) / 2;
-           tr.scrollTo({
-             top: Kr,
-             behavior: "smooth"
-           })
-         }(tr.current)
-       }), [Lr]), (0, qr.jsxs)("div", {
-         className: "HyperRankPerkTile HyperRankGameBenefits",
-         children: [(0, qr.jsx)("b", {
-           className: "HyperRankGameBenefitsTitle",
-           children: rr("store:benefitsTitle")
- ... (53 more removed lines; see GitHub link above)
+           null === (qU = window.opener) || void 0 === qU || qU.postMessage(yU, UU)
+         }
+         var RU;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, TU.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, TU.jsx)(qU.b, {
+           showFace: !0,
+           loading: !0
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   7836: (rr, Lr, tr) => {
+   8048: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L16` → after: `L8-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L8-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/148.js#L8-L165) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/148.js#L8-L16)

```diff
-     var pr = tr(1548),
-       sr = tr(72),
-       Kr = tr(120),
-       Cr = tr(1746),
-       br = tr(1371),
-       kr = tr(375),
-       Sr = tr(693);
-     const Rr = new URL(br.j[kr.b.PRODUCTION]).origin;
-     var Nr = tr(1423);
+     var qU = yU(68),
+       RU = yU(1877),
+       DU = yU(1350),
+       VU = yU.n(DU),
+       kU = yU(390),
+       MU = yU(8060),
+       ZU = yU(1721),
+       nU = yU(1870),
+       TU = yU(5931),
+       hU = yU(1799),
+       PU = yU(4961),
+       pU = yU(5937),
+       mU = yU(2028),
+       CU = yU(5922),
+       wU = yU(1369),
+       KU = yU(21),
+ ... (142 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L19-L25` → after: `L168-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L168-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/148.js#L168-L250) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/148.js#L19-L25)

```diff
-       const rr = (0, Cr.x)();
-       return (0, sr.useEffect)((() => {
-         const Lr = Kr.currentUrl.getSearchParam("code");
-         Kr.currentUrl.removeSearchParam("code"), null === Lr && (console.error("No authorization code found in the URL"), window.close());
-         const tr = {
-           type: `oauth_authentication_${rr.providerName}`,
-           code: Lr
+       var UU, oU, yU, DU;
+       const {
+         t: rU
+       } = (0, sU.J)(), aU = (0, nU.useNavigatePreserveSearch)(), JU = (0, RU.s)(), {
+         userContext: YU,
+         isUserContextUpdating: HU
+       } = (0, wU.c)(), [zU, vU] = (0, QU.h)(), [tU, gU] = (0, QU.g)(), LU = (0, qU.useRef)(!1), [IU, BU] = (0, TU.g)(), jU = (0, OU.F)(IU), [SU, dU] = (0, qU.useState)(null !== (UU = jU.searchQuery) && void 0 !== UU ? UU : ""), uU = (0, qU.useRef)(null), {
+         searchQuery: XU
+       } = jU;
+       (0, qU.useEffect)((() => {
+         dU(null !== XU && void 0 !== XU ? XU : ""), uU.current && (uU.current.value = null !== XU && void 0 !== XU ? XU : "")
+       }), [XU]);
+       const [EU, WU] = (0, qU.useState)(null), [cU, iU] = (0, qU.useState)(!1), [fU, Uo] = (0, qU.useState)(!1), [oo, yo] = (0, qU.useState)(0), qo = (0, qU.useRef)(0), Ro = JSON.stringify(jU), Do = (0, OU.l)();
+ 
+       function Vo() {
+         null !== Do ? (aU(Do), KU.e.set({
+ ... (67 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L27-L39` → after: `L252-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L252-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/148.js#L252-L450) · [Before (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/148.js#L27-L39)

```diff
-         for (const rr of (sr = window.location.origin) === Rr ? [sr, `https://${Sr.c}`] : [sr]) {
-           var pr;
-           null === (pr = window.opener) || void 0 === pr || pr.postMessage(tr, rr)
-         }
-         var sr;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, Nr.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, Nr.jsx)(pr.e, {
-           showFace: !0,
-           loading: !0
+       return (0, GU.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, GU.jsx)(hU.c, {
+           onClick: Vo,
+           children: rU(null === Do ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, GU.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, GU.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, GU.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: rU("shaderPackListing:title")
+             }), (0, GU.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, GU.jsx)("div", {
+                 className: VU()("ShaderPackBrowseSort", {
+ ... (183 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/149.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/149.js#L4-L6)

```diff
-   7838: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       default: () => Jr
+   8066: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => hU,
+       g: () => PU,
+       h: () => TU,
+       l: () => pU
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L8-L40` → after: `L11-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/149.js#L11-L36) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/149.js#L8-L40)

```diff
-     var pr = tr(72),
-       sr = tr(1746),
-       Kr = tr(1218),
-       Cr = tr.n(Kr),
-       br = tr(375),
-       kr = tr(7848),
-       Sr = tr(1554),
-       Rr = tr(1735),
-       Nr = tr(5704),
-       yr = tr(1678),
-       qr = tr(4672),
-       Br = tr(5710),
-       ar = tr(1920),
-       er = tr(5700),
-       Zr = tr(1239),
-       vr = tr(26),
- ... (17 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(8060),
+       DU = yU(1860),
+       VU = yU(8055),
+       kU = yU(8068),
+       MU = yU(1369);
+     const ZU = "shaderPackListingView",
+       nU = "shaderPackListingFilterOpen";
+ 
+     function TU() {
+       var UU;
+       const [oU, yU] = (0, kU.d)(ZU, RU.F[0]);
+       return [null !== (UU = RU.F.find((UU => UU === oU))) && void 0 !== UU ? UU : RU.F[0], yU]
+     }
+ 
+     function hU() {
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L174-L175` → after: `L40-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L40-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/149.js#L40-L239) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/149.js#L174-L175)

```diff
-       } = (0, Zr.b)(), [Jr, Wr] = (0, Yr.i)(), [Pr, or] = (0, Yr.f)(), Or = (0, pr.useRef)(!1), [Ar, dr] = (0, Nr.n)(), Ir = (0, fr.B)(Ar), [Xr, Mr] = (0, pr.useState)(null !== (rr = Ir.searchQuery) && void 0 !== rr ? rr : ""), hr = (0, pr.useRef)(null), {
-         searchQuery: mr
+       } = (0, MU.c)(), [yU, RU] = (0, qU.useState)(null), VU = (0, qU.useRef)(new Set);
+ 
+       function kU(UU, oU) {
+         RU((yU => {
+           const qU = new Set(yU);
+           return oU ? qU.add(UU) : qU.delete(UU), qU
+         }))
+       }
+       return (0, qU.useEffect)((() => {
+         if (oU) return;
+         let yU = !1;
+         return DU.b.getFavouriteShaderPacks(UU).then((UU => {
+           yU || RU(new Set(UU))
+         })).catch((UU => {
+           console.error("Failed to get favourite shader packs", UU), yU || RU(new Set)
+         })), () => {
+ ... (184 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L177-L206` → after: `L241-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L241-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/149.js#L241-L259) · [Before (L177-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/149.js#L177-L206)

```diff
-       (0, pr.useEffect)((() => {
-         Mr(null !== mr && void 0 !== mr ? mr : ""), hr.current && (hr.current.value = null !== mr && void 0 !== mr ? mr : "")
-       }), [mr]);
-       const [Gr, Qr] = (0, pr.useState)(null), [Vr, zr] = (0, pr.useState)(!1), [Ur, rL] = (0, pr.useState)(!1), [LL, tL] = (0, pr.useState)(0), pL = (0, pr.useRef)(0), sL = JSON.stringify(Ir), KL = (0, fr.j)();
- 
-       function CL() {
-         null !== KL ? (lr(KL), vr.d.set({
-           openEverythingMenuName: br.o.SETTINGS,
-           openSettingsCategory: "FB"
-         })) : lr("/")
-       }
- 
-       function bL(rr) {
-         dr((Lr => {
-           (0, fr.kb)(Lr, {
-             ...Ir,
- ... (14 more removed lines; see GitHub link above)
+       if (null === UU.brokenError || VU && !VU.error || DU.push({
+           tone: "warning",
+           text: RU("shaderPackListing:ownerBroken"),
+           detail: UU.brokenError
+         }), null !== VU && void 0 !== VU && VU.error) DU.push({
+         tone: "warning",
+         text: RU(oU ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, qU.k)(VU.error) ? null : VU.error
+       });
+       else if (VU) {
+         const UU = null === VU.renderNotBefore ? 0 : VU.renderNotBefore - yU,
+           qU = String(Math.ceil(UU / 6e4)),
+           kU = RU(oU ? UU > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : UU > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: qU
+           });
+         DU.push({
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L208-L427` → after: `L261-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L261-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/149.js#L261-L379) · [Before (L208-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/149.js#L208-L427)

```diff
-       }(0, er.b)(CL), (0, Yr.b)(), (0, pr.useEffect)((() => {
-         if (ir) return;
-         const rr = ++pL.current,
-           Lr = JSON.parse(sL);
-         zr(!0), rL(!1), async function(rr) {
-           if ("mine" === rr.section) return {
-             kind: "owned",
-             packs: await wr.c.getOwnedShaderPacks(Er)
-           };
-           const Lr = "favourites" === rr.section,
-             tr = Lr && (0, fr.m)(rr),
-             pr = await wr.c.getShaderPacks(Er, {
-               sort: Lr ? fr.d : rr.sort,
-               features: tr ? [] : rr.withFeatures,
-               withoutFeatures: tr ? [] : rr.withoutFeatures,
-               searchQuery: rr.searchQuery,
- ... (204 more removed lines; see GitHub link above)
+       }
+       return UU.listed || DU.push({
+         tone: "info",
+         text: RU("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), DU
+     }
+ 
+     function tU(UU) {
+       return Math.max(1, Math.round(UU / 1024))
+     }
+ 
+     function gU(UU, oU, yU) {
+       return UU instanceof RU.b && UU.errorMessageForUser ? UU.errorMessageForUser : oU(yU)
+     }
+   },
+ ... (103 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L4-L6)

```diff
-   7850: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => br
+   44423: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       ShaderPackCategory: () => cU
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L8` → after: `L8-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L8-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L8-L140) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L8)

```diff
-     var pr = tr(1218),
+     var qU = yU(68),
+       RU = yU(1799),
+       DU = yU(1440),
+       VU = yU(99),
+       kU = yU(8114),
+       MU = yU(376),
+       ZU = yU(8150),
+       nU = yU(8146),
+       TU = yU(4477),
+       hU = yU(36215),
+       PU = yU(4479),
+       pU = yU(8055),
+       mU = yU(6486),
+       CU = yU(4802),
+       wU = yU(6519),
+       KU = yU(4454);
+ ... (117 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L10-L11` → after: `L142-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L142-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L142-L167) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L10-L11)

```diff
-       Kr = tr(1317),
-       Cr = tr(1423);
+       tU = yU(4459),
+       gU = yU(1721),
+       LU = yU(8095);
+     const IU = {
+         ready: "shaderPack:statusReady",
+         readyAfterReload: "shaderPack:statusReadyAfterReload",
+         noWebGpu: "shaderPack:statusNoWebGpu",
+         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
+         failed: "shaderPack:statusFailed",
+         failedRecheck: "shaderPack:statusFailedRecheck",
+         wrongApiVersion: "shaderPack:statusWrongApiVersion",
+         checking: "shaderPack:statusChecking",
+         unchecked: "shaderPack:statusUnchecked",
+         noCompiler: "shaderPack:statusNoCompiler"
+       },
+       BU = {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L15-L16` → after: `L171-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L171-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L171-L287) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L15-L16)

```diff
-         item: Lr,
-         className: tr
+         stored: oU,
+         checking: yU,
+         webGpuUsable: qU,
+         changePending: RU,
+         compiler: DU,
+         t: VU
+       } = UU;
+       const kU = function(UU, oU, yU, qU, RU) {
+           const DU = (0, ZU.storedPackOutcome)(UU, RU);
+           return "none" === DU.kind ? "noCompiler" === DU.reason ? oU ? "checking" : "noCompiler" : "presetOff" === DU.reason ? (0, ZU.shaderPackNeedsCheck)(UU, RU) ? lU(oU, yU) : "failedRecheck" : "otherApiVersion" === DU.reason ? "wrongApiVersion" : "failed" : (0, KU.f)() ? "ha … [truncated]
+         }(oU, yU, qU, RU, DU),
+         MU = "failed" === kU || "failedRecheck" === kU,
+         nU = MU || "wrongApiVersion" === kU || "noCompiler" === kU,
+         TU = "ready" === kU || "readyAfterReload" === kU ? oU.validation.offInStrict : [];
+       return (0, rU.jsxs)(rU.Fragment, {
+         children: [(0, rU.jsxs)("div", {
+ ... (101 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L20-L121` → after: `L291-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L291-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L291-L325) · [Before (L20-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L20-L121)

```diff
-       } = (0, Kr.z)();
-       return null === Lr.renderId || Lr.previewsOutdated ? (0, Cr.jsx)("div", {
-         className: sr()("ShaderPackPreviewsNotice", tr),
-         children: (0, Cr.jsx)("span", {
-           children: pr(null === Lr.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
-     }
-   },
-   7866: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Sr
-     });
-     var pr = tr(1218),
-       sr = tr.n(pr),
-       Kr = tr(7848),
- ... (86 more removed lines; see GitHub link above)
+       } = (0, DU.J)(), wU = function() {
+         const UU = bU(),
+           oU = xU(),
+           yU = (0, YU.useNavigatePreserveSearch)();
+         return qU => {
+           UU ? window.open(HU.currentUrl.mergeSearchParamsInto(qU), "_blank", "noopener") : (oU(), yU(qU))
+         }
+       }(), [KU, FU] = (0, qU.useState)(null), [lU, aU] = (0, qU.useState)(null), [GU, QU] = (0, qU.useState)(null), [AU, zU] = (0, qU.useState)(null), [vU] = (0, qU.useState)(MU.l), [tU, gU] = (0, qU.useState)(!0), [LU, IU] = (0, qU.useState)(!1), BU = (0, uU.b)(), [jU, cU] = (0, … [truncated]
+         loading: iU,
+         error: fU,
+         setError: Uo,
+         onFiles: oo
+       } = (0, JU.d)((async UU => {
+         const oU = await (0, kU.loadPageShaderPackCompiler)();
+         if (!oU) return void Uo(CU("shaderPack:compilerUnavailable"));
+         QU(oU);
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L123-L126` → after: `L327-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L327-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L327-L345) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L123-L126)

```diff
-         return Kr.c.getFavouriteShaderPacks(rr).then((rr => {
-           tr || sr(new Set(rr))
-         })).catch((rr => {
-           console.error("Failed to get favourite shader packs", rr), tr || sr(new Set)
+         return async function() {
+           const oU = (0, VU.hasUsableWebGpuAdapter)(),
+             [yU, qU] = await Promise.all([(0, TU.c)(), (0, ZU.loadOwnShaderPack)()]);
+           if (UU) return;
+           FU(yU), aU(qU), IU(!0), gU(!1);
+           const RU = null !== yU ? (0, kU.loadPageShaderPackCompiler)() : null,
+             DU = await oU;
+           if (UU) return;
+           zU(DU);
+           const MU = await RU;
+           if (UU) return;
+           if (QU(MU), null === yU || null === MU) return;
+           const PU = await (0, hU.withCurrentPreset)(yU, MU),
+             pU = DU && !(0, uU.b)() && (0, ZU.shaderPackNeedsCheck)(PU, MU) ? await (0, nU.d)(PU, MU) : PU;
+           UU || pU === yU || FU((UU => UU === yU ? pU : UU))
+         }().catch((oU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L130-L142` → after: `L349-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L349-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L349-L450) · [Before (L130-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L130-L142)

```diff
-       }), [rr, Lr]), {
-         isFavourite: rr => null === tr ? null : tr.has(rr),
-         toggle: function(Lr) {
-           if (null === tr || Cr.current.has(Lr)) return;
-           Cr.current.add(Lr);
-           const pr = !tr.has(Lr);
-           br(Lr, pr), (pr ? Kr.c.favouriteShaderPack(rr, Lr) : Kr.c.unfavouriteShaderPack(rr, Lr)).catch((rr => {
-             console.error("Failed to change a favourite shader pack", rr), br(Lr, !pr)
-           })).finally((() => {
-             Cr.current.delete(Lr)
-           }))
-         }
-       }
+       }), []);
+       const Ro = null !== jU && void 0 !== jU ? jU : tU ? null : eU(KU),
+         Do = WU(KU),
+         Vo = null !== Do && void 0 !== Do ? Do : lU,
+         ko = {
+           checking: LU,
+           webGpuUsable: AU,
+           changePending: (0, ZU.isShaderPackChangePending)(),
+           compiler: GU,
+           t: CU
+         };
+       return (0, rU.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, rU.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: CU("shaderPack:intro")
+ ... (86 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L145` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L453) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L145)

```diff
-   7840: (rr, Lr, tr) => {
+   8055: (UU, oU, yU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L152` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L460-L461) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L152)

```diff
-       I: () => ar,
+       H: () => QU,
+       L: () => mU,
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L154` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L463-L464) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L154)

```diff
-       O: () => Jr,
+       P: () => zU,
+       Q: () => VU,
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L156` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L466) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L156)

```diff
-       V: () => Wr,
+       W: () => MU,
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L162` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L470) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L162)

```diff
-       g: () => er,
+       f: () => OU,
```

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L166-L171` → after: `L473-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L473-L479) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L166-L171)

```diff
-       kb: () => Er,
-       m: () => Fr,
-       p: () => qr,
-       r: () => ir,
-       v: () => or,
-       w: () => Br
+       jb: () => YU,
+       k: () => hU,
+       l: () => TU,
+       o: () => AU,
+       s: () => PU,
+       w: () => HU,
+       y: () => gU
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L173-L175` → after: `L481-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L481-L483) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L173-L175)

```diff
-     var pr = tr(7848),
-       sr = tr(160),
-       Kr = tr(5704);
+     var qU = yU(8060),
+       RU = yU(183),
+       DU = yU(5931);
```

#### 15. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L177-L180` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L485-L488) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L177-L180)

```diff
-       br = `${Cr}/publish`;
- 
-     function kr(rr) {
-       return `${Cr}/${encodeURIComponent(rr)}`
+       kU = `${VU}/publish`;
+ 
+     function MU(UU) {
+       return `${VU}/${encodeURIComponent(UU)}`
```

#### 16. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L240` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L548) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L240)

```diff
-         br = (null !== (Lr = rr.get(gr)) && void 0 !== Lr ? Lr : ur).split(","),
+         kU = (null !== (oU = UU.get(sU)) && void 0 !== oU ? oU : JU).split(","),
```

#### 17. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L243-L248` → after: `L551-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L551-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L551-L556) · [Before (L243-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L243-L248)

```diff
-         section: "favourites" === Cr || "mine" === Cr ? Cr : "explore",
-         sort: null !== (tr = pr.y.find((Lr => Lr === rr.get(jr)))) && void 0 !== tr ? tr : fr,
-         withFeatures: Br.filter((rr => br.includes(rr) && !br.includes(`-${rr}`))),
-         withoutFeatures: Br.filter((rr => br.includes(`-${rr}`))),
-         searchQuery: (null === (sr = rr.get(cr)) || void 0 === sr ? void 0 : sr.slice(0, pr.K)) || null,
-         pageNumber: (0, Kr.f)(rr.get(Kr.b)),
+         section: "favourites" === VU || "mine" === VU ? VU : "explore",
+         sort: null !== (yU = qU.z.find((oU => oU === UU.get(lU)))) && void 0 !== yU ? yU : OU,
+         withFeatures: pU.filter((UU => kU.includes(UU) && !kU.includes(`-${UU}`))),
+         withoutFeatures: pU.filter((UU => kU.includes(`-${UU}`))),
+         searchQuery: (null === (RU = UU.get(rU)) || void 0 === RU ? void 0 : RU.slice(0, qU.M)) || null,
+         pageNumber: (0, DU.d)(UU.get(DU.c)),
```

#### 18. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L256` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L564) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L256)

```diff
-       (0, Kr.j)(rr, xr, "explore" === Lr.section ? null : Lr.section), (0, Kr.j)(rr, jr, Lr.sort === fr ? null : Lr.sort), (0, Kr.j)(rr, gr, pr === ur ? null : pr), (0, Kr.j)(rr, cr, Lr.searchQuery), (0, Kr.j)(rr, lr, null !== (tr = vr(Lr.banned)) && void 0 !== tr ? tr : null), ( … [truncated]
+       (0, DU.e)(UU, eU, "explore" === oU.section ? null : oU.section), (0, DU.e)(UU, lU, oU.sort === OU ? null : oU.sort), (0, DU.e)(UU, sU, qU === JU ? null : qU), (0, DU.e)(UU, rU, oU.searchQuery), (0, DU.e)(UU, aU, null !== (yU = KU(oU.banned)) && void 0 !== yU ? yU : null), ( … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L269` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L577) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L269)

```diff
-       }), `${Cr}?${Lr.toString()}`
+       }), `${VU}?${oU.toString()}`
```

#### 20. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L283` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L591) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L283)

```diff
-         return "with" === tr ? [Lr] : "without" === tr ? [`-${Lr}`] : []
+         return "with" === yU ? [oU] : "without" === yU ? [`-${oU}`] : []
```

#### 21. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L320` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L628) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L320)

```diff
-         detail: (0, pr.m)(Cr.error) ? null : Cr.error
+         detail: (0, qU.k)(VU.error) ? null : VU.error
```

#### 22. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L346` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L654) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L346)

```diff
-       return rr instanceof sr.d && rr.errorMessageForUser ? rr.errorMessageForUser : Lr(tr)
+       return UU instanceof RU.b && UU.errorMessageForUser ? UU.errorMessageForUser : oU(yU)
```

#### 23. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L349` → after: `L657-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L657-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L657-L699) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L349)

```diff
-   7860: (rr, Lr, tr) => {
+   36215: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       SHADER_PACK_PRESETS: () => DU,
+       isShaderPackPreset: () => VU,
+       loadShaderPackPreset: () => kU,
+       toStoredPreset: () => MU,
+       withCurrentPreset: () => ZU
+     });
+     var qU = yU(8111),
+       RU = yU(8150);
+     const DU = ["low", "high", "ultra"];
+ 
+     function VU(UU) {
+       return DU.includes(UU)
+     }
+     async function kU(UU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L351-L366` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L701-L702) · [Before (L351-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L351-L366)

```diff
-       d: () => Kr
-     });
-     var pr = tr(72),
-       sr = tr(50);
- 
-     function Kr(rr, Lr) {
-       var tr;
-       const [Kr, Cr] = (0, pr.useState)(null !== (tr = sr.h.getItem(rr)) && void 0 !== tr ? tr : Lr);
-       return [Kr, Lr => {
-         sr.h.setItem(rr, Lr), Cr(Lr)
-       }]
-     }
-   },
-   7848: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       C: () => Cr,
+       B: () => kU,
+       E: () => VU,
```

#### 25. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L368-L372` → after: `L704-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L704-L708) · [Before (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L368-L372)

```diff
-       J: () => yr,
-       K: () => Rr,
-       O: () => xr,
-       R: () => Nr,
-       V: () => Sr,
+       I: () => hU,
+       M: () => nU,
+       P: () => lU,
+       T: () => TU,
+       X: () => ZU,
```

#### 26. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L374-L375` → after: `L710-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L710-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L710-L712) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L374-L375)

```diff
-       e: () => er,
-       i: () => ar,
+       d: () => wU,
+       g: () => CU,
+       h: () => PU,
```

#### 27. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L377` → after: `L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L714) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L377)

```diff
-       m: () => wr,
+       l: () => pU,
```

#### 28. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L421` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L767) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L421)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(rr)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 29. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L432` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L778) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L432)

```diff
-       return `shaderPacks/${rr}/${Lr}.json`
+       return `shaderPacks/${UU}/${oU}.json`
```

#### 30. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L436` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L782) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L436)

```diff
-       return null === Lr.renderId ? gr(rr, Lr.baselineVersion, tr, pr) : `${rr}/${function(rr,Lr,tr,pr){return`shaderPacks/${rr}/${Lr}/${tr}-${pr}.webp`}(Lr.packId,Lr.renderId,tr,pr)}`
+       return null === oU.renderId ? rU(UU, oU.baselineVersion, yU, qU) : `${UU}/${function(UU,oU,yU,qU){return`shaderPacks/${UU}/${oU}/${yU}-${qU}.webp`}(oU.packId,oU.renderId,yU,qU)}`
```

#### 31. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L440` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/150.js#L786) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/150.js#L440)

```diff
-       return `${rr}/${function(rr,Lr,tr){return`shaderPacks/baseline/${rr}/${Lr}-${tr}.webp`}(Lr,tr,pr)}`
+       return `${UU}/${function(UU,oU,yU){return`shaderPacks/baseline/${UU}/${oU}-${yU}.webp`}(oU,yU,qU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151];
+ export const ids = [151, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L4-L89) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L4)

```diff
-   43665: (rr, Lr, tr) => {
+   36224: (UU, oU, yU) => {
+     yU.d(oU, {
+       startHarnessShaderPack: () => TU
+     });
+     var qU = yU(8060),
+       RU = yU(4466),
+       DU = yU(8139),
+       VU = yU(8114),
+       kU = yU(4459),
+       MU = yU(4447),
+       ZU = yU(4486),
+       nU = yU(8146);
+     async function TU(UU, oU) {
+       const {
+         stored: yU,
+         info: TU
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L6` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L91-L109) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L6)

```diff
-       ShaderPackCategory: () => Ur
+       forgetOwnShaderPack: () => eU,
+       forgetShaderPackActiveHint: () => NU,
+       isOtherApiVersion: () => AU,
+       isShaderPackActive: () => JU,
+       isShaderPackChangePending: () => QU,
+       loadOwnShaderPack: () => FU,
+       markShaderPackChangePending: () => YU,
+       pageShaderPackValidationVersion: () => HU,
+       reconcileStoredShaderPackHint: () => xU,
+       removeShaderPack: () => OU,
+       replaceShaderPack: () => sU,
+       restoreOwnShaderPack: () => KU,
+       saveShaderPack: () => CU,
+       saveShaderPackIfNone: () => lU,
+       shaderPackNeedsCheck: () => bU,
+       storedPackOutcome: () => GU,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L87` → after: `L111-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L111-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/151.js#L111-L293) · [Before (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/151.js#L8-L87)

```diff
-     var pr = tr(72),
-       sr = tr(1678),
-       Kr = tr(1317),
-       Cr = tr(107),
-       br = tr(7898),
-       kr = tr(359),
-       Sr = tr(7938),
-       Rr = tr(7930),
-       Nr = tr(4178),
-       yr = tr(35730),
-       qr = tr(4180),
-       Br = tr(7840),
-       ar = tr(6259),
-       er = tr(4556),
-       Zr = tr(6299),
-       vr = tr(4161);
- ... (64 more removed lines; see GitHub link above)
+     var qU = yU(4466),
+       RU = yU(4459),
+       DU = yU(38),
+       VU = yU(880),
+       kU = yU(4477),
+       MU = yU(4486);
+     const ZU = "shaderPackChangePending",
+       nU = "shaderPackOwn";
+     let TU = null;
+ 
+     function hU(UU, oU, yU) {
+       return {
+         manifest: UU.manifest,
+         files: (0, qU.A)(UU.files),
+         validation: oU,
+         ...yU && {
+ ... (167 more added lines; see GitHub link above)
```
