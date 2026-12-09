# Changed — Bundle Modifications Report (Part 065 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `65 / 133` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 064](part-064.md) · [Part 066 →](part-066.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301];
+ export const ids = [301, 307];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L8` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L5-L25) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L8)

```diff
-   41043: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => GP,
-       f: () => SP,
-       h: () => fP
+   42504: tt => {
+     tt.exports = function(tt) {
+       return null != tt && null != tt.constructor && "function" === typeof tt.constructor.isBuffer && tt.constructor.isBuffer(tt)
+     }
+   },
+   42483: (tt, pt, ht) => {
+     var Lt = ht(42492),
+       Rt = ht(42500),
+       At = ht(42504);
+     ht.g.__TYPEDARRAY_POOL || (ht.g.__TYPEDARRAY_POOL = {
+       UINT8: Rt([32, 0]),
+       UINT16: Rt([32, 0]),
+       UINT32: Rt([32, 0]),
+       INT8: Rt([32, 0]),
+       INT16: Rt([32, 0]),
+       INT32: Rt([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L10-L25` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L27-L37) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L10-L25)

```diff
-     const AP = 1024,
-       fP = 16,
-       sP = 36e4;
-     class SP {
-       constructor(PP) {
-         this.boneCount = PP, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * PP), this.position = new Float64Array(3 * PP), this.scale = new Float64Array(3 * PP).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let PP = 0; PP < this.boneCount; PP++)
-           if (0 !== this.touched[PP])
-             for (let JP = 3 * PP; JP < 3 * PP + 3; JP++) {
-               const PP = this.rotation[JP],
-                 RP = this.position[JP],
-                 SP = this.scale[JP];
-               PP >= -36e4 && PP <= sP || (this.rotation[JP] = lP(PP, sP)), RP >= -1024 && RP <= AP || (this.position[JP] = lP(RP, AP)), SP >= -fP && SP <= fP || (this.scale[JP] = lP(SP, fP, 1))
-             }
+     var bt = "undefined" !== typeof Uint8ClampedArray,
+       Ut = ht.g.__TYPEDARRAY_POOL;
+     Ut.UINT8C || (Ut.UINT8C = Rt([32, 0])), Ut.BUFFER || (Ut.BUFFER = Rt([32, 0]));
+     var Gt = Ut.DATA,
+       et = Ut.BUFFER;
+ 
+     function kt(tt) {
+       if (tt) {
+         var pt = tt.length || tt.byteLength,
+           ht = Lt.log2(pt);
+         Gt[ht].push(tt)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L27-L32` → after: `L39-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L39-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L39-L128) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L27-L32)

```diff
-       reset() {
-         for (let PP = 0; PP < this.boneCount; PP++)
-           if (0 !== this.touched[PP]) {
-             this.touched[PP] = 0;
-             for (let JP = 3 * PP; JP < 3 * PP + 3; JP++) this.rotation[JP] = 0, this.position[JP] = 0, this.scale[JP] = 1
-           }
+     }
+ 
+     function mt(tt) {
+       tt = Lt.nextPow2(tt);
+       var pt = Lt.log2(tt),
+         ht = Gt[pt];
+       return ht.length > 0 ? ht.pop() : new ArrayBuffer(tt)
+     }
+ 
+     function Tt(tt) {
+       return new Uint8Array(mt(tt), 0, tt)
+     }
+ 
+     function Ot(tt) {
+       return new Uint16Array(mt(2 * tt), 0, tt)
+     }
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L35-L54` → after: `L134-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L134-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L134-L220) · [Before (L35-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L35-L54)

```diff
-     class GP {
-       constructor(PP) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * PP), this.position = new Float64Arra … [truncated]
-       }
-       touch(PP, JP, RP) {
-         0 === this.touched[PP] && (this.touched[PP] = 1, this.touchedBones[this.touchedCount++] = PP), this.boneWeight[PP] += JP, RP && (this.overrides[PP] = 1)
-       }
-       applyTo(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let fP = 0; fP < this.touchedCount; fP++) {
-           const sP = this.touchedBones[fP],
-             SP = this.boneWeight[sP];
-           if (RP || 1 === this.overrides[sP]) {
-             const RP = JP * Math.min(1, SP);
-             for (let JP = 3 * sP; JP < 3 * sP + 3; JP++) PP.rotation[JP] += (this.rotation[JP] / SP - PP.rotation[JP]) * RP, PP.position[JP] += (this.position[JP] / SP - PP.position[JP]) * RP, PP.scale[JP] += (1 + this.scaleDelta[JP] / SP - PP.scale[JP]) * RP
-           } else {
- ... (4 more removed lines; see GitHub link above)
+   },
+   42492: (tt, pt) => {
+     function ht(tt) {
+       var pt = 32;
+       return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
+     }
+     pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
+       return (tt > 0) - (tt < 0)
+     }, pt.abs = function(tt) {
+       var pt = tt >> 31;
+       return (tt ^ pt) - pt
+     }, pt.min = function(tt, pt) {
+       return pt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.max = function(tt, pt) {
+       return tt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.isPow2 = function(tt) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L57-L61` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L223-L243) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L57-L61)

```diff
-       clear() {
-         for (let PP = 0; PP < this.touchedCount; PP++) {
-           const JP = this.touchedBones[PP];
-           this.touched[JP] = 0, this.overrides[JP] = 0, this.boneWeight[JP] = 0;
-           for (let PP = 3 * JP; PP < 3 * JP + 3; PP++) this.rotation[PP] = 0, this.position[PP] = 0, this.scaleDelta[PP] = 0
+       return At
+     }
+ 
+     function et(tt, pt, ht, Lt) {
+       var Ut = tt.length,
+         et = pt.length;
+       if (!(Ut <= 0 || et <= 0)) {
+         var kt = tt[0].length >>> 1;
+         if (!(kt <= 0)) {
+           var mt, Tt = Rt.mallocDouble(2 * kt * Ut),
+             Ot = Rt.mallocInt32(Ut);
+           if ((Ut = Gt(tt, kt, Tt, Ot)) > 0) {
+             if (1 === kt && Lt) At.init(Ut), mt = At.sweepComplete(kt, ht, 0, Ut, Tt, Ot, 0, Ut, Tt, Ot);
+             else {
+               var rt = Rt.mallocDouble(2 * kt * et),
+                 ft = Rt.mallocInt32(et);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L68-L69` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L249) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L68-L69)

```diff
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(PP) ? RP : Math.min(JP, Math.max(-JP, PP))
+       Lt.push([tt, pt])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L72-L80` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L252-L263) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L72-L80)

```diff
-   41034: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => lP,
-       g: () => GP
-     });
-     var AP = RP(41029),
-       fP = RP(457),
-       sP = RP(2356),
-       SP = RP(41043);
+   42525: (tt, pt) => {
+     var ht = "d",
+       Lt = "ax",
+       Rt = "fp",
+       At = "es",
+       bt = "rs",
+       Ut = "re",
+       Gt = "rb",
+       et = "bs",
+       kt = "be",
+       mt = "bb",
+       Tt = [ht, Lt, "vv", bt, Ut, Gt, "ri", et, kt, mt, "bi"];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L83-L85` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L266-L270) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L83-L85)

```diff
-       if ("ZP" in PP) return aP.createAnimationScript(PP);
-       return new IP(PP).createAnimationScript()
-     }
+       var pt = "bruteForce" + (tt ? "Full" : "Partial"),
+         Lt = [],
+         bt = Tt.slice();
+       tt || bt.splice(3, 0, Rt);
+       var Ut = ["function " + pt + "(" + bt.join() + "){"];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L87-L89` → after: `L272-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L272-L287) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L87-L89)

```diff
-     function lP(PP, JP, RP, fP) {
-       const sP = PP.ZP <= 0 ? 1 : JP + RP * Math.max(0, fP) / PP.ZP;
-       return PP.nP === AP.n.LoopOnLastFrame ? sP % 1 : PP.nP === AP.n.NoLoop && sP >= 1 ? null : Math.min(1, sP)
+       function Gt(pt, Rt) {
+         var bt = function(tt, pt, Lt) {
+           var Rt = "bruteForce" + (tt ? "Red" : "Blue") + (pt ? "Flip" : "") + (Lt ? "Full" : ""),
+             bt = ["function ", Rt, "(", Tt.join(), "){", "var ", At, "=2*", ht, ";"],
+             Ut = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             Gt = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (Lt ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return tt ? bt.push(Ut, "Q", ":", Gt) : bt.push(Gt, "Q", ":", Ut), Lt ? bt.push("if(y1<x0||x1<y0)continue;") : pt ? bt.push("if(y0<=x0||x1<y0)continue;") : bt.push("if(y0<x0||x1<y0)continue;"), bt.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: Rt,
+             code: bt.join("")
+           }
+         }(pt, Rt, tt);
+         Lt.push(bt.code), Ut.push("return " + bt.name + "(" + Tt.join() + ");")
+       }
+       Ut.push("if(re-rs>be-bs){"), tt ? (Gt(!0, !1), Ut.push("}else{"), Gt(!1, !1)) : (Ut.push("if(fp){"), Gt(!0, !0), Ut.push("}else{"), Gt(!0, !1), Ut.push("}}else{if(fp){"), Gt(!1, !0), Ut.push("}else{"), Gt(!1, !1), Ut.push("}")), Ut.push("}}return " + pt);
+       var et = Lt.join("") + Ut.join("");
+       return new Function(et)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L91-L101` → after: `L289-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L289-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L289-L363) · [Before (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L91-L101)

```diff
-     class wP {
-       createAnimationScript(PP) {
-         const {
-           ZP: JP,
-           loop: RP,
-           DP: AP
-         } = PP;
-         return {
-           ZP: Math.round(JP),
-           nP: this.createLoopMode(null !== RP && void 0 !== RP && RP),
-           DP: this.createNodeSkeletonAnimationScript(null !== AP && void 0 !== AP ? AP : null)
+     pt.partial = Ot(!1), pt.full = Ot(!0)
+   },
+   42518: (tt, pt, ht) => {
+     tt.exports = function(tt, pt, ht, At, kt, jt, lt, Xt, st) {
+       ! function(tt, pt) {
+         var ht = 8 * Rt.log2(pt + 1) * (tt + 1) | 0,
+           At = Rt.nextPow2(It * ht);
+         Yt.length < At && (Lt.free(Yt), Yt = Lt.mallocInt32(At));
+         var bt = Rt.nextPow2(Qt * ht);
+         Bt.length < bt && (Lt.free(Bt), Bt = Lt.mallocDouble(bt))
+       }(tt, At + lt);
+       var dt, Wt = 0,
+         ut = 2 * tt;
+       Dt(Wt++, 0, 0, At, 0, lt, ht ? 16 : 0, -1 / 0, 1 / 0), ht || Dt(Wt++, 0, 0, lt, 0, At, 1, -1 / 0, 1 / 0);
+       for (; Wt > 0;) {
+         var Pt = (Wt -= 1) * It,
+ ... (59 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L104-L120` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L366-L410) · [Before (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L104-L120)

```diff
-       createLoopMode(PP) {
-         switch (PP) {
-           case !1:
-             return AP.n.NoLoop;
-           case !0:
-             return AP.n.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return AP.n.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${PP}`)
-       }
-       createNodeSkeletonAnimationScript(PP) {
-         if (null === PP) return null;
-         const JP = {};
-         for (const RP in PP) {
-           const AP = PP[RP];
- ... (1 more removed lines; see GitHub link above)
+     };
+     var Lt = ht(42483),
+       Rt = ht(42492),
+       At = ht(42525),
+       bt = At.partial,
+       Ut = At.full,
+       Gt = ht(42507),
+       et = ht(42534),
+       kt = ht(42540),
+       mt = 128,
+       Tt = 1 << 22,
+       Ot = 1 << 22,
+       rt = kt("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       ft = kt("lo===p0", ["p0"]),
+       Kt = kt("lo<p0", ["p0"]),
+       it = kt("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L124-L131` → after: `L413-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L413-L433) · [Before (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L124-L131)

```diff
-       createNodeAnimationScript(PP) {
-         const {
-           timeline: JP
-         } = PP, RP = JP.filter((PP => Number.isFinite(PP.timeFraction)));
-         return RP.sort(((PP, JP) => PP.timeFraction - JP.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(RP, "rotation", vP),
-           position: this.createTimelineFromKeyframes(RP, "position", zP),
-           scale: this.createTimelineFromKeyframes(RP, "scale", zP, xP)
+     }
+ 
+     function Ct(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+       var kt = 2 * tt,
+         mt = Ut * kt,
+         Tt = Gt[mt + pt];
+       tt: for (var Ot = Lt, rt = Lt * kt; Ot < Rt; ++Ot, rt += kt) {
+         var ft = bt[Ot];
+         if (ft !== et) {
+           var Kt = At[rt + pt],
+             it = At[rt + pt + tt];
+           if (!(Tt < Kt || it < Tt)) {
+             for (var qt = pt + 1; qt < tt; ++qt) {
+               Kt = At[rt + qt], it = At[rt + qt + tt];
+               var ot = Gt[mt + qt],
+                 It = Gt[mt + qt + tt];
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L134-L142` → after: `L436-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L436-L450) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L134-L142)

```diff
-       createTimelineFromKeyframes(PP, JP, RP) {
-         let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP => PP;
-         const fP = [];
-         for (const wP of PP) {
-           const PP = wP[JP];
-           if (PP) {
-             const JP = this.createAnimationFrameWithoutPrecomputes(wP.timeFraction, PP, AP);
-             gP(JP) && fP.push(JP)
-           }
+     }
+   },
+   42534: (tt, pt, ht) => {
+     tt.exports = function(tt, pt, ht, bt, Ut, Gt) {
+       if (bt <= ht + 1) return ht;
+       var et = ht,
+         kt = bt,
+         mt = bt + ht >>> 1,
+         Tt = 2 * tt,
+         Ot = mt,
+         rt = Ut[Tt * mt + pt];
+       for (; et < kt;) {
+         if (kt - et < Rt) {
+           At(tt, pt, et, kt, Ut, Gt), rt = Ut[Tt * mt + pt];
+           break
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L144-L154` → after: `L452-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L452-L462) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L144-L154)

```diff
-         const sP = [];
-         for (let wP = 0; wP < fP.length; wP++) {
-           var SP, GP, lP;
-           const PP = fP[wP],
-             JP = null !== (SP = fP[wP - 1]) && void 0 !== SP ? SP : PP,
-             AP = null !== (GP = fP[wP + 1]) && void 0 !== GP ? GP : PP,
-             IP = null !== (lP = fP[wP + 2]) && void 0 !== lP ? lP : AP;
-           sP.push({
-             ...PP,
-             ...RP(JP.post, JP.timeFraction, PP.post, PP.timeFraction, AP.pre, AP.timeFraction, IP.pre, IP.timeFraction)
-           })
+         var ft = kt - et,
+           Kt = Math.random() * ft + et | 0,
+           it = Ut[Tt * Kt + pt],
+           qt = Math.random() * ft + et | 0,
+           ot = Ut[Tt * qt + pt],
+           It = Math.random() * ft + et | 0,
+           Qt = Ut[Tt * It + pt];
+         it <= ot ? Qt >= ot ? (Ot = qt, rt = ot) : it >= Qt ? (Ot = Kt, rt = it) : (Ot = It, rt = Qt) : ot >= Qt ? (Ot = qt, rt = ot) : Qt >= it ? (Ot = Kt, rt = it) : (Ot = It, rt = Qt);
+         for (var Yt = Tt * (kt - 1), Bt = Tt * Ot, Dt = 0; Dt < Tt; ++Dt, ++Yt, ++Bt) {
+           var Mt = Ut[Yt];
+           Ut[Yt] = Ut[Bt], Ut[Bt] = Mt
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L156-L170` → after: `L464-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L464-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L464-L476) · [Before (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L156-L170)

```diff
-         return sP
-       }
-       createAnimationFrameWithoutPrecomputes(PP, JP, RP) {
-         let AP, fP, sP = null;
-         var SP;
-         if ("object" === typeof JP && "point" in JP) sP = null !== (SP = JP.aP) && void 0 !== SP ? SP : null, AP = JP.point, fP = JP.point;
-         else if ("object" === typeof JP && "pre" in JP) {
-           var GP;
-           sP = null !== (GP = JP.aP) && void 0 !== GP ? GP : null, AP = JP.pre, fP = JP.post
-         } else AP = JP, fP = JP;
-         return {
-           timeFraction: PP,
-           aP: this.createLerpMode(sP),
-           pre: RP(AP),
-           post: RP(fP)
+         var Ct = Gt[kt - 1];
+         Gt[kt - 1] = Gt[Ot], Gt[Ot] = Ct;
+         for (Yt = Tt * (kt - 1), Bt = Tt * (Ot = Lt(tt, pt, et, kt - 1, Ut, Gt, rt)), Dt = 0; Dt < Tt; ++Dt, ++Yt, ++Bt) {
+           Mt = Ut[Yt];
+           Ut[Yt] = Ut[Bt], Ut[Bt] = Mt
+         }
+         Ct = Gt[kt - 1];
+         if (Gt[kt - 1] = Gt[Ot], Gt[Ot] = Ct, mt < Ot) {
+           for (kt = Ot - 1; et < kt && Ut[Tt * (kt - 1) + pt] === rt;) kt -= 1;
+           kt += 1
+         } else {
+           if (!(Ot < mt)) break;
+           for (et = Ot + 1; et < kt && Ut[Tt * et + pt] === rt;) et += 1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L173-L175` → after: `L479-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L479-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L479-L493) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L173-L175)

```diff
-       createLerpMode(PP) {
-         return null === PP ? AP.k.Linear : wP.LERP_MODE_SCHEMA_MAPPING[PP]
-       }
+       return Lt(tt, pt, ht, mt, Ut, Gt, Ut[Tt * mt + pt])
+     };
+     var Lt = ht(42540)("lo<p0", ["p0"]),
+       Rt = 8;
+ 
+     function At(tt, pt, ht, Lt, Rt, At) {
+       for (var bt = 2 * tt, Ut = bt * (ht + 1) + pt, Gt = ht + 1; Gt < Lt; ++Gt, Ut += bt)
+         for (var et = Rt[Ut], kt = Gt, mt = bt * (Gt - 1); kt > ht && Rt[mt + pt] > et; --kt, mt -= bt) {
+           for (var Tt = mt, Ot = mt + bt, rt = 0; rt < bt; ++rt, ++Tt, ++Ot) {
+             var ft = Rt[Tt];
+             Rt[Tt] = Rt[Ot], Rt[Ot] = ft
+           }
+           var Kt = At[kt];
+           At[kt] = At[kt - 1], At[kt - 1] = Kt
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L177-L179` → after: `L495-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L495-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L495-L502) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L177-L179)

```diff
-     wP.LERP_MODE_SCHEMA_MAPPING = {
-       linear: AP.k.Linear,
-       "catmull-rom-spline": AP.k.CatmullRomSpline
+   },
+   42540: tt => {
+     tt.exports = function(tt, ht) {
+       var Lt = "abcdef".split("").concat(ht),
+         Rt = [];
+       tt.indexOf("lo") >= 0 && Rt.push("lo=e[k+n]");
+       tt.indexOf("hi") >= 0 && Rt.push("hi=e[k+o]");
+       return Lt.push(pt.replace("_", Rt.join()).replace("$", tt)), Function.apply(void 0, Lt)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L181-L194` → after: `L504-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L504-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L504-L519) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L181-L194)

```diff
-     class IP {
-       constructor(PP) {
-         this.animationSchema = PP
-       }
-       createAnimationScript() {
-         const {
-           animation_length: PP,
-           loop: JP,
-           bones: RP
-         } = this.animationSchema;
-         return {
-           ZP: Math.round(1e3 * PP),
-           nP: this.createLoopMode(null !== JP && void 0 !== JP && JP),
-           DP: this.createNodeSkeletonAnimationScript(null !== RP && void 0 !== RP ? RP : null)
+     var pt = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   42511: tt => {
+     tt.exports = function(tt, Lt) {
+       Lt <= 4 * pt ? ht(0, Lt - 1, tt) : et(0, Lt - 1, tt)
+     };
+     var pt = 32;
+ 
+     function ht(tt, pt, ht) {
+       for (var Lt = 2 * (tt + 1), Rt = tt + 1; Rt <= pt; ++Rt) {
+         for (var At = ht[Lt++], bt = ht[Lt++], Ut = Rt, Gt = Lt - 2; Ut-- > tt;) {
+           var et = ht[Gt - 2],
+             kt = ht[Gt - 1];
+           if (et < At) break;
+           if (et === At && kt < bt) break;
+           ht[Gt] = et, ht[Gt + 1] = kt, Gt -= 2
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L197-L204` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L523-L590) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L197-L204)

```diff
-       createLoopMode(PP) {
-         switch (PP) {
-           case !1:
-             return AP.n.NoLoop;
-           case !0:
-             return AP.n.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return AP.n.HoldOnLastFrame
+     }
+ 
+     function Lt(tt, pt, ht) {
+       pt *= 2;
+       var Lt = ht[tt *= 2],
+         Rt = ht[tt + 1];
+       ht[tt] = ht[pt], ht[tt + 1] = ht[pt + 1], ht[pt] = Lt, ht[pt + 1] = Rt
+     }
+ 
+     function Rt(tt, pt, ht) {
+       pt *= 2, ht[tt *= 2] = ht[pt], ht[tt + 1] = ht[pt + 1]
+     }
+ 
+     function At(tt, pt, ht, Lt) {
+       pt *= 2, ht *= 2;
+       var Rt = Lt[tt *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L206-L213` → after: `L592-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L592-L612) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L206-L213)

```diff
-         throw new Error(`Invalid Blockbench loop mode schema: ${PP}`)
-       }
-       createNodeSkeletonAnimationScript(PP) {
-         if (null === PP) return null;
-         const JP = {};
-         for (const RP in PP) {
-           const AP = PP[RP];
-           JP[RP] = this.createNodeAnimationScript(AP)
+       bt(tt, Bt - 1, Ct, jt, mt), bt(kt, Dt + 1, lt, Xt, mt), Bt - 2 - tt <= pt ? ht(tt, Bt - 2, mt) : et(tt, Bt - 2, mt), kt - (Dt + 2) <= pt ? ht(Dt + 2, kt, mt) : et(Dt + 2, kt, mt), Dt - Bt <= pt ? ht(Bt, Dt, mt) : et(Bt, Dt, mt)
+     }
+   },
+   42507: (tt, pt, ht) => {
+     tt.exports = {
+       init: function(tt) {
+         var pt = Rt.nextPow2(tt);
+         Gt.length < pt && (Lt.free(Gt), Gt = Lt.mallocInt32(pt));
+         et.length < pt && (Lt.free(et), et = Lt.mallocInt32(pt));
+         kt.length < pt && (Lt.free(kt), kt = Lt.mallocInt32(pt));
+         mt.length < pt && (Lt.free(mt), mt = Lt.mallocInt32(pt));
+         Tt.length < pt && (Lt.free(Tt), Tt = Lt.mallocInt32(pt));
+         Ot.length < pt && (Lt.free(Ot), Ot = Lt.mallocInt32(pt));
+         var ht = 8 * pt;
+         rt.length < ht && (Lt.free(rt), rt = Lt.mallocDouble(ht))
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L215-L226` → after: `L614-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L614-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L614-L693) · [Before (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L215-L226)

```diff
-         return JP
-       }
-       createNodeAnimationScript(PP) {
-         const {
-           rotation: JP,
-           position: RP,
-           scale: AP
-         } = PP;
-         return {
-           rotation: this.createAnimationTimeline(null !== JP && void 0 !== JP ? JP : null, HP, vP, !0),
-           position: this.createAnimationTimeline(null !== RP && void 0 !== RP ? RP : null, nP, zP, !1),
-           scale: this.createAnimationTimeline(null !== AP && void 0 !== AP ? AP : null, pP, zP, !1)
+         for (Bt = Tt; Bt < Ot; ++Bt) {
+           Dt = qt[Bt] + bt;
+           var Ct = It * Bt;
+           rt[ot++] = it[Ct + Qt], rt[ot++] = -Dt, rt[ot++] = it[Ct + Yt], rt[ot++] = Dt
+         }
+         var jt = ot >>> 1;
+         At(rt, jt);
+         var lt = 0,
+           Xt = 0;
+         for (Bt = 0; Bt < jt; ++Bt) {
+           var st = 0 | rt[2 * Bt + 1];
+           if (st >= bt) ft(kt, mt, Xt--, st = st - bt | 0);
+           else if (st >= 0) ft(Gt, et, lt--, st);
+           else if (st <= -bt) {
+             st = -st - bt | 0;
+             for (var dt = 0; dt < lt; ++dt) {
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L229-L250` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L853-L864) · [Before (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L229-L250)

```diff
-       createAnimationTimeline(PP, JP, RP, AP) {
-         if (null === PP) return [];
-         (Array.isArray(PP) || "number" === typeof PP) && (PP = {
-           "0.0": PP
-         });
-         const fP = Object.entries(PP).map((PP => {
-           let [RP, AP] = PP;
-           const fP = Number(RP) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(fP, AP, JP)
-         })).filter(gP);
-         fP.sort(((PP, JP) => PP.timeFraction - JP.timeFraction)), AP && function(PP) {
-           for (let JP = 1; JP < PP.length; JP++) {
-             const RP = PP[JP - 1].post,
-               AP = PP[JP],
-               fP = DP(AP.pre),
-               sP = DP(AP.post),
- ... (6 more removed lines; see GitHub link above)
+ 
+       function mt() {
+         Ut.multiComps.length && function(tt) {
+           for (var pt = 0; pt < tt.length; pt++) {
+             var {
+               entID: ht,
+               data: Lt
+             } = tt[pt], Rt = Lt.hash[ht];
+             if (Rt) {
+               for (var At = 0; At < Rt.length; At++) Rt[At] || (Rt.splice(At, 1), At--);
+               0 === Rt.length && (Lt.remove(ht), Ut.removals.push(Lt))
+             }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L252-L263` → after: `L866-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L866-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L866-L962) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L252-L263)

```diff
-         }(fP);
-         const sP = [];
-         for (let wP = 0; wP < fP.length; wP++) {
-           var SP, GP, lP;
-           const PP = fP[wP],
-             JP = null !== (SP = fP[wP - 1]) && void 0 !== SP ? SP : PP,
-             AP = null !== (GP = fP[wP + 1]) && void 0 !== GP ? GP : PP,
-             IP = null !== (lP = fP[wP + 2]) && void 0 !== lP ? lP : AP;
-           sP.push({
-             ...PP,
-             ...RP(JP.post, JP.timeFraction, PP.post, PP.timeFraction, AP.pre, AP.timeFraction, IP.pre, IP.timeFraction)
-           })
+           tt.length = 0
+         }(Ut.multiComps), Ut.removals.length && function(tt) {
+           for (var pt = 0; pt < tt.length; pt++) {
+             tt[pt].flush()
+           }
+           tt.length = 0
+         }(Ut.removals)
+       }
+       this.gf = Rt, this._systems = At, this._renderSystems = bt, this.ztt = function(pt) {
+         var Lt = ht++;
+         return Array.isArray(pt) && pt.forEach((pt => tt.Y5(Lt, pt))), Lt
+       }, this.deleteEntity = function(pt) {
+         return Object.keys(Rt).forEach((tt => {
+           Rt[tt].hash[pt] && Gt(pt, tt)
+         })), tt
+       }, this.fAt = function(tt) {
+ ... (81 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L266-L274` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L965-L971) · [Before (L266-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L266-L274)

```diff
-       }
-       createAnimationFrameWithoutPrecomputes(PP, JP, RP) {
-         let AP, fP, sP = null;
-         if ("object" === typeof JP && "post" in JP) {
-           var SP;
-           sP = null !== (SP = JP.lerp_mode) && void 0 !== SP ? SP : null, fP = RP(JP.post), AP = void 0 !== JP.pre ? RP(JP.pre) : fP
-         } else {
-           const PP = RP(JP);
-           fP = PP, AP = PP
+       }, this.render = function(ht) {
+         mt();
+         for (var Lt = 0; Lt < bt.length; Lt++) {
+           var At = bt[Lt],
+             Ut = pt[At],
+             Gt = Rt[At];
+           Ut.YC(ht, Gt.list), mt()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L276-L280` → after: `L973-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L973-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L973-L1024) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L276-L280)

```diff
-         return {
-           timeFraction: PP,
-           aP: this.createLerpMode(sP),
-           pre: AP,
-           post: fP
+         return tt
+       }, this.removeMultiComponent = function(ht, Lt, At) {
+         var bt = pt[Lt],
+           Gt = Rt[Lt];
+         if (!Gt) throw new Error(`Unknown component: ${Lt}.`);
+         if (!bt.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(tt, pt, ht, Lt) {
+           var Rt = ht.hash[tt];
+           if (Rt) {
+             var At = Rt[Lt];
+             At && (Rt[Lt] = null, pt.tV && pt.tV(tt, At), Ut.multiComps.push({
+               entID: tt,
+               data: ht
+             }), et())
+           }
+         }(ht, bt, Gt, At), tt
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L283-L284` → after: `L1028-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1028-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1028-L1104) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L283-L284)

```diff
-       createLerpMode(PP) {
-         return null === PP ? AP.k.Linear : IP.LERP_MODE_SCHEMA_MAPPING[PP]
+     }
+   },
+   42260: (tt, pt, ht) => {
+     tt = ht.nmd(tt);
+     var Lt = "__lodash_hash_undefined__",
+       Rt = 9007199254740991,
+       At = "[object Arguments]",
+       bt = "[object Boolean]",
+       Ut = "[object Date]",
+       Gt = "[object Function]",
+       et = "[object GeneratorFunction]",
+       kt = "[object Map]",
+       mt = "[object Number]",
+       Tt = "[object Object]",
+       Ot = "[object Promise]",
+       rt = "[object RegExp]",
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L289` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1109-L1113) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L289)

```diff
-       return Number.isFinite(PP.timeFraction) && jP(PP.pre) && jP(PP.post)
+       var pt = -1,
+         ht = Array(tt.size);
+       return tt.forEach((function(tt) {
+         ht[++pt] = tt
+       })), ht
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L293` → after: `L1152-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1152-L1157) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L293)

```diff
-       return Number.isFinite(PP[0]) && Number.isFinite(PP[1]) && Number.isFinite(PP[2])
+       var pt = -1,
+         ht = tt ? tt.length : 0;
+       for (this.clear(); ++pt < ht;) {
+         var Lt = tt[pt];
+         this.set(Lt[0], Lt[1])
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L296-L304` → after: `L1160-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1160-L1165) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L296-L304)

```diff
-     function vP(PP, JP, RP, AP, fP, sP, SP, GP) {
-       const lP = sP - JP,
-         wP = sP - AP,
-         IP = GP - AP,
-         gP = [null, null, null];
-       for (let jP = 0; jP < gP.length; jP++) gP[jP] = yP(PP[jP], RP[jP], fP[jP], SP[jP], lP, IP);
-       return {
-         YP: wP,
-         iP: gP
+     function Xp(tt) {
+       var pt = -1,
+         ht = tt ? tt.length : 0;
+       for (this.clear(); ++pt < ht;) {
+         var Lt = tt[pt];
+         this.set(Lt[0], Lt[1])
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L308-L312` → after: `L1169-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1169-L1174) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L308-L312)

```diff
-     function yP(PP, JP, RP, AP, sP, SP) {
-       return {
-         mP: fP.b.computeShortestRotation(PP, RP) / sP,
-         OP: fP.b.computeShortestRotation(JP, AP) / SP,
-         delta: fP.b.computeShortestRotation(JP, RP)
+     function sp(tt) {
+       var pt = -1,
+         ht = tt ? tt.length : 0;
+       for (this.clear(); ++pt < ht;) {
+         var Lt = tt[pt];
+         this.set(Lt[0], Lt[1])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L316-L328` → after: `L1178-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1178-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1178-L1297) · [Before (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L316-L328)

```diff
-     function zP(PP, JP, RP, AP, fP, sP, SP, GP) {
-       const lP = sP - JP,
-         wP = sP - AP,
-         IP = GP - AP,
-         gP = [null, null, null];
-       for (let jP = 0; jP < gP.length; jP++) gP[jP] = {
-         mP: (fP[jP] - PP[jP]) / lP,
-         OP: (SP[jP] - RP[jP]) / IP,
-         delta: fP[jP] - RP[jP]
-       };
-       return {
-         YP: wP,
-         iP: gP
+     function dp(tt) {
+       this.__data__ = new Xp(tt)
+     }
+ 
+     function Wp(tt, pt) {
+       var ht = ap(tt) || function(tt) {
+           return function(tt) {
+             return function(tt) {
+               return !!tt && "object" == typeof tt
+             }(tt) && Ep(tt)
+           }(tt) && hp.call(tt, "callee") && (!kp.call(tt, "callee") || Lp.call(tt) == At)
+         }(tt) ? function(tt, pt) {
+           for (var ht = -1, Lt = Array(tt); ++ht < tt;) Lt[ht] = pt(ht);
+           return Lt
+         }(tt.length, String) : [],
+         Lt = ht.length,
+ ... (104 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L333` → after: `L1319-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1319-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1319-L1423) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L333)

```diff
-       return xP("number" === typeof PP ? [PP, PP, PP] : PP)
+       return !(!th(tt) || (pt = tt, tp && tp in pt)) && (Jp(tt) || xt(tt) ? Rp : dt).test(cp(tt));
+       var pt
+     }
+ 
+     function vp(tt) {
+       var pt = new tt.constructor(tt.byteLength);
+       return new Up(pt).set(new Up(tt)), pt
+     }
+ 
+     function Zp(tt, pt, ht, Lt) {
+       ht || (ht = {});
+       for (var Rt = -1, At = pt.length; ++Rt < At;) {
+         var bt = pt[Rt],
+           Ut = Lt ? Lt(ht[bt], tt[bt], bt, ht, tt) : void 0;
+         Pp(ht, bt, void 0 === Ut ? tt[bt] : Ut)
+       }
+ ... (89 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L337` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1427-L1428) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L337)

```diff
-       return [LP(PP[0]), LP(PP[1]), LP(PP[2])]
+       var pt = tt && tt.constructor;
+       return tt === ("function" == typeof pt && pt.prototype || St)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L341` → after: `L1432-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1432-L1440) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L341)

```diff
-       return Number.isFinite(PP) ? Math.min(SP.h, Math.max(-SP.h, PP)) : PP
+       if (null != tt) {
+         try {
+           return pp.call(tt)
+         } catch (pt) {}
+         try {
+           return tt + ""
+         } catch (pt) {}
+       }
+       return ""
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L345-L346` → after: `L1466-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1466-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1466-L1468) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L345-L346)

```diff
-       const [JP, RP, AP] = PP, SP = -(0, sP.l)(JP), GP = -(0, sP.l)(RP), lP = (0, sP.l)(AP), wP = fP.b.quaternionFromEulerZYX(SP, GP, lP);
-       return fP.b.eulerYXZFromQuaternion(wP)
+       return null != tt && function(tt) {
+         return "number" == typeof tt && tt > -1 && tt % 1 == 0 && tt <= Rt
+       }(tt.length) && !Jp(tt)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L348-L350` → after: `L1470-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1470-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1470-L1471) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L348-L350)

```diff
-     IP.LERP_MODE_SCHEMA_MAPPING = {
-       linear: AP.k.Linear,
-       catmullrom: AP.k.CatmullRomSpline
+     var Sp = Op || function() {
+       return !1
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L355` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1475-L1476) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L355)

```diff
-       return [-PP[0] * ZP, PP[1] * ZP, PP[2] * ZP]
+       var pt = th(tt) ? Lp.call(tt) : "";
+       return pt == Gt || pt == et
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L359-L360` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1480-L1481) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L359-L360)

```diff
-       const [JP, RP, AP] = PP;
-       return [JP >= 0 ? Math.PI - JP : -Math.PI - JP, TP(RP + Math.PI), TP(AP + Math.PI)]
+       var pt = typeof tt;
+       return !!tt && ("object" == pt || "function" == pt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L364` → after: `L1485-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1485-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1485-L1493) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L364)

```diff
-       return fP.b.mod(PP + Math.PI, 2 * Math.PI) - Math.PI
+       return Ep(tt) ? Wp(tt) : function(tt) {
+         if (!Vp(tt)) return rp(tt);
+         var pt = [];
+         for (var ht in Object(tt)) hp.call(tt, ht) && "constructor" != ht && pt.push(ht);
+         return pt
+       }(tt)
+     }
+     tt.exports = function(tt) {
+       return Fp(tt, !0, !0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L367-L368` → after: `L1523-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1523-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1523-L1550) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L367-L368)

```diff
-     function hP(PP, JP) {
-       return Math.abs(fP.b.computeShortestRotation(PP[0], JP[0])) + Math.abs(fP.b.computeShortestRotation(PP[1], JP[1])) + Math.abs(fP.b.computeShortestRotation(PP[2], JP[2]))
+     function Rt(tt) {
+       for (var pt, ht, Rt = 0, At = tt.length, bt = 0; bt < tt.length;) {
+         for (pt = tt[bt], ht = 0; bt < At && tt[bt] === pt;) ++bt, ++ht;
+         Rt += Lt.log2(ht) / 7 | 0, Rt += Lt.log2(pt >>> 0) / 7 | 0, Rt += 2
+       }
+       return Rt
+     }
+     pt.size = Rt, pt.encode = function(tt, pt) {
+       pt || (pt = new Uint8Array(Rt(tt)));
+       for (var ht, Lt, At = 0, bt = pt.length, Ut = 0; Ut < tt.length;) {
+         for (ht = tt[Ut], Lt = 0; Ut < tt.length && tt[Ut] === ht;) ++Ut, ++Lt;
+         for (; At < bt && Lt >= 128;) pt[At++] = 128 + (127 & Lt), Lt >>>= 7;
+         if (At >= bt) throw new Error("RLE buffer overflow");
+         for (pt[At++] = Lt, ht >>>= 0; At < bt && ht >= 128;) pt[At++] = 128 + (127 & ht), ht >>>= 7;
+         if (At >= bt) throw new Error("RLE buffer overflow");
+         pt[At++] = ht
+ ... (12 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L372` → after: `L1553-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1553-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1553-L1607) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L372)

```diff
-   41029: (PP, JP, RP) => {
+   41933: (tt, pt) => {
+     function ht(tt) {
+       var pt = 32;
+       return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
+     }
+     pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
+       return (tt > 0) - (tt < 0)
+     }, pt.abs = function(tt) {
+       var pt = tt >> 31;
+       return (tt ^ pt) - pt
+     }, pt.min = function(tt, pt) {
+       return pt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.max = function(tt, pt) {
+       return tt ^ (tt ^ pt) & -(tt < pt)
+     }, pt.isPow2 = function(tt) {
+       return !(tt & tt - 1) && !!tt
+ ... (39 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L374-L377` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1609-L1610) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L374-L377)

```diff
-       e: () => SP,
-       i: () => sP,
-       k: () => AP,
-       n: () => fP
+       Color3: () => Lt.c,
+       d: () => Lt.e
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L379-L390` → after: `L1612-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L1612-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/301.js#L1612-L1786) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/301.js#L379-L390)

```diff
-     let AP = function(PP) {
-         return PP[PP.Linear = 0] = "Linear", PP[PP.CatmullRomSpline = 1] = "CatmullRomSpline", PP
-       }({}),
-       fP = function(PP) {
-         return PP[PP.NoLoop = 0] = "NoLoop", PP[PP.LoopOnLastFrame = 1] = "LoopOnLastFrame", PP[PP.HoldOnLastFrame = 2] = "HoldOnLastFrame", PP
-       }({}),
-       sP = function(PP) {
-         return PP[PP.Movement = 0] = "Movement", PP[PP.Action = 1] = "Action", PP[PP.Emote = 2] = "Emote", PP[PP.Custom = 3] = "Custom", PP
-       }({}),
-       SP = function(PP) {
-         return PP[PP.Start = 0] = "Start", PP[PP.Stop = 1] = "Stop", PP
-       }({})
+     var Lt = ht(41329);
+     (0, Lt.g)()
+   },
+   41955: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Rt
+     });
+     var Lt = ht(41957);
+     class Rt {
+       static GetPlanes(tt) {
+         const pt = [];
+         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
+         return Rt.GetPlanesToRef(tt, pt), pt
+       }
+       static GetNearPlaneToRef(tt, pt) {
+         const ht = tt.m;
+ ... (159 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/302.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/302.js#L2)

```diff
- export const ids = [302];
+ export const ids = [302, 307, 311];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L197) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   41084: (PP, JP, RP) => {
+   45069: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => bt,
+       g: () => Ut
+     });
+     var Lt = ht(42964),
+       Rt = ht(44854),
+       At = ht(45044),
+       bt = {};
+     class Ut {
+       constructor(tt) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = tt, this.checkInputs = () => {}
+       }
+       add(tt) {
+         const pt = tt.getSimpleName();
+         this.attached[pt] ? Lt.c.Warn("camera input of type " + pt + " already exists on camera") : (this.attached[pt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
+ ... (178 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L9-L10` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/302.js#L837-L838) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L10)

```diff
-     var AP = RP(41088);
-     (0, AP.h)()
+     var Lt = ht(44923);
+     (0, Lt.c)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L2)

```diff
- export const ids = [303];
+ export const ids = [303, 307];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L4-L171) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   68249: (PP, JP, RP) => {
+   58e3: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => bt
+     });
+     var Lt = ht(57939),
+       Rt = ht(44821);
+     let At = !1;
+ 
+     function bt() {
+       At || (At = !0, Rt.c.prototype._sphericalPolynomialTargetSize = 0, Rt.c.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(Rt.c.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Lt.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+ ... (152 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6-L7` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L173-L179) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L6-L7)

```diff
-       DEVTOOLS_SHADERS: () => sP,
-       registerDevtoolsShader: () => SP
+       Matrix: () => Lt.c,
+       Quaternion: () => Lt.g,
+       RegisterMathVector: () => Lt.k,
+       TmpVectors: () => Lt.n,
+       Vector2: () => Lt.p,
+       ar: () => Lt.s,
+       Vector4: () => Lt.w
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9-L15` → after: `L181-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L181-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L181-L284) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L9-L15)

```diff
-     var AP = RP(44399),
-       fP = RP(41104);
-     const sP = {
-       devtoolsNormal: function(PP) {
-         return {
-           vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.g)(PP,"normal","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"world","mat4")}\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,fP.Qb)(PP,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t\n\t\t\t\t${(0,fP.C)(PP,"vec3","normalColor",`abs(${(0,fP.X)(PP,"vNormal")})`)}\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var Lt = ht(41225);
+     (0, Lt.k)()
+   },
+   42300: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
+     });
+     class Lt {
+       constructor(tt, pt, ht, Lt) {
+         this.x = tt, this.y = pt, this.width = ht, this.height = Lt
+       }
+       toGlobal(tt, pt) {
+         return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
+       }
+       toGlobalToRef(tt, pt, ht) {
+         return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L17-L21` → after: `L286-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L286-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L286-L303) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(PP) {
-         return {
-           vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\t\t\t\t${(0,fP.n)(PP)} = ${(0,fP.Nb)(PP,"worldViewProjection")} * ${(0,fP.q)(PP,"vec4",(0,fP.Yb)(PP,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t${(0,fP.O)(PP)} = ${(0,fP.q)(PP,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         if (tt instanceof Float32Array) return bt;
+         const et = new(0, tt.constructor)(At);
+         for (let kt = 0; kt < At; kt++) et[kt] = bt[kt] + .5 | 0;
+         return et
+       }
+       static ConvertCubeMapToSphericalPolynomial(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const ht = pt > 0 ? this._NearestPow2Floor(pt) : 0;
+         if (ht > 0 && tt.size > ht) {
+           const pt = 5 === tt.format ? 4 : 3,
+             Lt = ["right", "left", "up", "down", "front", "back"],
+             Rt = {};
+           for (const At of Lt) Rt[At] = this._DownsampleFace(tt[At], tt.size, ht, pt);
+           tt = {
+             ...tt,
+             ...Rt,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L27` → after: `L305-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L305-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L305-L338) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(PP) {
-         return {
-           vertex: `\n\t\t\t${(0,fP.g)(PP,"position","vec3")}\n\t\t\t${(0,fP.Mb)(PP,"worldViewProjection","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"world","mat4")}\n\t\t\t${(0,fP.Mb)(PP,"cameraPosition","vec3")}\n\t\t\t${(0,fP.Qb)(PP,"vDepth","float","mediump")}\n\n\t\t\t${(0,fP.Ub)(PP,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,fP.Qb)(PP,"vDepth","float","mediump")}\n\t\t\t${(0,fP.Mb)(PP,"maxDepth","float")}\n\t\t\t${(0,fP.Mb)(PP,"minDepth","float")}\n\n\t\t\t${(0,fP.T)(PP,`\n\t\t\t\t\n\t\t\t\t${(0,fP.C)(PP,"float","normalizedDepth",`clamp((${(0,fP.X)(PP,"vDepth")} - ${ … [truncated]
+         const Lt = new At.b;
+         let Gt = 0;
+         const et = 2 / tt.size,
+           kt = et,
+           mt = .5 * et,
+           Tt = mt - 1;
+         for (let At = 0; At < 6; At++) {
+           const pt = this._FileFaces[At],
+             ht = tt[pt.name];
+           let Ot = Tt;
+           const rt = 5 === tt.format ? 4 : 3;
+           for (let At = 0; At < tt.size; At++) {
+             let ft = Tt;
+             for (let kt = 0; kt < tt.size; kt++) {
+               const Tt = pt.worldAxisForFileX.scale(ft).add(pt.worldAxisForFileY.scale(Ot)).add(pt.worldAxisForNormal);
+               Tt.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L40` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L346) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L40)

```diff
-   41104: (PP, JP, RP) => {
+   57815: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L42-L78` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L348-L349) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L42-L78)

```diff
-       $: () => kP,
-       A: () => gP,
-       Bb: () => BP,
-       C: () => IP,
-       F: () => hP,
-       Fb: () => qP,
-       Gb: () => nP,
-       I: () => rP,
-       Ib: () => wP,
-       L: () => sP,
-       Mb: () => xP,
-       Nb: () => mP,
-       O: () => NP,
-       Qb: () => pP,
-       S: () => oP,
-       T: () => ZP,
- ... (21 more removed lines; see GitHub link above)
+       b: () => Lt.l,
+       c: () => Lt.t
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L80-L86` → after: `L351-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L351-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L351-L13600) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L80-L86)

```diff
-     const AP = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function fP(PP) {
-       return PP === AP.WGSL
+     var Lt = ht(44872);
+     (0, Lt.z)()
+   },
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
+     }
+     ht.d(pt, {
+       e: () => Lt
+     })
+   },
+   57980: (tt, pt, ht) => {
+     ht.d(pt, {
+ ... (13234 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L89-L90` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13604-L13605) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L89-L90)

```diff
-     function sP(PP, JP, RP) {
-       return fP(PP) ? RP : JP
+     function xA() {
+       wA || (wA = !0, gL.RegisterExtension(yA, (() => new NA)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L92-L107` → after: `L13607-L13640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13607-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13607-L13640) · [Before (L92-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L92-L107)

```diff
-     const SP = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
- 
-     function GP(PP, JP) {
-       if (!fP(PP)) return JP;
-       const RP = SP.get(JP);
-       if (!RP) throw new Error(`No WGSL name for shader type "${JP}"`);
-       return RP
+     xA();
+     const HA = "KHR_texture_transform";
+     class VA {
+       constructor() {
+         this.name = HA, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(tt, pt, ht) {
+         if (ht.bJ() || Mp.j.Warn(`${tt}: "scene" is not defined for Babylon texture ${ht.name}!`), (0 !== ht.uAng || 0 !== ht.vAng) && (Mp.j.Warn(`${tt}: Texture ${ht.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== ht.uRotationCenter || 0 !== ht.vRotatio … [truncated]
+         const Lt = {};
+         let Rt = !1;
+         if (0 === ht.uOffset && 0 === ht.vOffset || (Lt.offset = [ht.uOffset, ht.vOffset], Rt = !0), 1 === ht.uScale && 1 === ht.vScale || (Lt.scale = [ht.uScale, ht.vScale], Rt = !0), 0 !== ht.wAng) {
+           if (0 !== ht.uRotationCenter || 0 !== ht.vRotationCenter) {
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L110-L112` → after: `L13644-L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13644-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13644-L13645) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L110-L112)

```diff
-     function lP(PP, JP) {
-       for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP];
-       return `${GP(PP,JP)}(${AP.join(", ")})`
+     function zA() {
+       cA || (cA = !0, gL.RegisterExtension(HA, (() => new VA)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L114-L116` → after: `L13647-L13666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13647-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13647-L13666) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L114-L116)

```diff
- 
-     function wP(PP, JP) {
-       return lP(PP, "int", JP)
+     zA();
+     var aA = ht(44872);
+     const EA = "KHR_texture_basisu";
+     class SA {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(tt) {
+         this.name = EA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
+       }
+       dispose() {}
+       postExportTexture(tt, pt) {
+         const ht = this._exporter._textures[pt.index],
+           Lt = ht.source;
+         if (void 0 === Lt) return;
+         const Rt = this._exporter._images[Lt];
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L119-L120` → after: `L13670-L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13670-L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13670-L13691) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L119-L120)

```diff
-     function IP(PP, JP, RP, AP, sP) {
-       return fP(PP) ? `var ${RP}: ${GP(PP,JP)} = ${AP};` : `${yP(PP,sP)}${JP} ${RP} = ${AP};`
+     function tb() {
+       JA || (JA = !0, gL.RegisterExtension(EA, (tt => new SA(tt))))
+     }
+     tb();
+     const pb = "EXT_texture_webp";
+     class hb {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(tt) {
+         this.name = pb, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = tt
+       }
+       dispose() {}
+       postExportTexture(tt, pt) {
+         const ht = this._exporter._textures[pt.index],
+           Lt = ht.source;
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L123-L124` → after: `L13695-L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13695-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13695-L13696) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L123-L124)

```diff
-     function gP(PP, JP, RP) {
-       return fP(PP) ? `var ${RP}: ${GP(PP,JP)};` : `${JP} ${RP};`
+     function Rb() {
+       Lb || (Lb = !0, gL.RegisterExtension(pb, (tt => new hb(tt))))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L127-L128` → after: `L13720-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13720-L13792) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L127-L128)

```diff
-     function jP(PP, JP, RP, AP) {
-       return fP(PP) ? `const ${RP}: ${GP(PP,JP)} = ${AP};` : `const ${JP} ${RP} = ${AP};`
+     function Gb() {
+       Ub || (Ub = !0, gL.RegisterExtension(Ab, (tt => new bb(tt))))
+     }
+     Gb();
+     class eb {
+       static CreateSTL(tt) {
+         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           At = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           Gt = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         const et = function(tt, pt, ht) {
+             const Rt = [3 * tt[ht], 3 * tt[ht + 1], 3 * tt[ht + 2]],
+               At = [new Lt.ar(pt[Rt[0]], pt[Rt[0] + 2], pt[Rt[0] + 1]), new Lt.ar(pt[Rt[1]], pt[Rt[1] + 2], pt[Rt[1] + 1]), new Lt.ar(pt[Rt[2]], pt[Rt[2] + 2], pt[Rt[2] + 1])],
+ ... (57 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L131-L133` → after: `L13795-L13803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13795-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13795-L13803) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L131-L133)

```diff
-     function vP(PP, JP, RP, AP, sP) {
-       if (fP(PP)) {
-         return `fn ${RP}(${AP.map((JP=>`${JP.name}: ${GP(PP,JP.type)}`)).join(", ")}) -> ${GP(PP,JP)} {${sP}}`
+     function kb(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Rt = [];
+       for (let At = 0; At < tt.length / ht; At++) {
+         const bt = tt[At * ht] * (Lt ? -1 : 1),
+           Ut = tt[At * ht + 1],
+           Gt = tt[At * ht + 2];
+         Rt.push(`(${bt.toPrecision(pt.precision)}, ${Ut.toPrecision(pt.precision)}, ${Gt.toPrecision(pt.precision)})`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L135` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13805) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L135)

```diff
-       return `${JP} ${RP}(${AP.map((PP=>`${PP.type} ${PP.name}`)).join(", ")}) {${sP}}`
+       return Rt.join(", ")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L139` → after: `L13809-L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13809-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13809-L13815) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L139)

```diff
-       return !JP || fP(PP) ? "" : `${JP} `
+       const ht = [];
+       for (let Lt = 0; Lt < tt.length / 2; Lt++) {
+         const Rt = tt[2 * Lt],
+           At = tt[2 * Lt + 1];
+         ht.push(`(${Rt.toPrecision(pt.precision)}, ${(1-At).toPrecision(pt.precision)})`)
+       }
+       return ht.join(", ")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L143` → after: `L13819-L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13819-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13819-L13825) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L143)

```diff
-       return fP(PP) ? `attribute ${JP}: ${GP(PP,RP)};` : `attribute ${yP(PP,AP)}${RP} ${JP};`
+       const Rt = tt.getVerticesData(kt.g.PositionKind),
+         At = tt.getVerticesData(kt.g.NormalKind);
+       if (Rt && At) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${ht}"\n\t\tint[] faceVertexCounts = [${function(tt){const pt=tt.UUt()?.length?tt.getTotalIndices():tt.getTotalVertices();return Array(pt/3).fill(3).join(", ")}(tt)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         kb(Lt, pt, Lt.length / tt.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),ht}(tt,pt)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L147` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13829) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L147)

```diff
-       return fP(PP) ? `varying ${JP}: ${GP(PP,RP)};` : `varying ${yP(PP,AP)}${RP} ${JP};`
+       return `\n        def "Geometry"\n        {\n        ${Tb(tt,pt,ht,Lt)}\n        }\n        `
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L151` → after: `L13832-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13832-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13832-L13834) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L150-L151)

```diff
-     function xP(PP, JP, RP) {
-       return fP(PP) ? `uniform ${JP}: ${GP(PP,RP)};` : `uniform ${RP} ${JP};`
+     function rb(tt) {
+       let pt = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+       return pt += tt, fflate.strToU8(pt)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L155` → after: `L13838-L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13838-L13839) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L155)

```diff
-       return fP(PP) ? "vertexOutputs.position" : "gl_Position"
+       const pt = tt.m;
+       return `( ${Kb(pt,0)}, ${Kb(pt,4)}, ${Kb(pt,8)}, ${Kb(pt,12)} )`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L159` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13843) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L159)

```diff
-       return fP(PP) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${JP}}` : `void main() {${JP}}`
+       return `(${tt[pt+0]}, ${tt[pt+1]}, ${tt[pt+2]}, ${tt[pt+3]})`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L163` → after: `L13847-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13847-L13849) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L163)

```diff
-       return fP(PP) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${JP}}` : `void main() {${JP}}`
+       const ht = "Object_" + tt.uniqueId,
+         Lt = fb(pt);
+       return `def Xform "${ht}" (\n\tprepend references = @./geometries/Geometry_${tt.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Lt}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L166-L168` → after: `L13852-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13852-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13852-L13860) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L166-L168)

```diff
-     function nP(PP, JP, RP) {
-       if (fP(PP)) {
-         return [`var ${JP}Sampler: sampler;`, `var ${JP}: ${"2dArray"===RP?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+     function qb(tt) {
+       switch (tt) {
+         case Bt.d.TEXTURE_CLAMP_ADDRESSMODE:
+           return "clamp";
+         case Bt.d.TEXTURE_MIRROR_ADDRESSMODE:
+           return "mirror";
+         case Bt.d.TEXTURE_WRAP_ADDRESSMODE:
+         default:
+           return "repeat"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L173-L174` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13864-L13865) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L173-L174)

```diff
-     function DP(PP, JP, RP) {
-       return fP(PP) ? `textureSample(${JP}, ${JP}Sampler, ${RP})` : `texture2D(${JP}, ${RP})`
+     function ob(tt) {
+       return `(${tt.x}, ${tt.y})`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L177-L182` → after: `L13868-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13868-L13869) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L177-L182)

```diff
-     function TP(PP, JP, RP, AP, sP) {
-       if (fP(PP)) {
-         return `${sP?"textureSampleLevel":"textureSample"}(${JP}, ${JP}Sampler, ${RP}, ${wP(PP,`round(${AP})`)}${sP?`, ${sP}`:""})`
-       }
-       const SP = lP(PP, "vec3", RP, AP);
-       return sP ? `textureLod(${JP}, ${SP}, ${sP})` : `texture(${JP}, ${SP})`
+     function Ib(tt) {
+       return `(${tt.r}, ${tt.g}, ${tt.b})`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L186` → after: `L13873-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13873-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13873-L13982) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L186)

```diff
-       return fP(PP) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+       return "image/jpeg" === tt || "image/png" === tt
+     }
+ 
+     function Yb(tt, pt, ht, Rt, At, bt) {
+       const Ut = tt.getInternalTexture().uniqueId + "_" + tt.invertY,
+         et = tt.mimeType || (0, Gt.b)(tt.getInternalTexture()?.url ?? ""),
+         kt = Qb(et) ? et : "image/png",
+         mt = "image/jpeg" === kt ? "jpg" : "png";
+       At[Ut] = {
+         texture: tt,
+         mimeType: kt,
+         ext: mt
+       };
+       const Tt = tt.coordinatesIndex > 0 ? "st" + tt.coordinatesIndex : "st",
+         Ot = new Lt.Vector2(tt.uScale, tt.vScale),
+         rt = new Lt.Vector2(tt.uOffset, tt.vOffset),
+ ... (94 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L190-L193` → after: `L13986-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L13986-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L13986-L14212) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L190-L193)

```diff
-       return fP(PP) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       tt.computeWorldMatrix(!0);
+       const pt = tt.getWorldMatrix().clone(),
+         ht = tt.bJ().useRightHandedSystem;
+       let Lt = tt.material?._getEffectiveOrientation(tt) ?? tt.sideOrientation,
+         bt = !ht,
+         Ut = tt.parent;
+       for (; Ut;) {
+         if (Fh(Ut, ht) && null === Ut.parent) {
+           ht || (pt.multiplyToRef(Ut.getWorldMatrix().invert(), pt), Lt = Lt === At.b.ClockWiseSideOrientation ? At.b.CounterClockWiseSideOrientation : At.b.ClockWiseSideOrientation), bt = !1;
+           break
+         }
+         Ut = Ut.parent
+       }
+       return pt.determinant() < 0 && Rt.Tools.Warn(`Mesh ${tt.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: pt,
+         windingOrder: Lt === At.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+ ... (211 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L197-L198` → after: `L14216-L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14216-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14216-L14217) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L197-L198)

```diff
-     function YP(PP, JP) {
-       return fP(PP) ? `vertexInputs.${JP}` : JP
+     function lb(tt) {
+       return "string" === typeof tt?.name
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L202` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14223) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L202)

```diff
-       return fP(PP) ? `vertexOutputs.${JP}` : JP
+       Object.prototype.hasOwnProperty.call(tt.metadata, Xb) || (tt.metadata[Xb] = []), tt.metadata[Xb].push(pt)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L205-L206` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14226-L14229) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L205-L206)

```diff
-     function WP(PP, JP) {
-       return fP(PP) ? `fragmentInputs.${JP}` : JP
+     function Wb(tt) {
+       return (pt, ht) => {
+         pt[sb] = tt
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L209-L210` → after: `L14232-L14237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14232-L14237) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L209-L210)

```diff
-     function mP(PP, JP) {
-       return fP(PP) ? `uniforms.${JP}` : JP
+     function ub() {
+       return (tt, pt) => db(pt, {
+         kind: "none",
+         prop: String(pt.name),
+         ignore: !0
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L213-L214` → after: `L14240-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14240-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14240-L14245) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L213-L214)

```diff
-     function OP(PP, JP, RP) {
-       return fP(PP) ? `frame.${JP}` : RP
+     function Pb(tt) {
+       return (pt, ht) => db(ht, {
+         kind: "attr",
+         prop: String(ht.name),
+         ...tt
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L218` → after: `L14249-L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14249-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14249-L14253) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L218)

```diff
-       return fP(PP) ? "scene.vEyePosition" : "vEyePosition"
+       return (pt, ht) => db(ht, {
+         kind: "elem",
+         prop: String(ht.name),
+         ...tt
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L222` → after: `L14257-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14257-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14257-L14263) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L222)

```diff
-       return fP(PP) ? "mesh.visibility" : "visibility"
+       const pt = "function" === typeof tt ? tt : tt?.constructor,
+         ht = pt?.[Symbol.metadata];
+       if (!ht) return [];
+       const Lt = [];
+       let Rt = ht;
+       for (; Rt;) Object.prototype.hasOwnProperty.call(Rt, Xb) && Lt.push(...Rt[Xb]), Rt = Object.getPrototypeOf(Rt);
+       return Lt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L226` → after: `L14267-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14267-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14267-L14268) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L226)

```diff
-       return fP(PP) ? "fragmentInputs.position" : "gl_FragCoord"
+       const pt = tt?.constructor?.[sb];
+       return pt || void 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L230` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14272) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L230)

```diff
-       return fP(PP) ? "fragmentOutputs.color" : "gl_FragColor"
+       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(tt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L233-L234` → after: `L14275-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14275-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14275-L14295) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L233-L234)

```diff
-     function cP(PP, JP) {
-       return fP(PP) ? `dpdx(${JP})` : `dFdx(${JP})`
+     function Zb(tt) {
+       if (lb(tt)) return tt;
+       const pt = (tt ?? "").trim();
+       if (!pt) return {
+         name: ""
+       };
+       const ht = pt.indexOf(":");
+       if (-1 === ht) return {
+         name: pt
+       };
+       if (-1 !== pt.indexOf(":", ht + 1)) return {
+         name: pt
+       };
+       const Lt = pt.slice(0, ht),
+         Rt = pt.slice(ht + 1);
+       return vb(Lt) && vb(Rt) ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L238` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14299) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L238)

```diff
-       return fP(PP) ? `dpdy(${JP})` : `dFdy(${JP})`
+       return pt ? `${pt}:${tt}` : tt
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L241-L242` → after: `L14312-L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14312-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14312-L14323) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L241-L242)

```diff
-     function kP(PP, JP) {
-       return fP(PP) ? `inverseSqrt(${JP})` : `inversesqrt(${JP})`
+     function xb(tt) {
+       const pt = tt?.eps ?? Nb.eps;
+       return {
+         eps: pt,
+         maxDecimalsCap: tt?.maxDecimalsCap ?? Nb.maxDecimalsCap,
+         trimTrailingZeros: tt?.trimTrailingZeros ?? Nb.trimTrailingZeros,
+         fixedDecimals: tt?.fixedDecimals,
+         allowScientific: tt?.allowScientific ?? Nb.allowScientific,
+         snapNearZero: tt?.snapNearZero ?? Nb.snapNearZero,
+         zeroThreshold: tt?.zeroThreshold ?? pt,
+         perAttributeEps: tt?.perAttributeEps
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L245-L246` → after: `L14326-L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14326-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14326-L14351) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L245-L246)

```diff
-     function qP(PP, JP, RP, AP) {
-       return fP(PP) ? `select(${AP}, ${RP}, ${JP})` : `((${JP}) ? (${RP}) : (${AP}))`
+     function Hb(tt) {
+       return {
+         number: xb(tt?.number)
+       }
+     }
+     class Vb {
+       constructor(tt) {
+         if (this.o = tt, this._o = tt.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(tt) {
+         if (!Number.isFinite(tt)) throw new Error(`Cannot format non-finite number: ${tt}`);
+         const pt = this._o,
+           ht = this._clampInt(pt.maxDecimalsCap ?? 15, 0, 20),
+           Lt = pt.trimTrailingZeros ?? !0,
+           Rt = pt.snapNearZero ?? !0,
+           At = pt.zeroThreshold ?? pt.eps,
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L249-L250` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14354-L14355) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L249-L250)

```diff
-     function eP(PP, JP, RP) {
-       return fP(PP) ? `((${JP}) - (${RP}) * floor((${JP}) / (${RP})))` : `mod(${JP}, ${RP})`
+     function cb(tt) {
+       return tt instanceof Date
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L253-L254` → after: `L14358-L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14358-L14359) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L253-L254)

```diff
-     function dP(PP, JP, RP) {
-       return fP(PP) ? `${JP} = vec4f(${RP}, ${JP}.a);` : `${JP}.rgb = ${RP};`
+     function zb(tt) {
+       return "string" === typeof tt
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L257-L258` → after: `L14362-L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14362-L14363) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L257-L258)

```diff
-     function KP(PP, JP, RP) {
-       return fP(PP) ? `${JP} = vec4f(${JP}.rgb * (${RP}), ${JP}.a);` : `${JP}.rgb *= ${RP};`
+     function ab(tt) {
+       return "string" === typeof tt || "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || cb(tt)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L261-L262` → after: `L14366-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L14366-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L14366-L16059) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L261-L262)

```diff
-     function BP(PP, JP, RP) {
-       return fP(PP) ? `${JP} = vec4f(${RP}, ${JP}.w);` : `${JP}.xyz = ${RP};`
+     function Eb(tt) {
+       return "number" === typeof tt || "boolean" === typeof tt || "bigint" === typeof tt || cb(tt)
+     }
+     class Sb {
+       constructor(tt, pt) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = tt, this._format = Hb(pt), this._nFmt = new Vb(this._format)
+       }
+       withNamespace() {
+         for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
+         for (const Lt of pt) this._assignNamespace(Lt);
+         return this
+       }
+       serialize(tt, pt) {
+         if (!(pt = pt ?? nb(tt))) throw new Error("can not find name for given object");
+         const ht = Zb(pt);
+         ht.ns && this._assignNamespace(ht.ns, "xmlns"), this._gatherNamespaces(tt, new WeakSet);
+ ... (1678 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L270-L271` → after: `L16062-L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L16062-L16072) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersRepository : AP.ShadersRepositoryWGSL
+       static async SerializeToMemoryAsync(tt) {
+         const pt = new Array;
+         let ht = 0;
+         for (var Lt = arguments.length, Rt = new Array(Lt > 1 ? Lt - 1 : 0), At = 1; At < Lt; At++) Rt[At - 1] = arguments[At];
+         if (await tt.serializeAsync((function(tt, Lt, Rt) {
+             pt.push(Lt), ht += Lt.length
+           }), ...Rt), !ht) return;
+         const bt = new Uint8Array(ht);
+         let Ut = 0;
+         for (const Gt of pt) bt.set(Gt, Ut), Ut += Gt.length;
+         return bt
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L273-L274` → after: `L16074-L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R16074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L16074-L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L16074-L16187) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.ShadersStore : AP.ShadersStoreWGSL
+     }
+     class aU {}
+     aU.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class EU {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         this._from = tt, this._to = pt, this._step = ht, this._i = tt
+       }
+       next() {
+         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
+         const tt = this._i;
+         return this._i += this._step, tt
+       }
+       reset() {
+ ... (98 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L276-L277` → after: `L16189-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L16189-L16191) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? AP.IncludesShadersStore : AP.IncludesShadersStoreWGSL
+       _handleBabylonTo3mfMatrixTransformToRef(tt, pt) {
+         const ht = tt.multiplyToRef(SU._R_BJS_TO_3MF, nt.c.Zero()).m;
+         return pt.values = [ht[0], ht[1], ht[2], ht[4], ht[5], ht[6], ht[8], ht[9], ht[10], ht[12], ht[13], ht[14]], pt
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L280` → after: `L16194-L16197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R16194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/303.js#L16194-L16197) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/303.js#L280)

```diff
-     AP.ShadersRepository = "src/Shaders/", AP.ShadersStore = {}, AP.IncludesShadersStore = {}, AP.ShadersRepositoryWGSL = "src/ShadersWGSL/", AP.ShadersStoreWGSL = {}, AP.IncludesShadersStoreWGSL = {}
+     SU.DefaultOptions = {
+       unit: bU.meter,
+       exportInstances: !1
+     }, SU._PositionKind = "position", SU._R_BJS_TO_3MF = nt.c.RotationX(Math.PI / 2).multiply(nt.c.Scaling(1, -1, 1))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L4)

```diff
-   45569: (PP, JP, RP) => {
+   41251: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L6)

```diff
-       noaDevTools: () => gP
+       d: () => Rt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L247` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L11) · [Before (L8-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L247)

```diff
-     var AP = RP(41353),
-       fP = RP(41343),
-       sP = RP(3016),
-       SP = RP(2160),
-       GP = RP(45348);
- 
-     function lP(PP) {
-       const {
-         og: JP
-       } = PP, RP = JP.engine, AP = {
-         width: RP.getRenderWidth(),
-         height: RP.getRenderHeight()
-       };
-       return {
-         canvas: RP.getRenderingCanvas(),
-         maxTextureSize: RP.getCaps().maxTextureSize,
- ... (224 more removed lines; see GitHub link above)
+     var Lt = ht(41258);
+     class Rt {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L249-L250` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L13-L14) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, GP.k)(lP((0, sP.h)()))
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L254` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L19) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L254)

```diff
-   45348: (PP, JP, RP) => {
+   41246: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L256-L258` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L21) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L256-L258)

```diff
-       e: () => GP,
-       g: () => wP,
-       k: () => lP
+       d: () => Lt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L260-L327` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L23-L30) · [Before (L260-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L260-L327)

```diff
-     var AP = RP(2179);
-     const fP = 33177600,
-       sP = 3e4;
-     let SP = !1;
- 
-     function GP(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: GP = 1,
-         type: lP = "image/png",
-         quality: wP
-       } = AP;
-       return PP.mg() ? SP ? Promise.reject(new Error("A screenshot is already being taken")) : (SP = !0, new Promise(((AP, IP) => {
-         let gP, jP = 2,
-           vP = null;
-         const yP = () => {
- ... (52 more removed lines; see GitHub link above)
+     class Lt {
+       static SetMatrixPrecision(tt) {
+         if (Lt.MatrixTrackPrecisionChange = !1, tt && !Lt.MatrixUse64Bits && Lt.MatrixTrackedMatrices)
+           for (let pt = 0; pt < Lt.MatrixTrackedMatrices.length; ++pt) {
+             const tt = Lt.MatrixTrackedMatrices[pt],
+               ht = tt._m;
+             tt._m = new Array(16);
+             for (let pt = 0; pt < 16; ++pt) tt._m[pt] = ht[pt]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L329-L349` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L32) · [Before (L329-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L329-L349)

```diff
-         }))
-       }))) : Promise.reject(new Error("Screenshots need a game to be running"))
-     }
- 
-     function lP(PP) {
-       return PP.mg() ? new Promise(((JP, RP) => {
-         let AP;
-         const fP = PP.onFrameDrawn((() => {
-           fP(), clearTimeout(AP), createImageBitmap(PP.canvas).then(JP, RP)
-         }));
-         AP = setTimeout((() => {
-           fP(), RP(new Error("No frame was drawn to take"))
-         }), sP)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function wP(PP, JP, RP) {
- ... (5 more removed lines; see GitHub link above)
+         Lt.MatrixUse64Bits = tt, Lt.MatrixCurrentType = Lt.MatrixUse64Bits ? Array : Float32Array, Lt.MatrixTrackedMatrices = null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L353` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L37) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L353)

```diff
-   41353: (PP, JP, RP) => {
+   41274: (tt, pt, ht) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L357` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L40-L44) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L357)

```diff
-       g: () => SP
+       f: () => et,
+       i: () => Gt,
+       m: () => Lt,
+       q: () => At,
+       t: () => bt
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L359-L361` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L46) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L359-L361)

```diff
-     var AP = RP(41350),
-       fP = RP(41361);
-     let sP = 0;
+     class Lt {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L363-L367` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L48-L49) · [Before (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L363-L367)

```diff
-     function SP(PP, JP) {
-       const RP = PP;
-       RP._noaFaceGroups = null !== JP && void 0 !== JP ? JP : null, RP._noaFaceEpoch = -1, RP._noaFaceMask = -1, RP._noaFaceCount = -1, RP._noaFaceMaterial = null;
-       const AP = PP.wW;
-       AP && 1 === AP.length && (AP[0].indexStart = 0, AP[0].indexCount = PP.getTotalIndices())
+     function Rt(tt) {
+       tt.updateFlag = Lt._UpdateFlagSeed++
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L370-L377` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L52-L88) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L370-L377)

```diff
-     function GP(PP, JP) {
-       if (JP) {
-         sP++;
-         for (const JP of PP) {
-           const PP = JP._noaFaceGroups;
-           PP && SP(JP, PP)
-         }
-       } else sP = Math.max(0, sP - 1)
+     function At(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const Rt = tt.bUt(),
+         At = pt.bUt(),
+         bt = Rt[0],
+         Ut = Rt[1],
+         Gt = Rt[2],
+         et = Rt[3],
+         kt = Rt[4],
+         mt = Rt[5],
+         Tt = Rt[6],
+         Ot = Rt[7],
+         rt = Rt[8],
+         ft = Rt[9],
+         Kt = Rt[10],
+         it = Rt[11],
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L381-L437` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L92-L93) · [Before (L381-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L381-L437)

```diff
-       let fP = -1,
-         sP = 0;
-       for (let SP = 0; SP < AP.f; SP++) {
-         const RP = PP[SP],
-           GP = PP[SP + 1];
-         GP > RP && JP & 1 << AP.c[SP] && (fP < 0 && (fP = RP), sP = GP)
-       }
-       return fP < 0 ? (RP[0] = 0, RP[1] = 0, 0) : (RP[0] = fP, RP[1] = sP - fP, sP - fP)
-     }
-     class wP {
-       constructor(PP, JP) {
-         this.hg = PP, this.engine = JP, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(PP, JP) {
-         if (!JP) return;
-         const RP = JP.getProjectionMatrix().m,
- ... (41 more removed lines; see GitHub link above)
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       At(tt, pt, ht.bUt(), Lt), Rt(ht)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L450` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L97-L99) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L450)

```diff
-       PP._data = JP
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Lt = tt.bUt();
+       pt[ht] = Lt[0], pt[ht + 1] = Lt[1], pt[ht + 2] = Lt[2], pt[ht + 3] = Lt[3], pt[ht + 4] = Lt[4], pt[ht + 5] = Lt[5], pt[ht + 6] = Lt[6], pt[ht + 7] = Lt[7], pt[ht + 8] = Lt[8], pt[ht + 9] = Lt[9], pt[ht + 10] = Lt[10], pt[ht + 11] = Lt[11], pt[ht + 12] = Lt[12], pt[ht + 13]  … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L453-L478` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L102-L104) · [Before (L453-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L453-L478)

```diff
-     function GP(PP) {
-       var JP, RP;
-       (null !== (JP = null === (RP = PP.getBuffer()) || void 0 === RP ? void 0 : RP.capacity) && void 0 !== JP ? JP : 0) > 0 && (AP.add(PP), 0 === fP ? SP(PP, null) : sP.add(PP))
-     }
- 
-     function lP(PP) {
-       fP++;
-       for (const RP of function(PP) {
-           const JP = new Set;
-           for (const fP of PP) {
-             const PP = fP.geometry;
-             for (const fP of Object.values(null !== (RP = null === PP || void 0 === PP ? void 0 : PP.getVertexBuffers()) && void 0 !== RP ? RP : {})) {
-               var RP;
-               const PP = fP.getWrapperBuffer();
-               AP.has(PP) && JP.add(PP)
-             }
- ... (10 more removed lines; see GitHub link above)
+     function Gt(tt, pt) {
+       const ht = et(tt, pt.bUt());
+       return ht && Rt(pt), ht
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L481-L486` → after: `L107-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L107-L162) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L481-L486)

```diff
-     function wP(PP) {
-       const JP = PP.getBuffer();
-       if (!JP || !(JP.capacity > 0)) return;
-       const RP = PP._engine,
-         AP = new Uint8Array(JP.capacity);
-       RP.bindArrayBuffer(JP), RP._gl.getBufferSubData(RP._gl.ARRAY_BUFFER, 0, AP), RP._resetVertexBufferBinding(), SP(PP, AP)
+     function et(tt, pt) {
+       const ht = tt.bUt(),
+         Lt = ht[0],
+         Rt = ht[1],
+         At = ht[2],
+         bt = ht[3],
+         Ut = ht[4],
+         Gt = ht[5],
+         et = ht[6],
+         kt = ht[7],
+         mt = ht[8],
+         Tt = ht[9],
+         Ot = ht[10],
+         rt = ht[11],
+         ft = ht[12],
+         Kt = ht[13],
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L489` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L166) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L489)

```diff
-   41350: (PP, JP, RP) => {
+   41225: (tt, pt, ht) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L496-L497` → after: `L171-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L171-L174) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L496-L497)

```diff
-       l: () => fP,
-       n: () => wP
+       n: () => it,
+       p: () => mt,
+       s: () => Tt,
+       w: () => Ot
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L499-L544` → after: `L176-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L176-L487) · [Before (L499-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L499-L544)

```diff
-     const AP = 6,
-       fP = [0, 2, 4, 1, 3, 5, 0, 2],
-       sP = 6,
-       SP = [1, 0, 3, 2, 5, 4];
-     for (let IP = sP; IP < fP.length; IP++)
-       if (fP[IP] !== fP[IP - sP]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const GP = fP.length + 1,
-       lP = (() => {
-         const PP = [];
-         for (let JP = 0; JP < sP; JP++) PP[fP[JP]] = JP;
-         return PP
-       })();
- 
-     function wP(PP) {
-       return !!PP && PP.backFaceCulling && (0 === PP.transparencyMode || 1 === PP.transparencyMode)
-     }
- ... (30 more removed lines; see GitHub link above)
+     var Lt = ht(41232),
+       Rt = ht(41239),
+       At = ht(41246),
+       bt = ht(41251),
+       Ut = ht(41267),
+       Gt = ht(41274),
+       et = ht(41278);
+     const kt = tt => parseInt(tt.toString().replace(/\W/g, ""));
+     class mt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = tt, this.y = pt
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+ ... (296 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L546-L558` → after: `L489-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L489-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L489-L629) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L546-L558)

```diff
-     const gP = (() => {
-         const PP = [];
-         for (let JP = 0; JP < AP.l.length; JP++) {
-           let RP = 0;
-           for (let fP = JP + 1; fP <= AP.l.length; fP++) {
-             const sP = 1 << AP.l[fP - 1];
-             if (RP & sP) break;
-             RP |= sP, PP.push({
-               start: JP,
-               end: fP,
-               yJ: RP
-             })
-           }
+     mt._V8PerformanceHack = new mt(.5, .5), mt._ZeroReadOnly = mt.Zero();
+     class Tt {
+       get x() {
+         return this._x
+       }
+       set x(tt) {
+         this._x = tt, this._isDirty = !0
+       }
+       get y() {
+         return this._y
+       }
+       set y(tt) {
+         this._y = tt, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+ ... (125 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L561-L603` → after: `L632-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L632-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/304.js#L632-L2916) · [Before (L561-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/304.js#L561-L603)

```diff
-       })(),
-       jP = [];
- 
-     function vP(PP, JP) {
-       const RP = AP.g[JP];
-       return PP[RP + 1] - PP[RP]
-     }
- 
-     function yP(PP, JP, RP) {
-       let fP = 0;
-       for (let SP = 0; SP < AP.i; SP++) vP(PP, SP) > 0 && (fP |= 1 << SP);
-       if (0 === (JP &= fP)) return 0;
-       if (JP === fP) return RP[0] = 0, RP[1] = PP[AP.f], 1;
-       let sP = null,
-         GP = 1 / 0;
-       for (const wP of function(PP) {
- ... (27 more removed lines; see GitHub link above)
+       }
+       equals(tt) {
+         return tt && this._x === tt._x && this._y === tt._y && this._z === tt._z
+       }
+       equalsWithEpsilon(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.d;
+         return tt && (0, Ut.WithinEpsilon)(this._x, tt._x, pt) && (0, Ut.WithinEpsilon)(this._y, tt._y, pt) && (0, Ut.WithinEpsilon)(this._z, tt._z, pt)
+       }
+       Jkt(tt, pt, ht) {
+         return this._x === tt && this._y === pt && this._z === ht
+       }
+       multiplyInPlace(tt) {
+         return this._x *= tt._x, this._y *= tt._y, this._z *= tt._z, this._isDirty = !0, this
+       }
+       multiply(tt) {
+         return this.multiplyByFloats(tt._x, tt._y, tt._z)
+ ... (2269 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L2)

```diff
- export const ids = [305, 306];
+ export const ids = [305];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   44805: (PP, JP, RP) => {
+   41329: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L7` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L7-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L7)

```diff
-       f: () => jP
+       e: () => Tt,
+       g: () => ft,
+       h: () => Ot
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L9-L92` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L11-L14) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L9-L92)

```diff
-     var AP = RP(44547),
-       fP = RP(44553),
-       sP = RP(40968),
-       SP = RP(41088),
-       GP = RP(44813),
-       lP = RP(44769),
-       wP = RP(41014);
-     let IP = (() => {
-         var PP;
-         let JP, RP, lP = GP.d,
-           wP = [],
-           IP = [],
-           gP = [],
-           jP = [];
-         return PP = class extends lP {
-           constructor(PP, JP, RP, fP) {
- ... (68 more removed lines; see GitHub link above)
+     var Lt = ht(41239),
+       Rt = ht(41232),
+       At = ht(41267),
+       bt = ht(41278);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L94-L95` → after: `L16-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L16-L29) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L94-L95)

```diff
-     function jP() {
-       gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
+     function Ut(tt) {
+       return Math.pow(tt, Rt.i)
+     }
+ 
+     function Gt(tt) {
+       return tt <= .04045 ? .0773993808 * tt : Math.pow(.947867299 * (tt + .055), 2.4)
+     }
+ 
+     function et(tt) {
+       return Math.pow(tt, Rt.e)
+     }
+ 
+     function kt(tt) {
+       return tt <= .0031308 ? 12.92 * tt : 1.055 * Math.pow(tt, .41666) - .055
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L104-L107` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L32-L36) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L104-L107)

```diff
-       static GetPlanes(PP) {
-         const JP = [];
-         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
-         return fP.GetPlanesToRef(PP, JP), JP
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = tt, this.g = pt, this.b = ht
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L109-L111` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L38-L39) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L109-L111)

```diff
-       static GetNearPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L113-L115` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L41-L42) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L113-L115)

```diff
-       static GetFarPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
+       getClassName() {
+         return "Color3"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L117-L119` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L44-L46) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
+       getHashCode() {
+         let tt = 255 * this.r | 0;
+         return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L121-L123` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L48-L50) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L121-L123)

```diff
-       static GetRightPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
+       toArray(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, this
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L125-L127` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L52-L54) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L125-L127)

```diff
-       static GetTopPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
+       Gm(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return mt.FromArrayToRef(tt, pt, this), this
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L129-L131` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L56-L58) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
+       toColor4() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         return new Tt(this.r, this.g, this.b, tt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L133-L134` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L60-L61) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L133-L134)

```diff
-       static GetPlanesToRef(PP, JP) {
-         fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
+       bUt() {
+         return [this.r, this.g, this.b]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L136-L139` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L63-L64) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L136-L139)

```diff
-       static IsPointInFrustum(PP, JP) {
-         for (let RP = 0; RP < 6; RP++)
-           if (JP[RP].dotCoordinate(PP) < 0) return !1;
-         return !0
+       toLuminance() {
+         return .3 * this.r + .59 * this.g + .11 * this.b
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L141-L150` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L66-L67) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L141-L150)

```diff
-     }
-   },
-   41688: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => fP
-     });
-     var AP = RP(40968);
-     class fP {
-       constructor(PP, JP, RP, fP) {
-         this.normal = new AP.s(PP, JP, RP), this.d = fP
+       multiply(tt) {
+         return new mt(this.r * tt.r, this.g * tt.g, this.b * tt.b)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L152-L153` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L69-L70) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L152-L153)

```diff
-       sGP() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       multiplyToRef(tt, pt) {
+         return pt.r = this.r * tt.r, pt.g = this.g * tt.g, pt.b = this.b * tt.b, pt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L155-L156` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L72-L73) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L155-L156)

```diff
-       clone() {
-         return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
+       multiplyInPlace(tt) {
+         return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L158-L159` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L75-L76) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L158-L159)

```diff
-       getClassName() {
-         return "Plane"
+       multiplyByFloats(tt, pt, ht) {
+         return new mt(this.r * tt, this.g * pt, this.b * ht)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L161-L182` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L78-L79) · [Before (L161-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L161-L182)

```diff
-       getHashCode() {
-         let PP = this.normal.getHashCode();
-         return PP = 397 * PP ^ this.d, PP
-       }
-       normalize() {
-         const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let JP = 0;
-         return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
-       }
-       transform(PP) {
-         const JP = fP._TmpMatrix;
-         PP.invertToRef(JP);
-         const RP = JP.m,
-           AP = this.normal.x,
-           sP = this.normal.y,
-           SP = this.normal.z,
- ... (6 more removed lines; see GitHub link above)
+       divide(tt) {
+         throw new ReferenceError("Can not divide a color")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L184-L205` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L81-L82) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L184-L205)

```diff
-       dotCoordinate(PP) {
-         return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
-       }
-       copyFromPoints(PP, JP, RP) {
-         const AP = JP.x - PP.x,
-           fP = JP.y - PP.y,
-           sP = JP.z - PP.z,
-           SP = RP.x - PP.x,
-           GP = RP.y - PP.y,
-           lP = RP.z - PP.z,
-           wP = fP * lP - sP * GP,
-           IP = sP * SP - AP * lP,
-           gP = AP * GP - fP * SP,
-           jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
-         let vP;
-         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
- ... (6 more removed lines; see GitHub link above)
+       divideToRef(tt, pt) {
+         throw new ReferenceError("Can not divide a color")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L207-L208` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L84-L85) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L207-L208)

```diff
-       static FromArray(PP) {
-         return new fP(PP[0], PP[1], PP[2], PP[3])
+       divideInPlace(tt) {
+         throw new ReferenceError("Can not divide a color")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L210-L212` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L87-L88) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L210-L212)

```diff
-       static FromPoints(PP, JP, RP) {
-         const AP = new fP(0, 0, 0, 0);
-         return AP.copyFromPoints(PP, JP, RP), AP
+       minimizeInPlace(tt) {
+         return this.minimizeInPlaceFromFloats(tt.r, tt.g, tt.b)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L214-L216` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L90-L91) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L214-L216)

```diff
-       static FromPositionAndNormal(PP, JP) {
-         const RP = new fP(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(PP, JP, RP)
+       maximizeInPlace(tt) {
+         return this.maximizeInPlaceFromFloats(tt.r, tt.g, tt.b)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L218-L219` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L93-L94) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(PP, JP, RP) {
-         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
+       minimizeInPlaceFromFloats(tt, pt, ht) {
+         return this.r = Math.min(tt, this.r), this.g = Math.min(pt, this.g), this.b = Math.min(ht, this.b), this
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L221-L223` → after: `L96-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L96-L97) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
-         const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
-         return AP.s.Dot(RP, JP) + fP
+       maximizeInPlaceFromFloats(tt, pt, ht) {
+         return this.r = Math.max(tt, this.r), this.g = Math.max(pt, this.g), this.b = Math.max(ht, this.b), this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L225-L234` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L99-L100) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L225-L234)

```diff
-     }
-     fP._TmpMatrix = AP.d.Identity()
-   },
-   42036: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => AP
-     });
-     class AP {
-       constructor(PP, JP, RP, AP) {
-         this.x = PP, this.y = JP, this.width = RP, this.height = AP
+       floorToRef(tt) {
+         throw new ReferenceError("Can not floor a color")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L236-L237` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L102-L103) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L236-L237)

```diff
-       toGlobal(PP, JP) {
-         return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
+       floor() {
+         throw new ReferenceError("Can not floor a color")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L239-L240` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L105-L106) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L239-L240)

```diff
-       toGlobalToRef(PP, JP, RP) {
-         return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
+       fractToRef(tt) {
+         throw new ReferenceError("Can not fract a color")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L242-L243` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L108-L109) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L242-L243)

```diff
-       clone() {
-         return new AP(this.x, this.y, this.width, this.height)
+       fract() {
+         throw new ReferenceError("Can not fract a color")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L245-L286` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L111-L112) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L245-L286)

```diff
-     }
-   },
-   42694: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => sP
-     });
-     var AP = RP(42702);
-     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
-       ...PP
-     } : null : PP.clone(JP) : null;
-     class sP {
-       static DeepCopy(PP, JP, RP, sP) {
-         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const GP = function(PP) {
-           const JP = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       equals(tt) {
+         return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L288-L331` → after: `L114-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L114-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L114-L147) · [Before (L288-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L288-L331)

```diff
-     }
-   },
-   41835: (PP, JP, RP) => {
-     function AP() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
-         const JP = 16 * Math.random() | 0;
-         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
-       }))
-     }
-     RP.d(JP, {
-       e: () => AP
-     })
-   },
-   42702: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP
- ... (28 more removed lines; see GitHub link above)
+       equalsFloats(tt, pt, ht) {
+         return this.Jkt(tt, pt, ht)
+       }
+       Jkt(tt, pt, ht) {
+         return this.r === tt && this.g === pt && this.b === ht
+       }
+       equalsWithEpsilon(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.d;
+         return (0, At.WithinEpsilon)(this.r, tt.r, pt) && (0, At.WithinEpsilon)(this.g, tt.g, pt) && (0, At.WithinEpsilon)(this.b, tt.b, pt)
+       }
+       Of() {
+         throw new ReferenceError("Can not negate a color")
+       }
+       negateInPlace() {
+         throw new ReferenceError("Can not negate a color")
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L333-L355` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L149) · [Before (L333-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L333-L355)

```diff
-         const fP = Array.isArray(JP) ? JP[0] : JP;
-         if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
-         const sP = AP._FormatMessage(fP),
-           SP = this._Levels[PP],
-           GP = Array.isArray(JP) ? JP.slice(1) : [];
-         SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
-         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
-         AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
-       }
-       static get LogCache() {
-         return AP._LogCache
-       }
-       static ClearLogCache() {
-         AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
-       }
-       static set LogLevels(PP) {
- ... (7 more removed lines; see GitHub link above)
+         return ht.r = (0, At.Clamp)(this.r, tt, pt), ht.g = (0, At.Clamp)(this.g, tt, pt), ht.b = (0, At.Clamp)(this.b, tt, pt), ht
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L357-L412` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L151-L152) · [Before (L357-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L357-L412)

```diff
-     }
-     AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
-   },
-   68228: (PP, JP, RP) => {
- ... (40 more removed lines; see GitHub link above)
+       add(tt) {
+         return new mt(this.r + tt.r, this.g + tt.g, this.b + tt.b)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L414-L416` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L154-L155) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L414-L416)

```diff
-       bind() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(PP), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       addInPlace(tt) {
+         return this.r += tt.r, this.g += tt.g, this.b += tt.b, this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L418-L445` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L157-L158) · [Before (L418-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L418-L445)

```diff
-     }
-     IP.VertexUrl = "fxaa", IP.FragmentUrl = "fxaa", IP.Uniforms = ["texelSize"];
-     class gP extends sP.b {
-       getClassName() {
-         return "FxaaPostProcess"
-       }
-       constructor(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           fP = arguments.length > 3 ? arguments[3] : void 0,
-           sP = arguments.length > 4 ? arguments[4] : void 0,
-           SP = arguments.length > 5 ? arguments[5] : void 0,
-           GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const lP = {
-           uniforms: IP.Uniforms,
-           size: "number" === typeof JP ? JP : void 0,
-           camera: RP,
- ... (12 more removed lines; see GitHub link above)
+       addInPlaceFromFloats(tt, pt, ht) {
+         return this.r += tt, this.g += pt, this.b += ht, this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L447-L448` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L160-L161) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L447-L448)

```diff
-       static _Parse(PP, JP, RP, AP) {
-         return SP.d.Parse((() => new gP(PP.name, PP.options, JP, PP.renderTargetSamplingMode, RP.Ky(), PP.reusable)), PP, RP, AP)
+       addToRef(tt, pt) {
+         return pt.r = this.r + tt.r, pt.g = this.g + tt.g, pt.b = this.b + tt.b, pt
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L450-L459` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L163-L164) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L450-L459)

```diff
-     }
-     var jP = RP(42702),
-       vP = RP(44651),
-       yP = RP(57884),
-       zP = RP(57865),
-       pP = RP(44446);
-     const xP = 0;
-     class LP {
-       constructor(PP, JP, RP) {
-         this.name = PP, this._parentTask = JP, this._context = RP, this.disabled = !1
+       subtract(tt) {
+         return new mt(this.r - tt.r, this.g - tt.g, this.b - tt.b)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L461-L462` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L166-L167) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L461-L462)

```diff
-       setInitializeFunc(PP) {
-         this._initFunc = PP
+       subtractToRef(tt, pt) {
+         return pt.r = this.r - tt.r, pt.g = this.g - tt.g, pt.b = this.b - tt.b, pt
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L464-L465` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L169-L170) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L464-L465)

```diff
-       setExecuteFunc(PP) {
-         this._executeFunc = PP
+       Ikt(tt) {
+         return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L467-L468` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L172-L173) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       subtractFromFloats(tt, pt, ht) {
+         return new mt(this.r - tt, this.g - pt, this.b - ht)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L470-L471` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L175-L176) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       subtractFromFloatsToRef(tt, pt, ht, Lt) {
+         return Lt.r = this.r - tt, Lt.g = this.g - pt, Lt.b = this.b - ht, Lt
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L473-L474` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L178-L179) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       clone() {
+         return new mt(this.r, this.g, this.b)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L476-L480` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L181-L182) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class HP extends LP {
-       static IsObjectListPass(PP) {
-         return void 0 !== PP.setObjectList
+       Jw(tt) {
+         return this.r = tt.r, this.g = tt.g, this.b = tt.b, this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L482-L483` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L184-L185) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       MLt(tt, pt, ht) {
+         return this.r = tt, this.g = pt, this.b = ht, this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L485-L486` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L187-L188) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L485-L486)

```diff
-       setObjectList(PP) {
-         this._objectList = PP
+       set(tt, pt, ht) {
+         return this.MLt(tt, pt, ht)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L488-L489` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L190-L191) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L488-L489)

```diff
-       constructor(PP, JP, RP, AP) {
-         super(PP, JP, RP), this._engine = AP
+       Eht(tt) {
+         return this.r = this.g = this.b = tt, this
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L491-L493` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L193-L197) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L491-L493)

```diff
-       _isValid() {
-         const PP = super._isValid();
-         return PP || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       toHexString() {
+         const tt = Math.round(255 * this.r),
+           pt = Math.round(255 * this.g),
+           ht = Math.round(255 * this.b);
+         return "#" + (0, At.ToHex)(tt) + (0, At.ToHex)(pt) + (0, At.ToHex)(ht)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L495-L498` → after: `L199-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L199-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L199-L268) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L495-L498)

```diff
-     }
-     class ZP extends LP {
-       static IsRenderPass(PP) {
-         return void 0 !== PP.setRenderTarget
+       fromHexString(tt) {
+         return "#" !== tt.substring(0, 1) || 7 !== tt.length || (this.r = parseInt(tt.substring(1, 3), 16) / 255, this.g = parseInt(tt.substring(3, 5), 16) / 255, this.b = parseInt(tt.substring(5, 7), 16) / 255), this
+       }
+       toHSV() {
+         return this.toHSVToRef(new mt)
+       }
+       toHSVToRef(tt) {
+         const pt = this.r,
+           ht = this.g,
+           Lt = this.b,
+           Rt = Math.max(pt, ht, Lt),
+           At = Math.min(pt, ht, Lt);
+         let bt = 0,
+           Ut = 0;
+         const Gt = Rt,
+           et = Rt - At;
+ ... (54 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L500-L501` → after: `L270-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L270-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L270-L288) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       static Hermite(tt, pt, ht, Lt, Rt) {
+         const At = Rt * Rt,
+           bt = Rt * At,
+           Ut = 2 * bt - 3 * At + 1,
+           Gt = -2 * bt + 3 * At,
+           et = bt - 2 * At + Rt,
+           kt = bt - At,
+           Tt = tt.r * Ut + ht.r * Gt + pt.r * et + Lt.r * kt,
+           Ot = tt.g * Ut + ht.g * Gt + pt.g * et + Lt.g * kt,
+           rt = tt.b * Ut + ht.b * Gt + pt.b * et + Lt.b * kt;
+         return new mt(Tt, Ot, rt)
+       }
+       static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
+         const At = mt.Black();
+         return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At), At
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L503-L504` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L290-L291) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       static Red() {
+         return new mt(1, 0, 0)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L506-L507` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L293-L294) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       static Green() {
+         return new mt(0, 1, 0)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L509-L510` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L296-L297) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L509-L510)

```diff
-       constructor(PP, JP, RP, AP) {
-         super(PP, JP, RP), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = AP
+       static Blue() {
+         return new mt(0, 0, 1)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L512-L513` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L299-L300) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L512-L513)

```diff
-       setRenderTarget(PP) {
-         this._renderTarget = PP
+       static Black() {
+         return new mt(0, 0, 0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L515-L516` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L302-L303) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L515-L516)

```diff
-       setRenderTargetDepth(PP) {
-         this._renderTargetDepth = PP
+       static get BlackReadOnly() {
+         return mt._BlackReadOnly
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L518-L522` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L305-L306) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L518-L522)

```diff
-       addDependencies(PP) {
-         if (void 0 !== PP)
-           if (Array.isArray(PP))
-             for (const JP of PP) this._dependencies.add(JP);
-           else this._dependencies.add(PP)
+       static White() {
+         return new mt(1, 1, 1)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L524-L531` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L308-L309) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L524-L531)

```diff
-       collectDependencies(PP) {
-         const JP = this._dependencies.keys();
-         for (let RP = JP.next(); !0 !== RP.done; RP = JP.next()) PP.add(RP.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const RP of this._renderTarget) void 0 !== RP && PP.add(RP);
-           else PP.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && PP.add(this._renderTargetDepth)
+       static Purple() {
+         return new mt(.5, 0, .5)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L533-L536` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L311-L312) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(PP) {
-         const JP = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (JP)
-           for (const RP of PP) JP.setLayerAndFaceIndex(RP.targetIndex, RP.layerIndex, RP.faceIndex)
+       static Magenta() {
+         return new mt(1, 0, 1)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L538-L539` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L314-L315) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       static Yellow() {
+         return new mt(1, 1, 0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L541-L542` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L317-L318) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       static Gray() {
+         return new mt(.5, .5, .5)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L544-L546` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L320-L321) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L544-L546)

```diff
-       _isValid() {
-         const PP = super._isValid();
-         return PP || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       static Teal() {
+         return new mt(0, 1, 1)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L548-L549` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L323-L324) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       static Random() {
+         return new mt(Math.random(), Math.random(), Math.random())
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L552` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L327) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L552)

```diff
-     var nP = RP(40997);
+     mt._V8PerformanceHack = new mt(.5, .5, .5), mt._BlackReadOnly = mt.Black();
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L554-L555` → after: `L329-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L329-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L329-L334) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L554-L555)

```diff
-       get name() {
-         return this._name
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this.r = tt, this.g = pt, this.b = ht, this.a = Lt
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L557-L558` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L336-L337) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L557-L558)

```diff
-       set name(PP) {
-         this._name = PP
+       bUt() {
+         return [this.r, this.g, this.b, this.a]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L560-L561` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L339-L341) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       toArray(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, tt[pt + 3] = this.a, this
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L563-L564` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L343-L345) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L563-L564)

```diff
-       set disabled(PP) {
-         this._disabled = PP
+       Gm(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.r = tt[pt], this.g = tt[pt + 1], this.b = tt[pt + 2], this.a = tt[pt + 3], this
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L566-L567` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L347-L348) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       equals(tt) {
+         return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b && this.a === tt.a
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L569-L570` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L350-L351) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       add(tt) {
+         return new Tt(this.r + tt.r, this.g + tt.g, this.b + tt.b, this.a + tt.a)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L572-L632` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L353-L354) · [Before (L572-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L572-L632)

```diff
-       getClassName() {
-         return "FrameGraphTask"
-       }
-       initAsync() {
-         return Promise.resolve()
-       }
-       isReady() {
-         return !0
-       }
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
-       }
-       constructor(PP, JP) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new nP.b, this.onBeforeTaskExecute = new nP.b, this.onAfterTaskExecute = new nP.b, this.name = PP, this._frameGraph = JP, this._reset()
-       }
-       _reset() {
- ... (45 more removed lines; see GitHub link above)
+       addToRef(tt, pt) {
+         return pt.r = this.r + tt.r, pt.g = this.g + tt.g, pt.b = this.b + tt.b, pt.a = this.a + tt.a, pt
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L634-L651` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L356-L357) · [Before (L634-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L634-L651)

```diff
-       _execute() {
-         const PP = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const JP of PP) JP._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
-         }
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const PP of this._passes) PP._initialize();
-           for (const PP of this._passesDisabled) PP._initialize()
-         } finally {
- ... (2 more removed lines; see GitHub link above)
+       addInPlace(tt) {
+         return this.r += tt.r, this.g += tt.g, this.b += tt.b, this.a += tt.a, this
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L653-L658` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L359-L360) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L653-L658)

```diff
-       _checkSameRenderTarget(PP, JP) {
-         if (null === PP || null === JP) return PP === JP;
-         if (PP.length !== JP.length) return !1;
-         for (let RP = 0; RP < PP.length; RP++)
-           if (PP[RP] !== JP[RP]) return !1;
-         return !0
+       addInPlaceFromFloats(tt, pt, ht, Lt) {
+         return this.r += tt, this.g += pt, this.b += ht, this.a += Lt, this
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L660-L663` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L362-L363) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L660-L663)

```diff
-     }
-     class TP extends DP {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       subtract(tt) {
+         return new Tt(this.r - tt.r, this.g - tt.g, this.b - tt.b, this.a - tt.a)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L665-L666` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L365-L366) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L665-L666)

```diff
-       set alphaMode(PP) {
-         this.postProcess.alphaMode = PP
+       subtractToRef(tt, pt) {
+         return pt.r = this.r - tt.r, pt.g = this.g - tt.g, pt.b = this.b - tt.b, pt.a = this.a - tt.a, pt
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L668-L669` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L368-L369) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       Ikt(tt) {
+         return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this.a -= tt.a, this
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L671-L672` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L371-L372) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L671-L672)

```diff
-       constructor(PP, JP, RP) {
-         super(PP, JP), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = RP, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       subtractFromFloats(tt, pt, ht, Lt) {
+         return new Tt(this.r - tt, this.g - pt, this.b - ht, this.a - Lt)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L674-L675` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L374-L375) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       subtractFromFloatsToRef(tt, pt, ht, Lt, Rt) {
+         return Rt.r = this.r - tt, Rt.g = this.g - pt, Rt.b = this.b - ht, Rt.a = this.a - Lt, Rt
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L678` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L377-L381) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L677-L678)

```diff
-       getClassName() {
-         return "FrameGraphPostProcessTask"
+       scale(tt) {
+         return new Tt(this.r * tt, this.g * tt, this.b * tt, this.a * tt)
+       }
+       scaleInPlace(tt) {
+         return this.r *= tt, this.g *= tt, this.b *= tt, this.a *= tt, this
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L680-L682` → after: `L383-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L383-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L383-L391) · [Before (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L680-L682)

```diff
-       record() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           JP = arguments.length > 1 ? arguments[1] : void 0,
+       scaleToRef(tt, pt) {
+         return pt.r = this.r * tt, pt.g = this.g * tt, pt.b = this.b * tt, pt.a = this.a * tt, pt
+       }
+       scaleAndAddToRef(tt, pt) {
+         return pt.r += this.r * tt, pt.g += this.g * tt, pt.b += this.b * tt, pt.a += this.a * tt, pt
+       }
+       clampToRef() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L684-L703` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L393) · [Before (L684-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L684-L703)

```diff
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const AP = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (AP && (AP.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, AP), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const PP = this._frameGraph.textureManager.getTextureAbsoluteDimensions(AP);
-           this._sourceWidth = PP.width, this._sourceHeight = PP.height
-         }
-         const fP = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = fP.size.width, this._outputHeight = fP.size.height;
-         const sP = this._frameGraph.addRenderPass(this.name);
-         if (sP.depthReadOnly = this.depthReadOnly, sP.stencilReadOnly = this.stencilReadOnly, sP.addDependencies(this.sourceTexture), sP.setRenderTarget(this.outputTexture), sP.setRenderTargetDepth(this.depthAttachmentTexture), sP.setExecuteFunc((PP => {
-             PP.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && PP.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), JP?.(PP), this.viewport && PP.setViewport(this.viewport), PP.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && PP.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), RP?.(PP), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), PP.restoreDefaultFramebuffer(), PP.popDebugGroup()
-           })), !PP) {
-           const PP = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           PP.depthReadOnly = this.depthReadOnly, PP.stencilReadOnly = this.stencilReadOnly, PP.addDependencies(this.sourceTexture), PP.setRenderTarget(this.outputTexture), PP.setRenderTargetDepth(this.depthAttachmentTexture), PP.setExecuteFunc((PP => {
- ... (4 more removed lines; see GitHub link above)
+         return ht.r = (0, At.Clamp)(this.r, tt, pt), ht.g = (0, At.Clamp)(this.g, tt, pt), ht.b = (0, At.Clamp)(this.b, tt, pt), ht.a = (0, At.Clamp)(this.a, tt, pt), ht
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L705-L706` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L395-L396) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       multiply(tt) {
+         return new Tt(this.r * tt.r, this.g * tt.g, this.b * tt.b, this.a * tt.a)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L708-L711` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L398-L399) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L708-L711)

```diff
-     }
-     class hP extends TP {
-       constructor(PP, JP, RP) {
-         super(PP, JP, RP || new IP(PP, JP.engine))
+       multiplyToRef(tt, pt) {
+         return pt.r = this.r * tt.r, pt.g = this.g * tt.g, pt.b = this.b * tt.b, pt.a = this.a * tt.a, pt
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L713-L714` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L401-L402) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       multiplyInPlace(tt) {
+         return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this.a *= tt.a, this
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L716-L721` → after: `L404-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L404-L405) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L716-L721)

```diff
-       record() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           JP = arguments.length > 1 ? arguments[1] : void 0,
-           RP = arguments.length > 2 ? arguments[2] : void 0;
-         const AP = super.record(PP, JP, RP);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, AP
+       multiplyByFloats(tt, pt, ht, Lt) {
+         return new Tt(this.r * tt, this.g * pt, this.b * ht, this.a * Lt)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L723-L727` → after: `L407-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L407-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L407-L457) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L723-L727)

```diff
-     }
-     var aP = RP(57879);
-     class YP extends TP {
-       constructor(PP, JP, RP) {
-         super(PP, JP, RP || new aP.d(PP, JP.engine))
+       divide(tt) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideToRef(tt, pt) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       divideInPlace(tt) {
+         throw new ReferenceError("Can not divide a color")
+       }
+       minimizeInPlace(tt) {
+         return this.r = Math.min(this.r, tt.r), this.g = Math.min(this.g, tt.g), this.b = Math.min(this.b, tt.b), this.a = Math.min(this.a, tt.a), this
+       }
+       maximizeInPlace(tt) {
+         return this.r = Math.max(this.r, tt.r), this.g = Math.max(this.g, tt.g), this.b = Math.max(this.b, tt.b), this.a = Math.max(this.a, tt.a), this
+       }
+       minimizeInPlaceFromFloats(tt, pt, ht, Lt) {
+ ... (35 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L730` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L460) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L730)

```diff
-         return "FrameGraphPassTask"
+         return "Color4"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L732-L744` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L462-L464) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L732-L744)

```diff
-     }
-     var iP = RP(44646),
-       WP = RP(44722),
-       mP = RP(44677),
-       OP = RP(44805),
-       rP = RP(41088);
-     class XP {
-       getRenderCamera(PP) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let JP;
-           return JP = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, PP && JP && JP.isRigCamera ? JP.rigParent : JP
-         }
+       getHashCode() {
+         let tt = 255 * this.r | 0;
+         return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt = 397 * tt ^ 255 * this.a, tt
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L746-L813` → after: `L466-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L466-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L466-L537) · [Before (L746-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L746-L813)

```diff
-       setRenderCamera(PP) {
-         this._renderCamera = PP
-       }
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new OP.c("shared gizmo light", new wP.s(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = rP.c.Gray()), this._sharedGizmoLight
-       }
-       static get DefaultUtilityLayer() {
-         return null == XP._DefaultUtilityLayer ? XP._CreateDefaultUtilityLayerFromScene(lP.b.LastCreatedScene) : XP._DefaultUtilityLayer
-       }
-       static _CreateDefaultUtilityLayerFromScene(PP) {
-         return XP._DefaultUtilityLayer = new XP(PP), XP._DefaultUtilityLayer.originalScene.PU.addOnce((() => {
-           XP._DefaultUtilityLayer = null
-         })), XP._DefaultUtilityLayer
-       }
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == XP._DefaultKeepDepthUtilityLayer ? XP._CreateDefaultKeepUtilityLayerFromScene(lP.b.LastCreatedScene) : XP._DefaultKeepDepthUtilityLayer
- ... (52 more removed lines; see GitHub link above)
+       clone() {
+         return (new Tt).Jw(this)
+       }
+       Jw(tt) {
+         return this.r = tt.r, this.g = tt.g, this.b = tt.b, this.a = tt.a, this
+       }
+       MLt(tt, pt, ht, Lt) {
+         return this.r = tt, this.g = pt, this.b = ht, this.a = Lt, this
+       }
+       set(tt, pt, ht, Lt) {
+         return this.MLt(tt, pt, ht, Lt)
+       }
+       Eht(tt) {
+         return this.r = this.g = this.b = this.a = tt, this
+       }
+       toHexString() {
+ ... (56 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L815-L816` → after: `L539-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L539-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L539-L550) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.PU.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       static FromColor3(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return new Tt(tt.r, tt.g, tt.b, pt)
+       }
+       static FromArray(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new Tt(tt[pt], tt[pt + 1], tt[pt + 2], tt[pt + 3])
+       }
+       static FromArrayToRef(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           ht = arguments.length > 2 ? arguments[2] : void 0;
+         ht.r = tt[pt], ht.g = tt[pt + 1], ht.b = tt[pt + 2], ht.a = tt[pt + 3]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L818-L819` → after: `L552-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L552-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L552-L564) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       static FromInts(tt, pt, ht, Lt) {
+         return new Tt(tt / 255, pt / 255, ht / 255, Lt / 255)
+       }
+       static CheckColors4(tt, pt) {
+         if (tt.length === 3 * pt) {
+           const pt = [];
+           for (let ht = 0; ht < tt.length; ht += 3) {
+             const Lt = ht / 3 * 4;
+             pt[Lt] = tt[ht], pt[Lt + 1] = tt[ht + 1], pt[Lt + 2] = tt[ht + 2], pt[Lt + 3] = 1
+           }
+           return pt
+         }
+         return tt
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L822-L845` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L567-L570) · [Before (L822-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L822-L845)

```diff
-     XP._DefaultUtilityLayer = null, XP._DefaultKeepDepthUtilityLayer = null;
-     const oP = {
-       FindMainCamera: function(PP) {
-         return PP.findMainCamera()
-       },
-       FindMainObjectRenderer: function(PP) {
-         return PP.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(PP) {
-         let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const RP = PP.Rp,
-           AP = new XP(RP, JP, !0);
-         AP.utilityLayerScene.activeCamera = RP.activeCamera;
-         let fP = oP.FindMainCamera(RP.frameGraph);
-         !fP && RP.cameras.length > 0 && (fP = RP.cameras[0]), fP && (AP.setRenderCamera(fP), AP.utilityLayerScene.activeCamera = fP);
-         const sP = RP.onAfterRenderObservable.add((() => {
- ... (8 more removed lines; see GitHub link above)
+     Tt._V8PerformanceHack = new Tt(.5, .5, .5, .5);
+     class Ot {}
+     Ot.Color3 = (0, Lt.c)(3, mt.Black), Ot.Color4 = (0, Lt.c)(3, (() => new Tt(0, 0, 0, 0)));
+     let rt = !1;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L847-L886` → after: `L572-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L572-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L572-L587) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L847-L886)

```diff
-     function cP(PP, JP, RP, AP) {
-       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         SP = arguments.length > 6 ? arguments[6] : void 0,
-         GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: wP,
-         width: IP
-       } = KP(PP, JP, RP);
-       if (!wP || !IP) return void jP.e.Error("Invalid 'size' parameter !");
-       const gP = JP.YM();
-       let yP = gP.activeCamera !== JP;
-       if (gP.frameGraph) {
-         const PP = oP.FindMainObjectRenderer(gP.frameGraph);
-         PP && (yP = PP.camera !== JP)
- ... (24 more removed lines; see GitHub link above)
+     function ft() {
+       rt || (rt = !0, Object.defineProperties(mt.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(Tt.prototype, {
+         dimension: {
+           value: [4]
+         },
+         rank: {
+           value: 1
+         }
+       }), (0, bt.e)("BABYLON.Color3", mt), (0, bt.e)("BABYLON.Color4", Tt))
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L888-L898` → after: `L589-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L589-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L589-L603) · [Before (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L888-L898)

```diff
-     async function FP(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         fP = arguments.length > 4 ? arguments[4] : void 0,
-         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       return await new Promise(((lP, wP) => {
-         cP(PP, JP, RP, (PP => {
-           "undefined" !== typeof PP ? lP(PP) : wP(new Error("Data is undefined"))
-         }), AP, GP, fP, sP, SP)
-       }))
+   },
+   41232: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At,
+       e: () => Lt,
+       i: () => Rt
+     });
+     const Lt = 1 / 2.2,
+       Rt = 2.2;
+     Math.sqrt(5);
+     let At = .001
+   },
+   41267: (tt, pt, ht) => {
+     function Lt(tt) {
+       return parseInt(tt.toString().replace(/\W/g, ""))
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L900-L911` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L605-L608) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L900-L911)

```diff
-     async function kP(PP, JP, RP, AP) {
-       let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         sP = arguments.length > 5 ? arguments[5] : void 0,
-         SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       return await new Promise((GP => {
-         cP(PP, JP, {
-           width: RP,
-           height: AP
-         }, (() => {
-           GP()
-         }), fP, !0, sP, SP)
-       }))
+ 
+     function Rt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(tt - pt) <= ht
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L914-L986` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L611-L613) · [Before (L914-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L914-L986)

```diff
-     function qP(PP, JP, sP, SP) {
-       let GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         lP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         wP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         IP = arguments.length > 7 ? arguments[7] : void 0,
-         vP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         xP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         LP = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         HP = arguments.length > 11 ? arguments[11] : void 0,
-         ZP = arguments.length > 12 ? arguments[12] : void 0,
-         nP = arguments.length > 13 ? arguments[13] : void 0,
-         DP = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         TP = arguments.length > 15 ? arguments[15] : void 0;
-       const hP = JP.YM();
-       if (hP.frameGraph) return void dP(hP.frameGraph, JP, sP, GP, lP, wP, IP, HP, nP, !SP).then((PP => {
-         SP && SP(PP)
- ... (57 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return tt < pt - Lt || tt > ht + Lt
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L988-L1003` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L615-L617) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L988-L1003)

```diff
-     async function eP(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         SP = arguments.length > 6 ? arguments[6] : void 0,
-         GP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         lP = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         wP = !(arguments.length > 9 && void 0 !== arguments[9]) || arguments[9],
-         IP = arguments.length > 10 ? arguments[10] : void 0,
-         gP = arguments.length > 11 ? arguments[11] : void 0,
-         jP = arguments.length > 12 ? arguments[12] : void 0;
-       return await new Promise(((vP, yP) => {
-         qP(PP, JP, RP, (PP => {
-           "undefined" !== typeof PP ? vP(PP) : yP(new Error("Data is undefined"))
-         }), AP, fP, sP, SP, GP, lP, wP, IP, gP, jP)
-       }))
+ 
+     function bt(tt, pt) {
+       return tt === pt ? tt : Math.random() * (pt - tt) + tt
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1005-L1092` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L619-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L619-L621) · [Before (L1005-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L1005-L1092)

```diff
-     async function dP(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
-         fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         sP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         SP = arguments.length > 6 ? arguments[6] : void 0,
-         GP = arguments.length > 7 ? arguments[7] : void 0,
-         lP = arguments.length > 8 ? arguments[8] : void 0,
-         wP = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         IP = arguments.length > 10 ? arguments[10] : void 0;
-       const gP = PP.engine,
-         jP = PP.textureManager,
-         {
-           height: vP,
-           width: zP,
-           finalWidth: pP,
-           finalHeight: LP
- ... (72 more removed lines; see GitHub link above)
+ 
+     function Ut(tt, pt, ht) {
+       return tt + (pt - tt) * ht
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1096-L1108` → after: `L625-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L625-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L625-L784) · [Before (L1096-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L1096-L1108)

```diff
-       let AP = 0,
-         fP = 0,
-         sP = 0,
-         SP = 0;
-       if ("object" === typeof RP) {
-         const GP = RP.precision ? Math.abs(RP.precision) : 1;
-         RP.width && RP.height ? (AP = RP.height * GP, fP = RP.width * GP) : RP.width && !RP.height ? (fP = RP.width * GP, AP = Math.round(fP / PP.getAspectRatio(JP))) : RP.height && !RP.width ? (AP = RP.height * GP, fP = Math.round(AP * PP.getAspectRatio(JP))) : (fP = Math.round( … [truncated]
-       } else isNaN(RP) || (AP = RP, fP = RP, sP = RP, SP = RP);
-       return fP && (fP = Math.floor(fP)), AP && (AP = Math.floor(AP)), sP && (sP = Math.floor(sP)), SP && (SP = Math.floor(SP)), {
-         height: 0 | AP,
-         width: 0 | fP,
-         finalWidth: 0 | sP,
-         finalHeight: 0 | SP
+       let Lt = Kt(pt - tt, 360);
+       return Lt > 180 && (Lt -= 360), tt + Lt * Tt(ht)
+     }
+ 
+     function et(tt, pt, ht) {
+       let Lt;
+       return Lt = tt != pt ? Tt((ht - tt) / (pt - tt)) : 0, Lt
+     }
+ 
+     function kt(tt, pt, ht, Lt, Rt) {
+       const At = Rt * Rt,
+         bt = Rt * At;
+       return tt * (2 * bt - 3 * At + 1) + ht * (-2 * bt + 3 * At) + pt * (bt - 2 * At + Rt) + Lt * (bt - At)
+     }
+ 
+     function mt(tt, pt, ht, Lt, Rt) {
+ ... (144 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1111-L1119` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L787-L793) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L1111-L1119)

```diff
-     const BP = {
-       CreateScreenshot: cP,
-       CreateScreenshotAsync: FP,
-       CreateScreenshotWithResizeAsync: kP,
-       CreateScreenshotUsingRenderTarget: qP,
-       CreateScreenshotUsingRenderTargetAsync: eP,
-       CreateScreenshotForFrameGraphAsync: dP
-     };
-     let QP = !1;
+   },
+   41278: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At,
+       e: () => Rt
+     });
+     const Lt = {};
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1121-L1124` → after: `L795-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L795-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/305.js#L795-L800) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/305.js#L1121-L1124)

```diff
-     function CP() {
-       if (QP) return;
-       QP = !0;
-       vP.e.CreateScreenshot = cP, vP.e.CreateScreenshotAsync = FP, vP.e.CreateScreenshotUsingRenderTarget = qP, vP.e.CreateScreenshotUsingRenderTargetAsync = eP
+     function Rt(tt, pt) {
+       Lt[tt] = pt
+     }
+ 
+     function At(tt) {
+       return Lt[tt]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   41681: (PP, JP, RP) => {
+   41251: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L49` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L19) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L49)

```diff
-     var AP = RP(41688);
-     class fP {
-       static GetPlanes(PP) {
-         const JP = [];
-         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
-         return fP.GetPlanesToRef(PP, JP), JP
-       }
-       static GetNearPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
-       }
-       static GetFarPlaneToRef(PP, JP) {
-         const RP = PP.m;
-         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
-       }
-       static GetLeftPlaneToRef(PP, JP) {
- ... (26 more removed lines; see GitHub link above)
+     var Lt = ht(41258);
+     class Rt {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     Rt.Instances = [], Rt.OnEnginesDisposedObservable = new Lt.c, Rt._LastCreatedScene = null, Rt.UseFallbackTexture = !0, Rt.FallbackTexture = ""
+   },
+   42956: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L53-L138` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L23) · [Before (L53-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L53-L138)

```diff
-     var AP = RP(40968);
-     class fP {
-       constructor(PP, JP, RP, fP) {
-         this.normal = new AP.s(PP, JP, RP), this.d = fP
-       }
-       sGP() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let PP = this.normal.getHashCode();
- ... (70 more removed lines; see GitHub link above)
+     var Lt = ht(42964);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L171` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L56) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L171)

```diff
-             AP.e.Warn(lP.message)
+             Lt.c.Warn(Gt.message)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L177` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L62) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L177)

```diff
-   41835: (PP, JP, RP) => {
+   42119: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L181` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L66) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L181)

```diff
-         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L188-L190` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L73-L75) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L188-L190)

```diff
-   42702: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP
+   42964: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L211` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L96) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L211)

```diff
-         const JP = PP => PP < 10 ? "0" + PP : "" + PP,
+         const pt = tt => tt < 10 ? "0" + tt : "" + tt,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L226` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/306.js#L111) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/306.js#L226)

```diff
-         const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
+         const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/307.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/307.js#L2)

```diff
- export const ids = [306, 307];
+ export const ids = [307];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L7) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L11)

```diff
-   68234: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       RegisterShaderMaterial: () => AP.c,
-       ShaderMaterial: () => AP.s,
-       ShaderMaterialCreateFromSnippetAsync: () => AP.f,
-       ShaderMaterialParse: () => AP.q,
-       ShaderMaterialParseFromFileAsync: () => AP.i,
-       ShaderMaterialParseFromSnippetAsync: () => AP.m
+   41327: (tt, pt, ht) => {
+     ht.d(pt, {
+       Color3: () => Lt.c,
+       d: () => Lt.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L13-L269` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/307.js#L9-L10) · [Before (L13-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/307.js#L13-L269)

```diff
-     var AP = RP(45017);
-     (0, AP.c)()
-   },
-   41681: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP
-     });
-     var AP = RP(41688);
-     class fP {
-       static GetPlanes(PP) {
-         const JP = [];
-         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
-         return fP.GetPlanesToRef(PP, JP), JP
-       }
-       static GetNearPlaneToRef(PP, JP) {
-         const RP = PP.m;
- ... (241 more removed lines; see GitHub link above)
+     var Lt = ht(41329);
+     (0, Lt.g)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L40) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   45343: (PP, JP, RP) => {
+   68422: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       DEVTOOLS_SHADERS: () => At,
+       registerDevtoolsShader: () => bt
+     });
+     var Lt = ht(44701),
+       Rt = ht(41342);
+     const At = {
+       devtoolsNormal: function(tt) {
+         return {
+           vertex: `\n\t\t\t${(0,Rt.d)(tt,"position","vec3")}\n\t\t\t${(0,Rt.d)(tt,"normal","vec3")}\n\t\t\t${(0,Rt.ub)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,Rt.ub)(tt,"world","mat4")}\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.Eb)(tt,`\n\t\t\t\t${ … [truncated]
+           fragment: `\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.I)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,Rt.s)(tt,"vec3","normalColor",`abs(${(0,Rt.L)(tt,"vNormal")})`)}\n\t\t\t\t${(0,Rt.C)(tt)} = ${(0,Rt.h)(tt,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+         }
+       },
+       devtoolsWhite: function(tt) {
+         return {
+ ... (21 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L7` → after: `L58-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L58-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/308.js#L58-L78) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/308.js#L7)

```diff
-       g: () => sP
+       cb: () => Bt,
+       d: () => ft,
+       db: () => Yt,
+       f: () => Mt,
+       fb: () => yt,
+       g: () => qt,
+       h: () => Gt,
+       i: () => gt,
+       jb: () => wt,
+       kb: () => vt,
+       m: () => Ft,
+       n: () => Tt,
+       o: () => Ot,
+       ob: () => Qt,
+       p: () => mt,
+       s: () => kt,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L19` → after: `L80-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L80-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/308.js#L80-L262) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L19)

```diff
-     var AP = RP(2780),
-       fP = RP(779);
- 
-     function sP(PP, JP) {
-       return null !== PP.gameSource && (0, AP.l)(JP, PP.gameSource)
-     }
- 
-     function SP(PP, JP) {
-       if (null === PP.gameSource || "" === PP.gameSource || null === JP) return !0;
-       const RP = (0, fP.o)(JP) ? (0, fP.u)(JP) : null;
-       return null !== RP && sP(PP, RP)
+     const Lt = {
+       GLSL: 0,
+       WGSL: 1
+     };
+ 
+     function Rt(tt) {
+       return tt === Lt.WGSL
+     }
+ 
+     function At(tt, pt, ht) {
+       return Rt(tt) ? ht : pt
+     }
+     const bt = new Map([
+       ["int", "i32"],
+       ["float", "f32"],
+       ["vec2", "vec2f"],
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L22` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/308.js#L265) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/308.js#L22)

```diff
-   45314: (PP, JP, RP) => {
+   44701: (tt, pt, ht) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L148-L900` → after: `L270-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L270-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/308.js#L270-L280) · [Before (L148-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/308.js#L148-L900)

```diff
-       constructor(PP, JP) {
-         var RP, SP, GP, lP;
-         let wP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = PP, this.onFailure = JP, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-           (0, sP.r)(this, PP)
-         }, this.fetchFile = null !== (GP = wP.fetchFile) && void 0 !== GP ? GP : PP => (0, AP.i)(PP), this.greyscaleArmour = null !== (lP = wP.greyscaleArmour) && void 0 !== lP ? lP : fP.d
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
-       glbWritten(PP, JP) {
-         this.glbWrittenImages.set(PP, TP(JP))
-       }
- ... (737 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
+       }
+     }
+     Lt.ShadersRepository = "src/Shaders/", Lt.ShadersStore = {}, Lt.IncludesShadersStore = {}, Lt.ShadersRepositoryWGSL = "src/ShadersWGSL/", Lt.ShadersStoreWGSL = {}, Lt.IncludesShadersStoreWGSL = {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   42461: (PP, JP, RP) => {
+   45848: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6-L16542` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L12) · [Before (L6-L16542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L16542)

```diff
-       e: () => lP,
-       f: () => SP,
-       i: () => GP,
-       k: () => wP,
-       m: () => gP,
-       o: () => jP,
-       r: () => IP
-     });
-     const AP = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       fP = [0, 1, 2, 0, 2, 3],
-       sP = [4, 5];
- 
-     function SP(PP, JP, RP, AP, fP) {
-       for (let SP = 0; SP < 6; SP++) sP.includes(SP) === fP && vP(PP, JP, RP, AP, SP)
-     }
- 
- ... (16521 more removed lines; see GitHub link above)
+       noaDevTools: () => mt
+     });
+     var Lt = ht(41615),
+       Rt = ht(41595),
+       At = ht(3028),
+       bt = ht(2169),
+       Ut = ht(45648);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16545-L16579` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L15-L36) · [Before (L16545-L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16545-L16579)

```diff
-       return iR("reactor", PP) && !zx(PP) && (PP.startsWith("Reactor Glass") || PP.startsWith("Reactor Port"))
-     }
-     const xx = "baf2Goal";
-     class Lx {
-       constructor() {
-         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [xf.m.subscribe("setDirectionArrow", (PP => {
-           let {
-             id: JP,
-             position: RP
-           } = PP;
-           JP === xx && (this.goal = RP, this.checkedAt = -1 / 0)
-         })), xf.m.subscribe("clearDirectionArrow", (PP => {
-           let {
-             id: JP
-           } = PP;
-           null !== JP && JP !== xx || (this.goal = null, this.open = null)
- ... (19 more removed lines; see GitHub link above)
+       const {
+         Wm: pt
+       } = tt, ht = pt.engine, Lt = {
+         width: ht.getRenderWidth(),
+         height: ht.getRenderHeight()
+       };
+       return {
+         canvas: ht.getRenderingCanvas(),
+         maxTextureSize: ht.getCaps().maxTextureSize,
+         lm: () => !tt.um,
+         resize: (tt, pt) => {
+           ht.setSize(tt, pt)
+         },
+         restoreSize: () => {
+           ht.setSize(Lt.width, Lt.height), pt.resize()
+         },
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16775` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L41) · [Before (L16775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16775)

```diff
-     const Zx = "Baf2ArrowText";
+     var et = ht(37269);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16778-L16779` → after: `L44-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L44-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L44-L229) · [Before (L16778-L16779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16778-L16779)

```diff
-       const RP = PP.rows.find((PP => PP.current));
-       return mP(PP.tutorial) && null !== RP && void 0 !== RP && RP.item && mf(RP) && aP(RP.item).includes(JP) ? RP.item : null
+       let {
+         width: et,
+         height: kt,
+         colouring: mt
+       } = pt;
+       const Tt = "normals" === mt,
+         Ot = "depth" === mt;
+       return new Promise((pt => {
+         try {
+           const rt = (0, At.d)();
+           if (rt.Wm.ff) return "screenshot" !== tt || null !== mt ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void pt()) : void(0, Ut.c)(Gt(rt), et, kt).finally(pt);
+           const ft = rt.Wm.engine,
+             Kt = rt.Wm.bJ(),
+             it = et,
+             qt = kt;
+           Promise.all([Promise.all([ht.e(328), ht.e(329), ht.e(306)]).then((() => ht(68398))), Promise.all([ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(326), ht.e(330), ht.e(333), ht.e(677), ht.e(310)]).then((() => ht(68400))), Promise.all([ht.e(305), ht.e(304), ht.e(328), h … [truncated]
+ ... (170 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16782-L16783` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L232-L233) · [Before (L16782-L16783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16782-L16783)

```diff
-       constructor(PP) {
-         this.select = PP, this.picks = new Map
+       constructor() {
+         this.tools = et.ALL_DEV_TOOLS
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16785-L16787` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L235-L236) · [Before (L16785-L16787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16785-L16787)

```diff
-       open(PP, JP, RP) {
-         const AP = nx(JP, PP);
-         null !== AP && this.pv(PP, AP, RP)
+       downloadScene(tt, pt) {
+         return kt(tt, pt)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16789-L16797` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L238-L242) · [Before (L16789-L16797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16789-L16797)

```diff
-       follow(PP, JP) {
-         if (GP())
-           for (const [RP, {
-               item: AP,
-               had: fP
-             }] of this.picks) {
-             const sP = nx(PP, RP);
-             sP !== AP && (null !== sP && JP(AP) > fP ? this.pv(RP, sP, JP) : this.picks.delete(RP))
-           } else this.picks.clear()
+       async setAmbientLightIntensity(tt) {
+         const {
+           Color3: pt
+         } = await Promise.all([ht.e(305), ht.e(307)]).then((() => ht(41327)));
+         (0, At.d)().Wm.bJ().ambientColor = pt.FromArray([tt, tt, tt])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16799-L16800` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L244-L247) · [Before (L16799-L16800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16799-L16800)

```diff
-       clear() {
-         this.picks.clear()
+       capturePhoto(tt, pt, ht) {
+         return function(tt, pt, ht, Lt) {
+           return (0, Ut.b)(Gt(tt), pt, ht, Lt)
+         }((0, At.d)(), tt, pt, ht)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16802-L16806` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L249-L250) · [Before (L16802-L16806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16802-L16806)

```diff
-       pv(PP, JP, RP) {
-         this.picks.set(PP, {
-           item: JP,
-           had: RP(JP)
-         }), this.select(PP, JP)
+       snapshotNextFrame() {
+         return (0, Ut.g)(Gt((0, At.d)()))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16808` → after: `L252-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L252-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L252-L331) · [Before (L16808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16808)

```diff
-     }(Lf.p);
+     }
+   },
+   45648: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       c: () => et,
+       g: () => Gt
+     });
+     var Lt = ht(2187);
+     const Rt = 33177600,
+       At = 3e4;
+     let bt = !1;
+ 
+     function Ut(tt, pt, ht) {
+       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const {
+ ... (64 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16811-L16814` → after: `L334-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L334-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L334-L349) · [Before (L16811-L16814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16811-L16814)

```diff
-       return JP => {
-         let RP = 0;
-         for (const AP of PP.getInventoryItems())(null === AP || void 0 === AP ? void 0 : AP.name) === JP && (RP += null === AP.amount ? 1 : Math.max(AP.amount, 0));
-         return RP
+       return tt.lm() ? new Promise(((pt, ht) => {
+         let Lt;
+         const Rt = tt.onFrameDrawn((() => {
+           Rt(), clearTimeout(Lt), createImageBitmap(tt.canvas).then(pt, ht)
+         }));
+         Lt = setTimeout((() => {
+           Rt(), ht(new Error("No frame was drawn to take"))
+         }), At)
+       })) : Promise.reject(new Error("No game is drawing"))
+     }
+     async function et(tt, pt, ht) {
+       try {
+         const Rt = await Ut(tt, pt, ht);
+         (0, Lt.b)(Rt.blob, `bloxd-screenshot-${Rt.width}x${Rt.height}-${Date.now()}.png`)
+       } catch (Rt) {
+         console.error("Error taking screenshot:", Rt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16818-L16819` → after: `L363-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L363-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L363-L367) · [Before (L16818-L16819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16818-L16819)

```diff
-     function hx(PP, JP, RP, AP) {
-       PP.getClientOption(JP, "canCraft") && "inventory" !== ff.e.get("openInGameMenuName") && (Dx.open(RP, AP.get(), Tx(PP)), xf.m.lg("toggleMenu", `inventory|${RP}`))
+     function bt(tt, pt) {
+       const ht = tt;
+       ht._noaFaceGroups = null !== pt && void 0 !== pt ? pt : null, ht._noaFaceEpoch = -1, ht._noaFaceMask = -1, ht._noaFaceCount = -1, ht._noaFaceMaterial = null;
+       const Lt = tt.FX;
+       Lt && 1 === Lt.length && (Lt[0].indexStart = 0, Lt[0].indexCount = tt.getTotalIndices())
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16824-L16834` → after: `L370-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L370-L375) · [Before (L16824-L16834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16824-L16834)

```diff
-     function ix(PP) {
-       const JP = (0, Gs.d)();
-       PP === ax && JP === Yx || (ax = PP, Yx = JP, (0, Lf.r)(function(PP, JP) {
-         const RP = new Map;
-         for (let AP = PP + 1; AP <= fP.length; AP++) {
-           const fP = Ws(AP, PP, JP);
-           if (fP)
-             for (const JP of xP(AP).unlocks) RP.set(JP, {
-               ...fP,
-               stepsAway: AP - PP
-             })
+     function Ut(tt, pt) {
+       if (pt) {
+         At++;
+         for (const pt of tt) {
+           const tt = pt._noaFaceGroups;
+           tt && bt(pt, tt)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16836-L16843` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L377) · [Before (L16836-L16843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16836-L16843)

```diff
-         return RP
-       }(PP, JP)))
-     }
- 
-     function Wx() {
-       return (0, Lf.w)(is(Object.keys(hP), Ds)), () => {
-         (0, Lf.w)([])
-       }
+       } else At = Math.max(0, At - 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16847-L16883` → after: `L381-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L381-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L381-L386) · [Before (L16847-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16847-L16883)

```diff
-       var AP, fP;
-       const sP = PP.getTargetedBlock();
-       if (!sP || ! function(PP, JP, RP) {
-           if ("Chest" !== JP) return !1;
-           const AP = PP.split("|")[0];
-           if (!uJ(AP) || 0 === TJ[AP].outputSlots.length) return !1;
-           const fP = Uz(PP);
-           return RP[0] === fP[0] && RP[1] === fP[1] && RP[2] === fP[2]
-         }(RP, null === (AP = PP.hsP(JP)) || void 0 === AP ? void 0 : AP.name, sP.normal)) return !1;
-       const [SP, GP, lP] = sP.np, wP = PP.getBlockId(SP, GP, lP);
-       return 0 === wP || !0 === (null === (fP = iP.f[wP]) || void 0 === fP ? void 0 : fP.canBePlacedOver)
-     }
-     var Ox = RP(40004);
-     const rx = new Set(sR.d);
-     class Xx {
-       constructor(PP) {
- ... (21 more removed lines; see GitHub link above)
+       let Rt = -1,
+         At = 0;
+       for (let bt = 0; bt < Lt.d; bt++) {
+         const ht = tt[bt],
+           Ut = tt[bt + 1];
+         Ut > ht && pt & 1 << Lt.c[bt] && (Rt < 0 && (Rt = ht), At = Ut)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16887-L16888` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L391-L392) · [Before (L16887-L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16887-L16888)

```diff
-       constructor(PP) {
-         this.show = PP, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
+       constructor(tt, pt) {
+         this.Bm = tt, this.engine = pt, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16890-L16905` → after: `L394-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L394-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L394-L436) · [Before (L16890-L16905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16890-L16905)

```diff
-       onMining(PP, JP, RP) {
-         var AP;
-         if (!JP) return this.started = null, void this.gatedThisHold.clear();
-         if (!PP) return void(this.started = null);
-         const fP = `${PP.x},${PP.y},${PP.z},${PP.held}`;
-         if (fP === this.started) return;
-         this.started = fP;
-         const sP = hA(PP.y) ? Wp(PP.block, PP.held, PP.level) : null;
-         if (null === sP || this.gatedThisHold.has(fP)) return;
-         this.gatedThisHold.add(fP);
-         const SP = PP.block.split("|")[0];
-         RP - (null !== (AP = this.hintedAt.get(SP)) && void 0 !== AP ? AP : -1 / 0) < 5e3 || (this.hintedAt.set(SP, RP), this.show({
-           baf2ToastText: mp(sP, PP.block),
-           baf2ToastMs: 2500,
-           baf2ToastStyle: "baf2ToastWarn"
-         }))
+       apply(tt, pt) {
+         if (!pt) return;
+         const ht = pt.getProjectionMatrix().m,
+           bt = 0 === At && 0 === ht[15],
+           Ut = pt.globalPosition,
+           {
+             engine: et
+           } = this,
+           kt = bt ? (0, Rt.c)(ht, et.getRenderWidth(), et.getRenderHeight()) : 0;
+         Ut.x === this.eyeX && Ut.y === this.eyeY && Ut.z === this.eyeZ && kt === this.focalPx && bt === this.culling || (this.epoch++, this.eyeX = Ut.x, this.eyeY = Ut.y, this.eyeZ = Ut.z, this.focalPx = kt, this.culling = bt);
+         const {
+           epoch: mt,
+           range: Tt
+         } = this, Ot = this.Bm / 2, rt = Ot * Math.sqrt(3), ft = tt.data, Kt = tt.length;
+         let it = 0;
+         for (let At = 0; At < Kt; At++) {
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16908` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L439-L447) · [Before (L16908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16908)

```diff
-     var Nx = RP(36);
+   },
+   41595: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Gt,
+       g: () => Ut
+     });
+     const Lt = new WeakSet;
+     let Rt = 0;
+     const At = new Set;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L16911-L16932` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L450) · [Before (L16911-L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L16911-L16932)

```diff
-       const RP = [...PP.baf2CoreBankPaused];
-       for (const [fP] of PP.baf2CoreBanked) RP.push(fP);
-       for (const SP of fP) {
-         for (const {
-             item: PP
-           }
-           of SP.cost) RP.push(PP);
-         for (const PP of SP.newDeposits) RP.push(PP.block);
-         for (const PP of SP.unlocks) RP.push(PP, YP(PP));
-         SP.reward && RP.push(SP.reward);
-         for (const {
-             item: PP
-           }
-           of null !== (AP = null === (sP = SP.charge) || void 0 === sP ? void 0 : sP.items) && void 0 !== AP ? AP : []) {
-           var AP, sP;
-           RP.push(PP)
- ... (6 more removed lines; see GitHub link above)
+       tt._data = pt
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17061-L17082` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L453-L456) · [Before (L17061-L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17061-L17082)

```diff
-       function YJ(PP) {
-         var JP, RP, AP, fP, sP, SP, lP;
-         "core" === (null === (JP = GP.get()) || void 0 === JP ? void 0 : JP.kind) && "core" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(HP, {
-           baf2CoreAction: "close"
-         }), "power" === (null === (RP = GP.get()) || void 0 === RP ? void 0 : RP.kind) && "power" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send("baf2PowerClose", null), "water" === (null === (AP = GP.get()) || void 0 === AP ? void 0 : AP.kind) && "water" !== (n … [truncated]
-           baf2WaterAction: "close"
-         }), "terminal" === (null === (fP = GP.get()) || void 0 === fP ? void 0 : fP.kind) && "terminal" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && xP.send(SJ, {
-           baf2TerminalAction: "close"
-         }), "islands" === (null === (sP = GP.get()) || void 0 === sP ? void 0 : sP.kind) && "islands" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && hJ();
-         const wP = RJ.getStatus();
-         "collider" === (null === (SP = GP.get()) || void 0 === SP ? void 0 : SP.kind) && "collider" !== (null === PP || void 0 === PP ? void 0 : PP.kind) && wP && xP.send(gJ, {
-           baf2ColAt: wP.baf2ColAt,
-           baf2ColAction: "close"
-         });
-         const IP = PP => "reactor" === PP || "battery" === PP;
-         if (IP(null === (lP = GP.get()) || void 0 === lP ? void 0 : lP.kind) && !IP(null === PP || void 0 === PP ? void 0 : PP.kind)) {
- ... (6 more removed lines; see GitHub link above)
+     function Ut(tt) {
+       var pt, ht;
+       (null !== (pt = null === (ht = tt.getBuffer()) || void 0 === ht ? void 0 : ht.capacity) && void 0 !== pt ? pt : 0) > 0 && (Lt.add(tt), 0 === Rt ? bt(tt, null) : At.add(tt))
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17084-L17095` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L458-L461) · [Before (L17084-L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17084-L17095)

```diff
-       function iJ() {
-         (0, Af.q)(), YJ(null)
-       }
-       let WJ = new Set,
-         mJ = !1;
-       const OJ = {
-         onCreate: PP => {
-           pP = PP, pP.setGroundArrowStyle({
-             width: .6,
-             alpha: .5,
-             endAtSolidFace: !0
-           });
+     function Gt(tt) {
+       Rt++;
+       for (const ht of function(tt) {
+           const pt = new Set;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17097-L17172` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L463-L464) · [Before (L17097-L17172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17097-L17172)

```diff
-             const PP = TJ[JP].inputSlots ? IG(SP) : GG(JP, SP, NP, xP);
-             aJ.push((0, Jf.c)(JP, PP))
-           }
-           aJ.push((0, Af.R)((0, AP.createElement)(AP.Fragment, null, (0, AP.createElement)(Cj, {
-             controller: vP
-           }), (0, AP.createElement)(Fv, {
-             store: XP
-           }), (0, AP.createElement)(Kp, {
-             store: lJ
-           }), (0, AP.createElement)(xv, {
-             store: TP
-           }), (0, AP.createElement)(Dv, {
-             store: hP
-           }), (0, AP.createElement)(av, {
-             store: YP
-           }), (0, AP.createElement)(mv, {
- ... (60 more removed lines; see GitHub link above)
+             const tt = Rt.geometry;
+             for (const Rt of Object.values(null !== (ht = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== ht ? ht : {})) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17174-L17236` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L466-L467) · [Before (L17174-L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17174-L17236)

```diff
-               let {
-                 tutorial: sP,
-                 tutorialKnown: SP
-               } = JP;
-               (null === (fP = RP) || void 0 === fP ? void 0 : fP.tutorial) === sP && RP.tutorialKnown === SP || (RP = {
-                 tutorial: sP,
-                 tutorialKnown: SP
-               }, AP = (0, Rf.B)({
-                 id: "baf2Tutorial",
-                 order: -1,
-                 labelKey: PI[sP],
-                 icon: {
-                   kind: "icon",
-                   name: uw[sP]
-                 },
-                 iconOnly: !0,
- ... (47 more removed lines; see GitHub link above)
+               const tt = Rt.getWrapperBuffer();
+               Lt.has(tt) && pt.add(tt)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17266-L17511` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L470-L476) · [Before (L17266-L17511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17266-L17511)

```diff
-           mJ || (mJ = !0, xP.send("baf2ClientReady", null));
-           const SP = pP.getPositionView(sP);
-           vP.onAfterRender(JP, SP, jP), XP.onAfterRender(JP, SP, jP, yP), IP.run(jP), wJ.onAfterRender(pP, SP), IJ.onAfterRender(pP, SP), oP.onAfterRender(pP, SP), qP.onAfterRender(pP, SP), eP.onAfterRender(pP, sP, SP), tP.onAfterRender(pP, sP, SP), uP.onAfterRender(pP, sP), PJ.o … [truncated]
-           const lP = pP.getTargetedBlock();
-           lJ.onAfterRender(pP, sP, null !== (RP = null === lP || void 0 === lP ? void 0 : lP.BJP) && void 0 !== RP ? RP : 0, null !== (AP = null === lP || void 0 === lP ? void 0 : lP.position) && void 0 !== AP ? AP : null), pJ.onAfterRender(pP, JP), mP.onMining(function(PP, JP) {
-             var RP, AP;
-             const fP = PP.getMiningBlock();
-             if (!fP) return null;
-             const sP = (0, iP.d)(PP.getBlockId(fP[0], fP[1], fP[2])),
-               SP = null !== (RP = null === (AP = PP.hsP(JP)) || void 0 === AP ? void 0 : AP.name) && void 0 !== RP ? RP : null,
-               GP = PP.getItemStat(JP, sP.split("|")[0], "harvestLevel");
-             return {
-               block: sP,
-               x: fP[0],
-               y: fP[1],
-               z: fP[2],
- ... (230 more removed lines; see GitHub link above)
+           return pt
+         }(tt)) ht.getData() || et(ht), At.add(ht);
+       let pt = !0;
+       return () => {
+         if (pt && (pt = !1, Rt--, 0 === Rt)) {
+           for (const tt of At) bt(tt, null);
+           At.clear()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17513-L17514` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L478) · [Before (L17513-L17514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17513-L17514)

```diff
-       };
-       return OJ
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17527-L17568` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L482-L486) · [Before (L17527-L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17527-L17568)

```diff
-       const JP = (0, sP.b)(PP);
-       return (0, AP.gc)(PP, void 0 === JP ? void 0 : (0, fP.displayNameOf)(JP))
-     }
- 
-     function GP(PP, JP) {
-       return PP(SP(JP))
-     }
-   },
-   42452: (PP, JP, RP) => {
-     function AP(PP, JP, RP) {
-       const AP = new Set,
-         fP = new ResizeObserver(RP),
-         sP = () => {
-           const JP = new Set(document.querySelectorAll(PP));
-           let sP = !1;
-           for (const PP of AP) JP.has(PP) || (fP.unobserve(PP), AP.delete(PP), sP = !0);
- ... (26 more removed lines; see GitHub link above)
+       const pt = tt.getBuffer();
+       if (!pt || !(pt.capacity > 0)) return;
+       const ht = tt._engine,
+         Lt = new Uint8Array(pt.capacity);
+       ht.bindArrayBuffer(pt), ht._gl.getBufferSubData(ht._gl.ARRAY_BUFFER, 0, Lt), ht._resetVertexBufferBinding(), bt(tt, Lt)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17574` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L489) · [Before (L17574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17574)

```diff
-   42439: (PP, JP, RP) => {
+   41607: (tt, pt, ht) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17576` → after: `L491-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L491-L497) · [Before (L17576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17576)

```diff
-       b: () => GP
+       c: () => bt,
+       d: () => At,
+       g: () => Gt,
+       i: () => Lt,
+       j: () => Ut,
+       l: () => Rt,
+       o: () => et
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17578-L17585` → after: `L499-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L499-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L499-L510) · [Before (L17578-L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17578-L17585)

```diff
-     var AP = RP(42437);
-     const fP = 5,
-       sP = [0, 0, 0],
-       SP = {
-         x: 0,
-         y: 0,
-         distSq: 0
-       };
+     const Lt = 6,
+       Rt = [0, 2, 4, 1, 3, 5, 0, 2],
+       At = 6,
+       bt = [1, 0, 3, 2, 5, 4];
+     for (let kt = At; kt < Rt.length; kt++)
+       if (Rt[kt] !== Rt[kt - At]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
+     const Ut = Rt.length + 1,
+       Gt = (() => {
+         const tt = [];
+         for (let pt = 0; pt < At; pt++) tt[Rt[pt]] = pt;
+         return tt
+       })();
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17587-L17593` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L512-L513) · [Before (L17587-L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17587-L17593)

```diff
-     function GP(PP, JP, RP, GP, lP, wP) {
-       let [IP, gP, jP] = GP;
-       const vP = (IP + .5 - RP[0]) ** 2 + (gP - RP[1]) ** 2 + (jP + .5 - RP[2]) ** 2;
-       let yP = null;
-       vP <= wP ** 2 && (sP[0] = IP + .5, sP[1] = gP + lP, sP[2] = jP + .5, yP = JP.projectWorldPosToViewport(sP));
-       const zP = null !== yP && yP.x > -fP && yP.x < 100 + fP && yP.y > -fP && yP.y < 100 + fP;
-       return (0, AP.e)(PP, !zP), zP ? (SP.x = yP.x, SP.y = yP.y, SP.distSq = vP, SP) : null
+     function et(tt) {
+       return !!tt && tt.backFaceCulling && (0 === tt.transparencyMode || 1 === tt.transparencyMode)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17596` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L516) · [Before (L17596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17596)

```diff
-   42428: (PP, JP, RP) => {
+   41621: (tt, pt, ht) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17598` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L518) · [Before (L17598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17598)

```diff
-       d: () => sP,
+       c: () => Ut,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17600` → after: `L520-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L520-L522) · [Before (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17600)

```diff
-       h: () => SP
+       h: () => kt,
+       k: () => et,
+       m: () => rt
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17602-L17603` → after: `L524-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L524-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L524-L528) · [Before (L17602-L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17602-L17603)

```diff
-     var AP = RP(1227);
-     const fP = "(max-height: 420px), (max-width: 650px)";
+     var Lt = ht(41607);
+     const Rt = 1 / 16,
+       At = 1 / 64,
+       bt = 2048;
+     Lt.i;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17605-L17606` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L530-L531) · [Before (L17605-L17606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17605-L17606)

```diff
-     function sP() {
-       return (0, AP.d)(fP)
+     function Ut(tt, pt, ht) {
+       return Math.min(Math.abs(tt[0] * pt), Math.abs(tt[5] * ht)) / 2
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17609-L17610` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L534-L535) · [Before (L17609-L17610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17609-L17610)

```diff
-     function SP(PP) {
-       return (0, AP.i)(fP, PP)
+     function Gt(tt, pt) {
+       return Rt + At * tt * tt / pt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17613-L17614` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L538-L540) · [Before (L17613-L17614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17613-L17614)

```diff
-     function GP() {
-       return (0, AP.g)(fP)
+     function et(tt, pt, ht, Rt, At) {
+       const bt = Lt.j;
+       return kt(tt[bt], tt[bt + 1], tt[bt + 2], tt[bt + 3], tt[bt + 4], tt[bt + 5], pt, ht, Rt, At)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17624-L17630` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L543-L544) · [Before (L17624-L17630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17624-L17630)

```diff
-     function fP(PP) {
-       let JP = AP.get(PP);
-       return JP || (JP = {
-         hidden: PP.hidden,
-         x: NaN,
-         y: NaN
-       }, AP.set(PP, JP)), JP
+     function kt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
+       return (bt <= tt - et ? 0 : 1) | (bt >= pt + et ? 0 : 2) | (Ut <= ht - et ? 0 : 4) | (Ut >= Lt + et ? 0 : 8) | (Gt <= Rt - et ? 0 : 16) | (Gt >= At + et ? 0 : 32)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17634-L17635` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L565-L566) · [Before (L17634-L17635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17634-L17635)

```diff
-       const RP = fP(PP);
-       RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
+       const ht = Lt.g[pt];
+       return tt[ht + 1] - tt[ht]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17639-L17640` → after: `L570-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L570-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/309.js#L570-L603) · [Before (L17639-L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/309.js#L17639-L17640)

```diff
-       const AP = fP(PP);
-       AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
+       let Rt = 0;
+       for (let bt = 0; bt < Lt.i; bt++) Ot(tt, bt) > 0 && (Rt |= 1 << bt);
+       if (0 === (pt &= Rt)) return 0;
+       if (pt === Rt) return ht[0] = 0, ht[1] = tt[Lt.d], 1;
+       let At = null,
+         Ut = 1 / 0;
+       for (const et of function(tt) {
+           let pt = Tt[tt];
+           if (pt) return pt;
+           const ht = new Map,
+             Lt = (tt, pt) => {
+               const Lt = 4 * tt + pt.length / 2;
+               ht.has(Lt) || ht.set(Lt, {
+                 Yh: tt,
+                 windows: pt
+               })
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L2)

```diff
- export const ids = [310];
+ export const ids = [310, 311];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   57199: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       PostMatchWinners: () => yP
+   45082: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => kt,
+       c: () => Tt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L51` → after: `L9-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L9-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L9-L88) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L51)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
-       sP = RP.n(fP),
-       SP = RP(37184),
-       GP = RP(57206),
-       lP = RP(57209),
-       wP = RP(2460),
-       IP = RP(40488),
-       gP = RP(40495),
-       jP = RP(1536);
- 
-     function vP(PP) {
-       return SP.i.openMobLineup(PP)
-     }
-     const yP = (0, AP.memo)((function(PP) {
-       var JP, RP;
- ... (28 more removed lines; see GitHub link above)
+     var Lt = ht(44827),
+       Rt = ht(44835),
+       At = ht(41225),
+       bt = ht(41329),
+       Ut = ht(45084),
+       Gt = ht(45047),
+       et = ht(41278);
+     let kt = (() => {
+         var tt;
+         let pt, ht, Gt = Ut.d,
+           et = [],
+           kt = [],
+           mt = [],
+           Tt = [];
+         return tt = class extends Gt {
+           constructor(tt, pt, ht, Rt) {
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L53-L71` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L90-L96) · [Before (L53-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L53-L71)

```diff
-         }), (0, jP.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: zP.map((PP => (0, jP.jsxs)("div", {
-             className: sP()("PostMatchWinnersName", {
-               IsLocal: PP.isLocal
-             }),
-             children: [(0, jP.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: PP.name
-             }), (0, jP.jsx)(gP.b, {
-               row: PP
-             })]
-           }, PP.index)))
-         }), pP > 0 && (0, jP.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", pP]
- ... (3 more removed lines; see GitHub link above)
+         })(), tt
+       })(),
+       mt = !1;
+ 
+     function Tt() {
+       mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L73` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L98) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L73)

```diff
-   57209: (PP, JP, RP) => {
+   41955: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L75` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L100) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L75)

```diff
-       e: () => sP
+       c: () => Rt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L77-L95` → after: `L102-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L102-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L102-L140) · [Before (L77-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L77-L95)

```diff
-     var AP = RP(71),
-       fP = RP(4940);
- 
-     function sP(PP, JP, RP) {
-       const sP = (0, AP.useRef)(null),
-         {
-           width: SP,
-           height: GP
-         } = (0, fP.b)(PP);
-       (0, AP.useEffect)((() => {
-         const RP = JP(PP.current);
-         return sP.current = RP, () => {
-           RP.close(), sP.current = null
-         }
-       }), [PP, JP]), (0, AP.useEffect)((() => {
-         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
- ... (3 more removed lines; see GitHub link above)
+     var Lt = ht(41957);
+     class Rt {
+       static GetPlanes(tt) {
+         const pt = [];
+         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
+         return Rt.GetPlanesToRef(tt, pt), pt
+       }
+       static GetNearPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
+       }
+       static GetFarPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
+       }
+       static GetLeftPlaneToRef(tt, pt) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L98` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L143) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L98)

```diff
-   57206: (PP, JP, RP) => {
+   41957: (tt, pt, ht) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L100-L102` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L145) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L100-L102)

```diff
-       e: () => jP,
-       h: () => gP,
-       l: () => lP
+       d: () => Rt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L104-L115` → after: `L147-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L147-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L147-L224) · [Before (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L104-L115)

```diff
-     var AP = RP(41034),
-       fP = RP(42643);
- 
-     function sP(PP, JP) {
-       let [RP, AP, fP] = PP;
-       return [0, .5, 1].map((PP => ({
-         timeFraction: PP,
-         rotation: {
-           aP: "catmull-rom-spline",
-           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
-         }
-       })))
+     var Lt = ht(41225);
+     class Rt {
+       constructor(tt, pt, ht, Rt) {
+         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
+       }
+       bUt() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let tt = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L117-L145` → after: `L226-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L226-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L226-L284) · [Before (L117-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L117-L145)

```diff
- 
-     function SP(PP, JP, RP) {
-       return {
-         ZP: 3200,
-         loop: !0,
-         DP: {
-           Root: {
-             timeline: [0, .5, 1].map((PP => ({
-               timeFraction: PP,
-               position: {
-                 aP: "catmull-rom-spline",
-                 point: [0, .5 === PP ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
- ... (13 more removed lines; see GitHub link above)
+     Rt._TmpMatrix = Lt.c.Identity()
+   },
+   42300: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => Lt
+     });
+     class Lt {
+       constructor(tt, pt, ht, Lt) {
+         this.x = tt, this.y = pt, this.width = ht, this.height = Lt
+       }
+       toGlobal(tt, pt) {
+         return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
+       }
+       toGlobalToRef(tt, pt, ht) {
+         return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
+       }
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L157` → after: `L290-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L290-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L290-L296) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L157)

```diff
-   42643: (PP, JP, RP) => {
+   42119: (tt, pt, ht) => {
+     function Lt() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
+         const pt = 16 * Math.random() | 0;
+         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
+       }))
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L162` → after: `L383-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L383-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L383-L1093) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L162)

```diff
-     const AP = new WeakMap;
+     var Lt = ht(45318),
+       Rt = ht(57985),
+       At = ht(57969),
+       bt = ht(44854),
+       Ut = ht(57978),
+       Gt = ht(41251),
+       et = ht(41225);
+     class kt extends Ut.g {
+       static _GetDefines(tt) {
+         if (!tt) return null;
+         return tt.extractDriverInfo().toLowerCase().indexOf("mali") > -1 ? "#define MALI 1\n" : null
+       }
+       _gatherImports(tt, pt) {
+         tt ? (this._webGPUReady = !0, pt.push(Promise.all([ht.e(741).then((() => ht(68658))), ht.e(742).then((() => ht(68665)))]))) : pt.push(Promise.all([ht.e(743).then((() => ht(68670))), ht.e(744).then((() => ht(68672)))]))
+       }
+       constructor(tt) {
+ ... (695 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L164-L165` → after: `L1095-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L1095-L1109) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L164-L165)

```diff
-     function fP(PP, JP) {
-       return AP.set(PP, JP), PP
+     function Nt(tt, pt, ht) {
+       let Lt = 0,
+         Rt = 0,
+         At = 0,
+         bt = 0;
+       if ("object" === typeof ht) {
+         const Ut = ht.precision ? Math.abs(ht.precision) : 1;
+         ht.width && ht.height ? (Lt = ht.height * Ut, Rt = ht.width * Ut) : ht.width && !ht.height ? (Rt = ht.width * Ut, Lt = Math.round(Rt / tt.getAspectRatio(pt))) : ht.height && !ht.width ? (Lt = ht.height * Ut, Rt = Math.round(Lt * tt.getAspectRatio(pt))) : (Rt = Math.round( … [truncated]
+       } else isNaN(ht) || (Lt = ht, Rt = ht, At = ht, bt = ht);
+       return Rt && (Rt = Math.floor(Rt)), Lt && (Lt = Math.floor(Lt)), At && (At = Math.floor(At)), bt && (bt = Math.floor(bt)), {
+         height: 0 | Lt,
+         width: 0 | Rt,
+         finalWidth: 0 | At,
+         finalHeight: 0 | bt
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L168-L170` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/310.js#L1121-L1124) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/310.js#L168-L170)

```diff
-     function sP(PP) {
-       var JP;
-       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
+     function Ht() {
+       if (xt) return;
+       xt = !0;
+       Ot.j.CreateScreenshot = gt, Ot.j.CreateScreenshotAsync = Ft, Ot.j.CreateScreenshotUsingRenderTarget = vt, Ot.j.CreateScreenshotUsingRenderTargetAsync = Zt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   57662: (PP, JP, RP) => {
+   41955: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L9)

```diff
-     var AP = RP(44662),
-       fP = RP(57666);
+     var Lt = ht(41957);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L11-L74` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L13) · [Before (L11-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L11-L74)

```diff
-       constructor(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = RP, this.gIP = [], this._maxBlockCapacity = JP || 64, this._selectionContent = new AP.e(1024), this._creationFunc = PP
-       }
-       update(PP, JP, RP) {
-         fP.d._CreateBlocks(PP, JP, RP, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       JGP(PP) {
-         for (let JP = 0; JP < this.blocks.length; JP++) {
-           this.blocks[JP].addEntry(PP)
-         }
-       }
-       GV(PP) {
-         for (let JP = 0; JP < this.blocks.length; JP++) {
-           this.blocks[JP].removeEntry(PP)
-         }
- ... (48 more removed lines; see GitHub link above)
+       static GetPlanes(tt) {
+         const pt = [];
+         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
+         return Rt.GetPlanesToRef(tt, pt), pt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L76-L80` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L15-L17) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L76-L80)

```diff
-       addEntry(PP) {
-         if (this.blocks)
-           for (let JP = 0; JP < this.blocks.length; JP++) {
-             this.blocks[JP].addEntry(PP)
-           } else this._creationFunc(PP, this), this.entries.length > this.capacity && this._depth < this._maxDepth && this.createInnerBlocks()
+       static GetNearPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L82-L90` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L19-L21) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L82-L90)

```diff
-       removeEntry(PP) {
-         if (this.blocks) {
-           for (let JP = 0; JP < this.blocks.length; JP++) {
-             this.blocks[JP].removeEntry(PP)
-           }
-           return
-         }
-         const JP = this.entries.indexOf(PP);
-         JP > -1 && this.entries.splice(JP, 1)
+       static GetFarPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L92-L96` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L23-L25) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L92-L96)

```diff
-       addEntries(PP) {
-         for (let JP = 0; JP < PP.length; JP++) {
-           const RP = PP[JP];
-           this.addEntry(RP)
-         }
+       static GetLeftPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L98-L107` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L27-L29) · [Before (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L98-L107)

```diff
-       select(PP, JP, RP) {
-         if (fP.d.IsInFrustum(this.yIP, PP)) {
-           if (this.blocks) {
-             for (let AP = 0; AP < this.blocks.length; AP++) {
-               this.blocks[AP].select(PP, JP, RP)
-             }
-             return
-           }
-           RP ? JP.concat(this.entries) : JP.concatWithNoDuplicate(this.entries)
-         }
+       static GetRightPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L109-L118` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L31-L33) · [Before (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L109-L118)

```diff
-       intersects(PP, JP, RP, AP) {
-         if (fP.d.IntersectsSphere(this._minPoint, this._maxPoint, PP, JP)) {
-           if (this.blocks) {
-             for (let fP = 0; fP < this.blocks.length; fP++) {
-               this.blocks[fP].intersects(PP, JP, RP, AP)
-             }
-             return
-           }
-           AP ? RP.concat(this.entries) : RP.concatWithNoDuplicate(this.entries)
-         }
+       static GetTopPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L120-L129` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L35-L37) · [Before (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L120-L129)

```diff
-       intersectsRay(PP, JP) {
-         if (PP.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
-           if (this.blocks) {
-             for (let RP = 0; RP < this.blocks.length; RP++) {
-               this.blocks[RP].intersectsRay(PP, JP)
-             }
-             return
-           }
-           JP.concatWithNoDuplicate(this.entries)
-         }
+       static GetBottomPlaneToRef(tt, pt) {
+         const ht = tt.m;
+         pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L131-L132` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L39-L40) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L131-L132)

```diff
-       createInnerBlocks() {
-         sP._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
+       static GetPlanesToRef(tt, pt) {
+         Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L134-L144` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L42-L45) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L134-L144)

```diff
-       static _CreateBlocks(PP, JP, RP, fP, SP, GP, lP, wP) {
-         lP.blocks = new Array;
-         const IP = new AP.s((JP.x - PP.x) / 2, (JP.y - PP.y) / 2, (JP.z - PP.z) / 2);
-         for (let AP = 0; AP < 2; AP++)
-           for (let JP = 0; JP < 2; JP++)
-             for (let gP = 0; gP < 2; gP++) {
-               const jP = PP.add(IP.multiplyByFloats(AP, JP, gP)),
-                 vP = PP.add(IP.multiplyByFloats(AP + 1, JP + 1, gP + 1)),
-                 yP = new sP(jP, vP, fP, SP + 1, GP, wP);
-               yP.addEntries(RP), lP.blocks.push(yP)
-             }
+       static IsPointInFrustum(tt, pt) {
+         for (let ht = 0; ht < 6; ht++)
+           if (pt[ht].dotCoordinate(tt) < 0) return !1;
+         return !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L148` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L49) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L148)

```diff
-   57673: (PP, JP, RP) => {
+   41957: (tt, pt, ht) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L152-L158` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L53) · [Before (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L152-L158)

```diff
-     var AP = RP(44646),
-       fP = RP(40968),
-       sP = RP(44991),
-       SP = RP(57609),
-       GP = RP(44713),
-       lP = RP(40988),
-       wP = RP(57662);
+     var Lt = ht(41225);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L160-L195` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L55-L56) · [Before (L160-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L160-L195)

```diff
-       constructor(PP) {
-         this.name = GP.d.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new SP.z(fP.s.Zero(), new fP.s(1, 1, 1)), (PP = PP || lP.b.LastCreatedScene) && (this.Rp = PP, this.Rp.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.Rp.getActiveSubMeshCandidat … [truncated]
-       }
-       register() {
-         this.Rp.onMeshRemovedObservable.add((PP => {
-           const JP = this.Rp.selectionOctree;
-           if (void 0 !== JP && null !== JP) {
-             const RP = JP.gIP.indexOf(PP); - 1 !== RP && JP.gIP.splice(RP, 1)
-           }
-         })), this.Rp.onMeshImportedObservable.add((PP => {
-           const JP = this.Rp.selectionOctree;
-           void 0 !== JP && null !== JP && JP.JGP(PP)
-         }))
-       }
-       getActiveMeshCandidates() {
-         return this.Rp.aIP?.select(this.Rp.frustumPlanes) || this.Rp._getDefaultMeshCandidates()
- ... (20 more removed lines; see GitHub link above)
+       constructor(tt, pt, ht, Rt) {
+         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L197-L251` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L58-L59) · [Before (L197-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L197-L251)

```diff
-       rebuild() {}
-       dispose() {}
-     }
-     let gP = !1;
-     gP || (gP = !0, AP.f.prototype.createOrUpdateSelectionOctree = function() {
-       let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 64,
-         JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
-         RP = this._getComponent(GP.d.NAME_OCTREE);
-       RP || (RP = new IP(this), this.mSP(RP)), this.aIP || (this.aIP = new wP.c(wP.c.CreationFuncForMeshes, PP, JP));
-       const AP = this.getWorldExtends();
-       return this.aIP.update(AP.min, AP.max, this.meshes), this.aIP
-     }, Object.defineProperty(AP.f.prototype, "selectionOctree", {
-       get: function() {
-         return this.aIP
-       },
-       enumerable: !0,
- ... (39 more removed lines; see GitHub link above)
+       bUt() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L254-L275` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L62) · [Before (L254-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L254-L275)

```diff
-         return new gP(this.origin.clone(), this.direction.clone(), this.length)
-       }
-       intersectsBoxMinMax(PP, JP) {
-         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const AP = gP._TmpVector3[0].nAP(PP.x - RP, PP.y - RP, PP.z - RP),
-           fP = gP._TmpVector3[1].nAP(JP.x + RP, JP.y + RP, JP.z + RP);
-         let sP, SP, GP, lP, wP = 0,
-           IP = Number.MAX_VALUE;
-         if (Math.abs(this.direction.x) < 1e-7) {
-           if (this.origin.x < AP.x || this.origin.x > fP.x) return !1
-         } else if (sP = 1 / this.direction.x, SP = (AP.x - this.origin.x) * sP, GP = (fP.x - this.origin.x) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
-         if (Math.abs(this.direction.y) < 1e-7) {
-           if (this.origin.y < AP.y || this.origin.y > fP.y) return !1
-         } else if (sP = 1 / this.direction.y, SP = (AP.y - this.origin.y) * sP, GP = (fP.y - this.origin.y) * sP, GP === -1 / 0 && (GP = 1 / 0), SP > GP && (lP = SP, SP = GP, GP = lP), wP = Math.max(SP, wP), IP = Math.min(GP, IP), wP > IP) return !1;
-         if (Math.abs(this.direction.z) < 1e-7) {
-           if (this.origin.z < AP.z || this.origin.z > fP.z) return !1
- ... (6 more removed lines; see GitHub link above)
+         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L277-L288` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L64-L65) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L277-L288)

```diff
-       intersectsSphere(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const RP = PP.center.x - this.origin.x,
-           AP = PP.center.y - this.origin.y,
-           fP = PP.center.z - this.origin.z,
-           sP = RP * RP + AP * AP + fP * fP,
-           SP = PP.radius + JP,
-           GP = SP * SP;
-         if (sP <= GP) return !0;
-         const lP = RP * this.direction.x + AP * this.direction.y + fP * this.direction.z;
-         if (lP < 0) return !1;
-         return sP - lP * lP <= GP
+       getClassName() {
+         return "Plane"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L290-L307` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L67-L69) · [Before (L290-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L290-L307)

```diff
-       intersectsTriangle(PP, JP, RP) {
-         const AP = gP._TmpVector3[0],
-           sP = gP._TmpVector3[1],
-           GP = gP._TmpVector3[2],
-           lP = gP._TmpVector3[3],
-           wP = gP._TmpVector3[4];
-         JP.subtractToRef(PP, AP), RP.subtractToRef(PP, sP), fP.s.CrossToRef(this.direction, sP, GP);
-         const IP = fP.s.Dot(AP, GP);
-         if (0 === IP) return null;
-         const jP = 1 / IP;
-         this.origin.subtractToRef(PP, lP);
-         const vP = fP.s.Dot(lP, GP) * jP;
-         if (vP < -this.epsilon || vP > 1 + this.epsilon) return null;
-         fP.s.CrossToRef(lP, AP, wP);
-         const yP = fP.s.Dot(this.direction, wP) * jP;
-         if (yP < -this.epsilon || vP + yP > 1 + this.epsilon) return null;
- ... (2 more removed lines; see GitHub link above)
+       getHashCode() {
+         let tt = this.normal.getHashCode();
+         return tt = 397 * tt ^ this.d, tt
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L309` → after: `L71-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L71-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L71-L103) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L309)

```diff
-       intersectsPlane(PP) {
+       normalize() {
+         const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let pt = 0;
+         return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
+       }
+       transform(tt) {
+         const pt = Rt._TmpMatrix;
+         tt.invertToRef(pt);
+         const ht = pt.m,
+           Lt = this.normal.x,
+           At = this.normal.y,
+           bt = this.normal.z,
+           Ut = this.d,
+           Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
+           et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
+           kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L311-L353` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L105) · [Before (L311-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L311-L353)

```diff
-         const RP = fP.s.Dot(PP.normal, this.direction);
-         if (Math.abs(RP) < 9.99999997475243e-7) return null;
-         {
-           const AP = fP.s.Dot(PP.normal, this.origin);
-           return JP = (-PP.d - AP) / RP, JP < 0 ? JP < -9.99999997475243e-7 ? null : 0 : JP
-         }
-       }
-       intersectsAxis(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         switch (PP) {
-           case "y": {
-             const PP = (this.origin.y - JP) / this.direction.y;
-             return PP > 0 ? null : new fP.s(this.origin.x + this.direction.x * -PP, JP, this.origin.z + this.direction.z * -PP)
-           }
-           case "x": {
-             const PP = (this.origin.x - JP) / this.direction.x;
- ... (27 more removed lines; see GitHub link above)
+         return Ot = 0 !== Tt ? 1 / Tt : 0, this.normal.x = et * Ot, this.normal.y = kt * Ot, this.normal.z = mt * Ot, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L355-L379` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L107-L108) · [Before (L355-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L355-L379)

```diff
-       intersectionSegment(PP, JP, RP) {
-         const AP = this.origin,
-           sP = fP.m.Cy[0],
-           SP = fP.m.Cy[1],
-           GP = fP.m.Cy[2],
-           lP = fP.m.Cy[3];
-         JP.subtractToRef(PP, sP), this.direction.scaleToRef(gP._Rayl, GP), AP.addToRef(GP, SP), PP.subtractToRef(AP, lP);
-         const wP = fP.s.Dot(sP, sP),
-           IP = fP.s.Dot(sP, GP),
-           jP = fP.s.Dot(GP, GP),
-           vP = fP.s.Dot(sP, lP),
-           yP = fP.s.Dot(GP, lP),
-           zP = wP * jP - IP * IP;
-         let pP, xP, LP = zP,
-           HP = zP;
-         zP < gP._Smallnum ? (pP = 0, LP = 1, xP = yP, HP = jP) : (pP = IP * yP - jP * vP, xP = wP * yP - IP * vP, pP < 0 ? (pP = 0, xP = yP, HP = jP) : pP > LP && (pP = LP, xP = yP + IP, HP = jP)), xP < 0 ? (xP = 0, -vP < 0 ? pP = 0 : -vP > wP ? pP = LP : (pP = -vP, LP = wP)) : x … [truncated]
- ... (9 more removed lines; see GitHub link above)
+       isFrontFacingTo(tt, pt) {
+         return Lt.s.Dot(this.normal, tt) <= pt
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L381-L387` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L110-L111) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L381-L387)

```diff
-       update(PP, JP, RP, AP, sP, SP, GP) {
-         if (arguments.length > 7 && void 0 !== arguments[7] && arguments[7]) {
-           gP._RayDistant || (gP._RayDistant = gP.Zero()), gP._RayDistant.unprojectRayToRef(PP, JP, RP, AP, fP.d.IdentityReadOnly, SP, GP);
-           const lP = fP.m.Matrix[0];
-           sP.invertToRef(lP), gP.TransformToRef(gP._RayDistant, lP, this)
-         } else this.unprojectRayToRef(PP, JP, RP, AP, sP, SP, GP);
-         return this
+       signedDistanceTo(tt) {
+         return Lt.s.Dot(tt, this.normal) + this.d
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L389-L390` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/311.js#L113-L114) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/311.js#L389-L390)

```diff
-       static Zero() {
-         return new gP(fP.s.Zero(), fP.s.Zero())
+       static FromArray(tt) {
+         return new Rt(tt[0], tt[1], tt[2], tt[3])
```
