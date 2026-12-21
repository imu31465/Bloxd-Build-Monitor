# Changed — Bundle Modifications Report (Part 006 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `6 / 77` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 29. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L592-L596` → after: `L20168-L20194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20168-L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20168-L20194) · [Before (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L592-L596)

```diff
-     var Me = Ne(64),
-       qe = Ne(2775),
-       ye = Ne(2742),
-       Ye = Ne(10047),
-       te = Ne(5281);
+     class uE extends Map {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+             },
+             _key: {
+               value: mE
+             }
+           }), null != EE)
+           for (const [XE, uE] of EE) this.set(XE, uE)
+       }
+       get(EE) {
+         return super.get(OE(this, EE))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L598-L599` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20196-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20196-L20202) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L598-L599)

```diff
-     function le(ee) {
-       return null !== ee && ee.info.store === (0, ye.getBillingStore)()
+     function OE(EE, mE) {
+       let {
+         _intern: XE,
+         _key: uE
+       } = EE;
+       const OE = uE(mE);
+       return XE.has(OE) ? XE.get(OE) : mE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L602-L603` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20205-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20205-L20211) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L602-L603)

```diff
-     function se(ee) {
-       return (0, Me.useMemo)((() => null === ee ? [] : (0, Ye.c)(ee)), [ee])
+     function pE(EE, mE) {
+       let {
+         _intern: XE,
+         _key: uE
+       } = EE;
+       const OE = uE(mE);
+       return XE.has(OE) ? XE.get(OE) : (XE.set(OE, mE), mE)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L606` → after: `L20214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20214) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L606)

```diff
-     function Qe(ee) {
+     function lE(EE, mE) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L608-L609` → after: `L20216-L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20216-L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20216-L20217) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L608-L609)

```diff
-         subscription: Pe,
-         reload: Ne
+         _intern: XE,
+         _key: uE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L611-L615` → after: `L20219-L20241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20219-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20219-L20241) · [Before (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L611-L615)

```diff
-       const Me = se(le(Pe) ? Pe.actions.changeTo : null);
-       return null === Pe || 0 === Me.length ? null : {
-         subscription: Pe,
-         levels: Me,
-         reload: Ne
+       const OE = uE(mE);
+       return XE.has(OE) && (mE = XE.get(OE), XE.delete(OE)), mE
+     }
+ 
+     function UE(EE) {
+       return null !== EE && "object" === typeof EE ? EE.valueOf() : EE
+     }
+     var DE = XE(9232);
+     const qE = Symbol("implicit");
+ 
+     function CE() {
+       var EE = new uE,
+         mE = [],
+         XE = [],
+         OE = qE;
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L620-L631` → after: `L20264-L20270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20264-L20270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20264-L20270) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L620-L631)

```diff
-       var Pe;
-       let {
-         subscription: Ne
-       } = ee;
-       const Me = le(Ne),
-         ye = se(Me ? Ne.actions.changeAtRenewalTo : null),
-         Ye = Me ? Ne.info.pendingProductId : null,
-         te = null === Ye ? null : null !== (Pe = (0, qe.t)(Ye)) && void 0 !== Pe ? Pe : null;
-       return null === Ne || 0 === ye.length && null === te ? null : {
-         subscription: Ne,
-         levels: ye,
-         movingTo: te
+       return "object" === typeof EE && "length" in EE ? EE : Array.from(EE)
+     }
+   },
+   9183: (EE, mE, XE) => {
+     function uE(EE) {
+       return function() {
+         return EE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L634-L640` → after: `L20273-L20284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20273-L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20273-L20284) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L634-L640)

```diff
-     const Re = {
-       placementId: qe.x,
-       plan: {
-         item: qe.x
-       },
-       loadPreview: null
-     };
+     XE.d(mE, {
+       d: () => uE
+     })
+   },
+   9192: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => qE
+     });
+     const uE = Math.PI,
+       OE = 2 * uE,
+       pE = 1e-6,
+       lE = OE - pE;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L643-L666` → after: `L20287-L20310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20287-L20310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20287-L20310) · [Before (L643-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L643-L666)

```diff
-       const Pe = (0, ye.useMemberCorePlansSold)(),
-         {
-           offer: Ne,
-           purchaseUnderWay: Me,
-           notice: qe,
-           subscribeHeld: le,
-           mountedRef: se,
-           checkOut: Qe,
-           retry: xe
-         } = (0, te.j)(Re, ee);
-       let Le = null;
-       return Pe && "unavailable" !== (null === Ne || void 0 === Ne ? void 0 : Ne.kind) ? "loaded" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && (Le = (0, Ye.g)(Ne.packages)) : Le = [], {
-         plans: Le,
-         loadFailed: Pe && "loadFailed" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind),
-         retry: xe,
-         purchaseUnderWay: Me || le,
- ... (8 more removed lines; see GitHub link above)
+       this._ += EE[0];
+       for (let mE = 1, XE = EE.length; mE < XE; ++mE) this._ += arguments[mE] + EE[mE]
+     }
+     class DE {
+       constructor(EE) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == EE ? UE : function(EE) {
+           let mE = Math.floor(EE);
+           if (!(mE >= 0)) throw new Error(`invalid digits: ${EE}`);
+           if (mE > 15) return UE;
+           const XE = 10 ** mE;
+           return function(EE) {
+             this._ += EE[0];
+             for (let mE = 1, uE = EE.length; mE < uE; ++mE) this._ += Math.round(arguments[mE] * XE) / XE + EE[mE]
+           }
+         }(EE)
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L670-L671` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R20376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L20376-L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/151.js#L20376-L20390) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/151.js#L670-L671)

```diff
-   9998: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   9029: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => pE
+     });
+     var uE = !0,
+       OE = "Invariant failed";
+ 
+     function pE(EE, mE) {
+       if (!EE) {
+         if (uE) throw new Error(OE);
+         var XE = "function" === typeof mE ? mE() : mE,
+           pE = XE ? "".concat(OE, ": ").concat(XE) : OE;
+         throw new Error(pE)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152];
+ export const ids = [152, 702];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L17` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L5) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L17)

```diff
-   39142: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       f: () => He,
-       j: () => le,
-       n: () => Qe,
-       o: () => Re,
-       p: () => he
-     });
-     var Me = Ne(64),
-       qe = Ne(1665),
-       ye = Ne(23);
-     let Ye = !1;
-     const te = new qe.e;
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L19-L23` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L7) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L19-L23)

```diff
-     function le() {
-       const [ee, Pe] = (0, Me.useState)(Ye);
-       return (0, Me.useEffect)((() => (Pe(Ye), te.add(Pe))), []), ee
-     }
-     const se = 800;
+     function OE() {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L25-L28` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L9-L16) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L25-L28)

```diff
-     function Qe(ee) {
-       return de(ee + se)
-     }
-     const xe = 600;
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
+         }
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L30-L85` → after: `L18-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L18-L45) · [Before (L30-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L30-L85)

```diff
-     function Re(ee) {
-       return de(ee + xe)
-     }
-     let Le = 0,
-       me = 0;
- 
-     function he(ee) {
-       (0, Me.useEffect)((() => {
-         if (ee) return Xe(Le + 1, me), () => {
-           Xe(Le - 1, me)
-         }
-       }), [ee])
-     }
- 
-     function ue(ee) {
-       (0, Me.useEffect)((() => {
- ... (40 more removed lines; see GitHub link above)
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L88-L90` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L48-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L48-L56) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L88-L90)

```diff
-   39123: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => qe
+   8044: (EE, mE, XE) => {
+     EE.exports = XE(8052)()
+   },
+   8061: EE => {
+     EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   10075: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => CE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L92-L471` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L58-L64) · [Before (L92-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L92-L471)

```diff
-     var Me = Ne(39129);
- 
-     function qe() {
-       return (0, Me.d)("Leave current game and play recording?")
-     }
-   },
-   39135: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ye,
-       f: () => te,
-       g: () => Ye
-     });
-     var Me = Ne(1834),
-       qe = Ne(12995);
-     const ye = "Failed to load recording";
- 
- ... (364 more removed lines; see GitHub link above)
+     var uE = XE(2050),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(10077),
+       UE = XE(10056),
+       DE = XE(7930),
+       qE = XE(1412);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L475-L516` → after: `L68-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L68-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L68-L78) · [Before (L475-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L475-L516)

```diff
-         websocketUrl: ee,
-         replay: Pe
-       } = Me.gameBridge.latest("connectedGame");
-       return null !== ee && !Pe
-     }
-     async function de(ee) {
-       (0, te.h)(!0), await (0, le.e)(ee.bytes, ee.source), Me.gameBridge.send("setReplayPlaying", !0)
-     }
-   },
-   7976: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Re
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(1874),
- ... (26 more removed lines; see GitHub link above)
+         t: EE
+       } = (0, pE.F)(), mE = (0, uE.useNavigatePreserveSearch)();
+       return (0, UE.e)(), (0, qE.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, qE.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, qE.jsx)(OE.d, {
+             onClick: () => {
+               mE(DE.X)
+             },
+             children: EE("shaderPackListing:backToPacks")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L518-L522` → after: `L80-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/152.js#L80-L89) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/152.js#L518-L522)

```diff
-         }), Re.failed && (0, xe.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, xe.jsx)(ye.b, {
-             name: "face-dizzy"
-           })
+         }), (0, qE.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: EE("shaderPackListing:publishTitle")
+         }), (0, qE.jsx)(lE.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: EE => {
+             mE((0, DE.ab)(EE.packId), {
+               replace: !0
+             })
+           }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L19148` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L35) · [Before (L4-L19148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L19148)

```diff
-   42319: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Xe,
-       g: () => Ze,
-       k: () => Se,
-       o: () => He,
-       s: () => Fe
-     });
-     var Me = Ne(64),
-       qe = Ne(80),
-       ye = Ne(4045),
-       Ye = Ne(41868),
-       te = Ne(12828),
-       le = Ne(2640),
-       se = Ne(4959),
-       Qe = Ne(1723),
- ... (19129 more removed lines; see GitHub link above)
+   10171: (EE, mE, XE) => {
+     function uE(EE) {
+       return uE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
+         return typeof EE
+       } : function(EE) {
+         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
+       }, uE(EE)
+     }
+     Object.defineProperty(mE, "__esModule", {
+       value: !0
+     }), mE.default = void 0;
+     var OE = IE(XE(1392)),
+       pE = function(EE, mE) {
+         if (!mE && EE && EE.__esModule) return EE;
+         if (null === EE || "object" !== uE(EE) && "function" !== typeof EE) return {
+           default: EE
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19151-L19153` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L38-L43) · [Before (L19151-L19153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19151-L19153)

```diff
-       (0, qe.d)("shotDamageToShow", ee);
-       const Pe = (0, Me.j)(ee);
-       (0, ye.i)("yourAttackHit", Pe), (0, ye.i)("localGunHitmarker", ee), (0, ye.i)("damagedByOtherPlayer", Pe)
+       if ("function" !== typeof WeakMap) return null;
+       var mE = new WeakMap,
+         XE = new WeakMap;
+       return (CE = function(EE) {
+         return EE ? XE : mE
+       })(EE)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19170-L19227` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L47-L49) · [Before (L19170-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19170-L19227)

```diff
-       let {
-         label: Pe,
-         icon: Ne,
-         placeholder: qe,
-         onSubmit: xe
-       } = ee;
-       const Re = (0, Me.useRef)(null),
-         [Le, me] = (0, Me.useState)(""),
-         [he, ue] = (0, Me.useState)("Enter"),
-         [He, Xe] = (0, Me.useState)(null);
-       (0, Me.useEffect)((() => {
-         if ("Success" !== he && "Error" !== he) return;
-         const ee = setTimeout((() => {
-           "Success" === he && Re.current && (Re.current.value = "", me("")), ue("Enter")
-         }), "Success" === he ? 1e3 : 4e3);
-         return () => {
- ... (42 more removed lines; see GitHub link above)
+       return EE && EE.__esModule ? EE : {
+         default: EE
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19248-L19280` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L52-L74) · [Before (L19248-L19280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19248-L19280)

```diff
-     function xe(ee) {
-       let {
-         visibility: Pe,
-         onPick: Ne
-       } = ee;
-       const {
-         t: qe
-       } = (0, Ye.D)(), xe = (0, Me.useRef)([]);
-       return (0, le.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": qe("worldSocial:whoCanJoin"),
-         children: Qe.map(((ee, Me) => {
-           const Ye = ee === Pe;
-           return (0, le.jsxs)("button", {
-             ref: ee => {
- ... (17 more removed lines; see GitHub link above)
+     function cE(EE, mE) {
+       var XE = "undefined" !== typeof Symbol && EE[Symbol.iterator] || EE["@@iterator"];
+       if (!XE) {
+         if (Array.isArray(EE) || (XE = function(EE, mE) {
+             if (!EE) return;
+             if ("string" === typeof EE) return LE(EE, mE);
+             var XE = Object.prototype.toString.call(EE).slice(8, -1);
+             "Object" === XE && EE.constructor && (XE = EE.constructor.name);
+             if ("Map" === XE || "Set" === XE) return Array.from(EE);
+             if ("Arguments" === XE || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(XE)) return LE(EE, mE)
+           }(EE)) || mE && EE && "number" === typeof EE.length) {
+           XE && (EE = XE);
+           var uE = 0,
+             OE = function() {};
+           return {
+             s: OE,
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19282-L19331` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L76-L77) · [Before (L19282-L19331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19282-L19331)

```diff
-             children: [(0, le.jsx)("span", {
-               className: "WorldSocialTileIcon",
-               children: (0, le.jsx)(te.b, {
-                 name: se[ee]
-               })
-             }), (0, le.jsxs)("span", {
-               className: "WorldSocialTileText",
-               children: [(0, le.jsx)("span", {
-                 className: "WorldSocialTileTitle",
-                 children: qe(`worldSocial:${ee}`)
-               }), (0, le.jsx)("span", {
-                 className: "WorldSocialTileDescription",
-                 children: qe(`worldSocial:${ee}Description`)
-               })]
-             })]
-           }, ee)
- ... (34 more removed lines; see GitHub link above)
+             e: function(EE) {
+               throw EE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19333-L19405` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L79) · [Before (L19333-L19405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19333-L19405)

```diff
-             children: [Ne, (0, Ye.jsx)("label", {
-               className: "WhitelistTickRowTick",
-               children: (0, Ye.jsx)(ye.e, {
-                 checked: Pe.on,
-                 disabled: !1,
-                 ariaLabel: le("worldSocial:letJoin", {
-                   playerName: te.playerSocialPreview.name
-                 }),
-                 onChange: ee => {
-                   Pe.onChange(ee.target.checked)
-                 }
-               })
-             })]
-           })
-         })
-       })
- ... (57 more removed lines; see GitHub link above)
+             f: OE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19467-L19597` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L84-L85) · [Before (L19467-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19467-L19597)

```diff
-     }
- 
-     function Re(ee) {
-       let {
-         player: Pe,
-         isFriend: Ne = !1,
-         status: Me,
-         showLocation: le = void 0 === Me,
-         tR: xe,
-         onSendFriendRequest: Re,
-         actions: Le,
-         zIndex: me
-       } = ee;
-       const {
-         t: he
-       } = (0, qe.D)();
- ... (115 more removed lines; see GitHub link above)
+       var pE, lE = !0,
+         UE = !1;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19599-L19629` → after: `L87-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L87-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L87-L102) · [Before (L19599-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19599-L19629)

```diff
-         settings: Ne,
-         loading: le,
-         answered: Qe,
-         retry: Xe,
-         refresh: de,
-         change: async function(Pe, Ne) {
-           let {
-             quiet: Me = !1,
-             onAnswer: Ye
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const te = Re.current;
-           if (null === te) return !1;
-           Ve(Ne(te)), me.current > 0 && (he.current = !0), me.current++;
-           const le = await qe.c.setSocialSettings(ee, Pe);
-           me.current--;
-           const se = !("error" in le);
- ... (15 more removed lines; see GitHub link above)
+         s: function() {
+           XE = XE.call(EE)
+         },
+         n: function() {
+           var EE = XE.next();
+           return lE = EE.done, EE
+         },
+         e: function(EE) {
+           UE = !0, pE = EE
+         },
+         f: function() {
+           try {
+             lE || null == XE.return || XE.return()
+           } finally {
+             if (UE) throw pE
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19659-L19662` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L107-L109) · [Before (L19659-L19662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19659-L19662)

```diff
-     function ye(ee, Pe, Ne) {
-       const qe = [],
-         ye = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
-       for (const Ye of [...ye, ...Pe]) Me(qe, Ye) || Me(Ne, Ye) || qe.push(Ye);
+     function LE(EE, mE) {
+       (null == mE || mE > EE.length) && (mE = EE.length);
+       for (var XE = 0, uE = new Array(mE); XE < mE; XE++) uE[XE] = EE[XE];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19667-L19688` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L114-L116) · [Before (L19667-L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19667-L19688)

```diff
-       return null === ee || void 0 === ee || !ee.canManage || Me(ee.whitelist, Pe) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
-     }
- 
-     function te(ee) {
-       if (null === ee) return !0;
-       const {
-         visibility: Pe
-       } = ee;
-       return "public" === Pe || "unlisted" === Pe || "whitelist" === Pe && ee.canManage
-     }
- 
-     function le(ee, Pe, Ne) {
-       if (Ne) {
-         const Ne = Pe.filter((Pe => !Me(ee.whitelist, Pe)));
-         return {
-           ...ee,
- ... (6 more removed lines; see GitHub link above)
+       for (var XE = 0; XE < mE.length; XE++) {
+         var uE = mE[XE];
+         uE.enumerable = uE.enumerable || !1, uE.configurable = !0, "value" in uE && (uE.writable = !0), Object.defineProperty(EE, uE.key, uE)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19693-L19695` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L121-L123) · [Before (L19693-L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19693-L19695)

```diff
-       const Ne = [];
-       for (let Me = 0; Me < ee.length; Me += Pe) Ne.push(ee.slice(Me, Me + Pe));
-       return Ne
+       return eE = Object.setPrototypeOf || function(EE, mE) {
+         return EE.__proto__ = mE, EE
+       }, eE(EE, mE)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19721-L19723` → after: `L127-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L127-L147) · [Before (L19721-L19723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19721-L19723)

```diff
-       if (ee !== qe) {
-         qe = ee;
-         for (const ee of ye) ee()
+       var mE = function() {
+         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
+         if (Reflect.construct.sham) return !1;
+         if ("function" === typeof Proxy) return !0;
+         try {
+           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
+         } catch (EE) {
+           return !1
+         }
+       }();
+       return function() {
+         var XE, OE = oE(EE);
+         if (mE) {
+           var pE = oE(this).constructor;
+           XE = Reflect.construct(OE, arguments, pE)
+         } else XE = OE.apply(this, arguments);
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19728-L19731` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L152) · [Before (L19728-L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19728-L19731)

```diff
-       ye.push(ee)
-     }
- 
-     function le() {
+       if (void 0 === EE) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19741-L19746` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L157-L159) · [Before (L19741-L19746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19741-L19746)

```diff
-       se.push(ee)
-     }
- 
-     function Re() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return qe || (0, Me.isTextEntry)(ee)
+       return oE = Object.setPrototypeOf ? Object.getPrototypeOf : function(EE) {
+         return EE.__proto__ || Object.getPrototypeOf(EE)
+       }, oE(EE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19756-L19780` → after: `L162-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L162-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L162-L200) · [Before (L19756-L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19756-L19780)

```diff
-     function ye() {
-       const ee = (0, qe.j)("lobbyLeaderboardInfo");
-       return (0, Me.useMemo)((() => function(ee) {
-         if (null === ee) return null;
-         const Pe = Object.entries(ee),
-           Ne = Pe.filter((ee => {
-             let [, Pe] = ee;
-             return void 0 !== Pe
-           }));
-         if (Ne.length === Pe.length) return ee;
-         const Me = Object.fromEntries(Ne),
-           qe = Object.keys(ee).filter((ee => !Object.hasOwn(Me, ee)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${qe.join(", ")}`), Me
-       }(ee)), [ee])
-     }
-   },
- ... (9 more removed lines; see GitHub link above)
+     function JE(EE, mE, XE) {
+       return mE in EE ? Object.defineProperty(EE, mE, {
+         value: XE,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : EE[mE] = XE, EE
+     }
+     var TE = {
+         orientation: {
+           horizontal: {
+             dimension: "width",
+             direction: "left",
+             reverseDirection: "right",
+             coordinate: "x"
+           },
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19782-L19797` → after: `L202-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L202-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L202-L446) · [Before (L19782-L19797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19782-L19797)

```diff
-     function le() {
-       const ee = (0, te.useNavigatePreserveSearch)(),
-         {
-           gameNameWithVariation: Pe,
-           review: Ne
-         } = (0, ye.m)("connectedGame");
-       return () => {
-         Ne ? (0, te.navigateToHomePage)() : (0, Ye.sb)((() => {
-           (0, qe.l)("inGameReplay"), ee((0, Me.c)(Pe))
-         }), "video_start")
-       }
-     }
-   },
-   42049: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => qe
+         function lE(EE, mE) {
+           var XE;
+           return function(EE, mE) {
+             if (!(EE instanceof mE)) throw new TypeError("Cannot call a class as a function")
+           }(this, lE), JE(PE(XE = pE.call(this, EE, mE)), "handleFormat", (function(EE) {
+             var mE = XE.props.format;
+             return mE ? mE(EE) : EE
+           })), JE(PE(XE), "handleUpdate", (function() {
+             if (XE.slider) {
+               var EE = XE.props.orientation,
+                 mE = (0, DE.capitalize)(TE.orientation[EE].dimension),
+                 uE = XE.slider["offset".concat(mE)],
+                 OE = XE.handle["offset".concat(mE)];
+               XE.setState({
+                 limit: uE - OE,
+                 grab: OE / 2
+ ... (229 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19799-L19822` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L448-L449) · [Before (L19799-L19822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19799-L19822)

```diff
-     const Me = [{
-       maxDist: 30,
-       timeBetweenSoftChecks: 1e3,
-       softUpdateDist: 2,
-       hardUpdateDist: 10
-     }, {
-       maxDist: 200,
-       timeBetweenSoftChecks: 2e3,
-       softUpdateDist: 5,
-       hardUpdateDist: 20
-     }, {
-       maxDist: 1 / 0,
-       timeBetweenSoftChecks: 5e3,
-       softUpdateDist: 30,
-       hardUpdateDist: 100
-     }];
- ... (8 more removed lines; see GitHub link above)
+     var bE = yE;
+     mE.default = bE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19824-L19867` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L451-L457) · [Before (L19824-L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19824-L19867)

```diff
-   42333: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => xe,
-       e: () => Re
-     });
-     var Me = Ne(755),
-       qe = Ne(37),
-       ye = Ne(12995);
-     const Ye = "replayFileKeptForReload",
-       te = "replayFileKeptForReloadAt",
-       le = "replayFileKeptForReloadTab",
-       se = 3e5,
-       Qe = 5e3;
-     async function xe(ee, Pe) {
-       const Ne = Date.now(),
-         ye = {
- ... (28 more removed lines; see GitHub link above)
+   10162: (EE, mE, XE) => {
+     var uE;
+     mE.e = void 0;
+     var OE = ((uE = XE(10171)) && uE.__esModule ? uE : {
+       default: uE
+     }).default;
+     mE.e = OE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19869-L19882` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L459-L465) · [Before (L19869-L19882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19869-L19882)

```diff
-   42326: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Me,
-       h: () => ye,
-       k: () => qe
-     });
-     const Me = [9];
- 
-     function qe(ee) {
-       return Me.includes(ee)
-     }
- 
-     function ye(ee) {
-       return null !== ee && ee >= 3 && ee < Me[0]
+   10179: (EE, mE) => {
+     Object.defineProperty(mE, "__esModule", {
+       value: !0
+     }), mE.capitalize = function(EE) {
+       return EE.charAt(0).toUpperCase() + EE.substr(1)
+     }, mE.clamp = function(EE, mE, XE) {
+       return Math.min(Math.max(EE, mE), XE)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19885-L19891` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L468-L469) · [Before (L19885-L19891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19885-L19891)

```diff
-   42323: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Ye,
-       g: () => ye,
-       j: () => qe
-     });
-     const Me = [.25, .5, 1, 2, 4, 8, 16];
+   8052: (EE, mE, XE) => {
+     var uE = XE(8061);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19893-L19897` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L471) · [Before (L19893-L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19893-L19897)

```diff
-     function qe(ee, Pe) {
-       const Ne = Me;
-       let qe = Ne.indexOf(ee);
-       return -1 === qe && (qe = Ne.findIndex((Pe => Pe >= ee)), -1 === qe && (qe = Ne.length - 1)), "up" === Pe ? Ne[Math.min(qe + 1, Ne.length - 1)] : Ne[Math.max(qe - 1, 0)]
-     }
+     function OE() {}
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19899-L19901` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L473-L480) · [Before (L19899-L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19899-L19901)

```diff
-     function ye(ee) {
-       return ee <= Me[0]
-     }
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
+         }
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19903-L19904` → after: `L482-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L482-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L482-L509) · [Before (L19903-L19904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19903-L19904)

```diff
-     function Ye(ee) {
-       return ee >= Me[Me.length - 1]
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19907-L19915` → after: `L512-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L512-L520) · [Before (L19907-L19915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19907-L19915)

```diff
-   41820: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Qe,
-       f: () => ye,
-       i: () => Re,
-       m: () => te,
-       p: () => le,
-       t: () => Le,
-       w: () => se
+   8044: (EE, mE, XE) => {
+     EE.exports = XE(8052)()
+   },
+   8061: EE => {
+     EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   10177: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => hE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19917-L19920` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L522-L523) · [Before (L19917-L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19917-L19920)

```diff
-     var Me = Ne(29),
-       qe = Ne(1818);
-     const ye = "clientGameKillfeedChanged";
-     let Ye = null;
+     var uE = function() {
+         if ("undefined" !== typeof Map) return Map;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19922-L19924` → after: `L525-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L525-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L525-L579) · [Before (L19922-L19924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19922-L19924)

```diff
-     function te() {
-       return (0, qe.f)() ? null : Ye
-     }
+         function EE(EE, mE) {
+           var XE = -1;
+           return EE.some((function(EE, uE) {
+             return EE[0] === mE && (XE = uE, !0)
+           })), XE
+         }
+         return function() {
+           function mE() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(mE.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+             },
+             enumerable: !0,
+             configurable: !0
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19926-L19928` → after: `L581-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L581-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L581-L583) · [Before (L19926-L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19926-L19928)

```diff
-     function le() {
-       Me.l.Dx(ye)
-     }
+             function pE() {
+               XE && (XE = !1, EE()), uE && DE()
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19930-L19936` → after: `L585-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L585-L587) · [Before (L19930-L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19930-L19936)

```diff
-     function se(ee) {
-       return Ye = ee, le(), () => {
-         Ye === ee && (Ye = null, le())
-       }
-     }
-     const Qe = "clientGameHeldItemLabelChanged";
-     let xe = null;
+             function UE() {
+               lE(pE)
+             }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19938-L19940` → after: `L589-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L589-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L589-L649) · [Before (L19938-L19940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19938-L19940)

```diff
-     function Re() {
-       return (0, qe.f)() ? null : xe
-     }
+             function DE() {
+               var EE = Date.now();
+               if (XE) {
+                 if (EE - OE < 2) return;
+                 uE = !0
+               } else XE = !0, uE = !1, setTimeout(UE, mE);
+               OE = EE
+             }
+             return DE
+           }(this.refresh.bind(this), 20)
+         }
+         return EE.prototype.addObserver = function(EE) {
+           ~this.observers_.indexOf(EE) || this.observers_.push(EE), this.connected_ || this.connect_()
+         }, EE.prototype.removeObserver = function(EE) {
+           var mE = this.observers_,
+             XE = mE.indexOf(EE);
+ ... (45 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19943-L19945` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L652) · [Before (L19943-L19945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19943-L19945)

```diff
-       return xe = ee, Me.l.Dx(Qe), () => {
-         xe === ee && (xe = null, Me.l.Dx(Qe))
-       }
+       return parseFloat(EE) || 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L19995-L20010` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L656-L659) · [Before (L19995-L20010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L19995-L20010)

```diff
-       return `team-${ee.iconName}`
-     }
-     const je = new Map;
-     for (const [Je, ve] of Object.entries(Fe)) {
-       const ee = Ze(ve),
-         Pe = Ve.x[Je];
-       Pe && je.set(Pe.toLowerCase(), {
-         icon: ee,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       for (var mE = [], XE = 1; XE < arguments.length; XE++) mE[XE - 1] = arguments[XE];
+       return mE.reduce((function(mE, XE) {
+         return mE + LE(EE["border-" + XE + "-width"])
+       }), 0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L20016-L20020` → after: `L663-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L663-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L663-L692) · [Before (L20016-L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L20016-L20020)

```diff
-       if (ee !== Ke) {
-         Ke = ee;
-         for (const ee of ze) ee()
-       }
-     }
+       var mE = EE.clientWidth,
+         XE = EE.clientHeight;
+       if (!mE && !XE) return cE;
+       var uE = IE(EE).getComputedStyle(EE),
+         OE = function(EE) {
+           for (var mE = {}, XE = 0, uE = ["top", "right", "bottom", "left"]; XE < uE.length; XE++) {
+             var OE = uE[XE],
+               pE = EE["padding-" + OE];
+             mE[OE] = LE(pE)
+           }
+           return mE
+         }(uE),
+         pE = OE.left + OE.right,
+         lE = OE.top + OE.bottom,
+         UE = LE(uE.width),
+         DE = LE(uE.height);
+ ... (14 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L20023-L20024` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L695-L698) · [Before (L20023-L20024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L20023-L20024)

```diff
-       var Pe;
-       return "string" === typeof ee && Ke && null !== (Pe = je.get(ee.toLowerCase())) && void 0 !== Pe ? Pe : null
+       return OE ? AE(EE) ? function(EE) {
+         var mE = EE.getBBox();
+         return oE(0, 0, mE.width, mE.height)
+       }(EE) : eE(EE) : cE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L20027-L20029` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L701-L706) · [Before (L20027-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L20027-L20029)

```diff
-     function De(ee) {
-       return ze.add(ee), () => {
-         ze.delete(ee)
+     function oE(EE, mE, XE, uE) {
+       return {
+         x: EE,
+         y: mE,
+         width: XE,
+         height: uE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L20032-L20052` → after: `L709-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L709-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/153.js#L709-L799) · [Before (L20032-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/153.js#L20032-L20052)

```diff
-   },
-   13953: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   22048: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   23959: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   23964: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   23970: ee => {
-     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
-   },
- ... (5 more removed lines; see GitHub link above)
+     var JE = function() {
+         function EE(EE) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = oE(0, 0, 0, 0), this.target = EE
+         }
+         return EE.prototype.isActive = function() {
+           var EE = PE(this.target);
+           return this.contentRect_ = EE, EE.width !== this.broadcastWidth || EE.height !== this.broadcastHeight
+         }, EE.prototype.broadcastRect = function() {
+           var EE = this.contentRect_;
+           return this.broadcastWidth = EE.width, this.broadcastHeight = EE.height, EE
+         }, EE
+       }(),
+       TE = function(EE, mE) {
+         var XE = function(EE) {
+           var mE = EE.x,
+             XE = EE.y,
+ ... (75 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4-L62` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L5-L14) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L4-L62)

```diff
-   38911: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Re
-     });
-     var Me = Ne(1623),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1993),
-       te = Ne(1989),
-       le = Ne(2842),
-       se = Ne(2610),
-       Qe = Ne(1411);
- 
-     function xe(ee) {
-       return Array.isArray(ee) ? ee.map((ee => "object" === typeof ee && "style" in ee && ee.style ? {
-         ...ee,
- ... (43 more removed lines; see GitHub link above)
+   41179: (EE, mE) => {
+     var XE = "anchor",
+       uE = [9875],
+       OE = "f13d",
+       pE = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     mE.b = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [576, 512, uE, OE, pE]
+     }, mE.f = mE.b
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L64-L66` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L16-L18) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L64-L66)

```diff
-   7982: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te
+   10471: (EE, mE) => {
+     Object.defineProperty(mE, "__esModule", {
+       value: !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L68-L95` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L20-L28) · [Before (L68-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L68-L95)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1411);
- 
-     function te(ee) {
-       let {
-         columns: Pe,
-         rows: Ne,
-         getRowKey: qe,
-         renderRow: te,
-         className: le
-       } = ee;
-       return (0, Ye.jsxs)("table", {
-         className: ye()("Table", le),
-         children: [(0, Ye.jsx)("thead", {
- ... (12 more removed lines; see GitHub link above)
+     var XE = "bolt",
+       uE = [9889, "zap"],
+       OE = "f0e7",
+       pE = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     mE.definition = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, OE, pE]
+     }, mE.faBolt = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L97-L136` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L30-L39) · [Before (L97-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L97-L136)

```diff
-   41820: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Qe,
-       f: () => ye,
-       i: () => Re,
-       m: () => te,
-       p: () => le,
-       t: () => Le,
-       w: () => se
-     });
-     var Me = Ne(29),
-       qe = Ne(1818);
-     const ye = "clientGameKillfeedChanged";
-     let Ye = null;
- 
-     function te() {
- ... (24 more removed lines; see GitHub link above)
+   10548: (EE, mE) => {
+     var XE = "circle",
+       uE = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       OE = "f111",
+       pE = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     mE.c = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [512, 512, uE, OE, pE]
+     }, mE.d = mE.c
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L138-L166` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L41-L50) · [Before (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L138-L166)

```diff
-   65917: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ye,
-       f: () => Ye
-     });
-     var Me = Ne(29),
-       qe = Ne(1895);
-     class ye {
-       constructor(ee, Pe) {
-         this.sliceEvent = ee, this.slices = Pe, this.seq = 0
-       }
-       get(ee) {
-         return this.slices[ee]
-       }
-       set(ee, Pe) {
-         this.slices[ee] = Pe, Me.l.Dx(this.sliceEvent(ee), Pe, !0)
- ... (13 more removed lines; see GitHub link above)
+   41181: (EE, mE) => {
+     var XE = "cloud",
+       uE = [9729],
+       OE = "f0c2",
+       pE = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     mE.d = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [576, 512, uE, OE, pE]
+     }, mE.e = mE.d
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L168-L197` → after: `L52-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L52-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L52-L61) · [Before (L168-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L168-L197)

```diff
-   65967: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => te
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(41984),
-       Ye = Ne(1411);
- 
-     function te(ee) {
-       let {
-         place: Pe,
-         hidden: Ne = !1,
-         children: Me
-       } = ee;
-       return "OverHotbar" !== Pe ? (0, Ye.jsx)("div", {
- ... (14 more removed lines; see GitHub link above)
+   41183: (EE, mE) => {
+     var XE = "club",
+       uE = [9827],
+       OE = "f327",
+       pE = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     mE.c = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [512, 512, uE, OE, pE]
+     }, mE.f = mE.c
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L199-L279` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L63-L72) · [Before (L199-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L199-L279)

```diff
-   65899: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Ye,
-       f: () => le
-     });
-     var Me = Ne(65903),
-       qe = Ne(46244),
-       ye = Ne(29);
-     const Ye = "clientGame:mapVote";
-     class te {
-       constructor(ee, Pe) {
-         this.Dx = ee, this.api = Pe, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ee => {
-           this.unsent = !0, this.set({
- ... (65 more removed lines; see GitHub link above)
+   41190: (EE, mE) => {
+     var XE = "diamond",
+       uE = [9830],
+       OE = "f219",
+       pE = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     mE.e = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [512, 512, uE, OE, pE]
+     }, mE.g = mE.e
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L281-L283` → after: `L74-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L74-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L74-L120) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L281-L283)

```diff
-   65956: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => MP
+   10872: (EE, mE) => {
+     var XE = "flag",
+       uE = [127988, 61725],
+       OE = "f024",
+       pE = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     mE.e = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, OE, pE]
+     }, mE.h = mE.e
+   },
+   11013: (EE, mE) => {
+     var XE = "heart",
+       uE = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       OE = "f004",
+       pE = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L285-L315` → after: `L122-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L122-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L122-L215) · [Before (L285-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L285-L315)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(65903),
-       te = Ne(41984),
-       le = Ne(1874),
-       se = Ne(38911),
-       Qe = Ne(2734),
-       xe = Ne(2723),
-       Re = Ne(7976),
-       Le = Ne(1623),
-       me = Ne(4205),
-       he = Ne(2614),
-       ue = Ne(7020),
-       He = Ne(5353),
-       Xe = Ne(1966),
- ... (15 more removed lines; see GitHub link above)
+     var XE = "plus",
+       uE = [10133, 61543, "add"],
+       OE = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     mE.definition = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, "2b", OE]
+     }, mE.faPlus = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = "2b", mE.svgPathData = OE, mE.aliases = uE
+   },
+   11528: (EE, mE) => {
+     var XE = "snowflake",
+       uE = [10052, 10054],
+       OE = "f2dc",
+       pE = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     mE.c = {
+       prefix: "fas",
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L318-L336` → after: `L218-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L218-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L218-L294) · [Before (L318-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L318-L336)

```diff
-     new RegExp("^[A-Za-z0-9_-]{1,64}$");
- 
-     function Je(ee) {
-       var Pe;
-       let Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : De;
-       return null !== (Pe = (0, ke.e)(Ne, ee)) && void 0 !== Pe ? Pe : null
-     }
-     var ve = Ne(46244),
-       pe = Ne(2308),
-       Ae = Ne(4706);
-     var ne = Ne(4217),
-       Ue = Ne(2640),
-       we = Ne(1775),
-       Ee = Ne(1600),
-       Te = Ne(4620),
-       oe = Ne(1411);
- ... (3 more removed lines; see GitHub link above)
+     var uE = (mE = EE.exports = XE).code = mE.codes = {
+         backspace: 8,
+         tab: 9,
+         enter: 13,
+         shift: 16,
+         ctrl: 17,
+         alt: 18,
+         "pause/break": 19,
+         "caps lock": 20,
+         esc: 27,
+         space: 32,
+         "page up": 33,
+         "page down": 34,
+         end: 35,
+         home: 36,
+         left: 37,
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L338-L341` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L296) · [Before (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L338-L341)

```diff
-     function Be() {
-       var ee, Pe;
-       return null !== (ee = null === (Pe = Je(Ye.e)) || void 0 === Pe ? void 0 : Pe.price) && void 0 !== ee ? ee : null
-     }
+     function OE() {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L343-L411` → after: `L298-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L298-L303) · [Before (L343-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L343-L411)

```diff
-     function Ce(ee, Pe, Ne, qe) {
-       const {
-         t: ye
-       } = (0, je.D)(), [te, le] = (0, Me.useState)(!1), [se, Qe] = (0, Me.useState)(!1), xe = qe && "open" === (null === ee || void 0 === ee ? void 0 : ee[0]) ? ee[1] : null, Re = qe && "pending" === (null === ee || void 0 === ee ? void 0 : ee[0]);
-       (0, Me.useEffect)((() => {
-         if (!qe) return;
-         Pe.showAddMap(!0);
-         const ee = setInterval((() => {
-           Pe.showAddMap(!0)
-         }), ge);
-         return () => {
-           clearInterval(ee), Pe.showAddMap(!1)
-         }
-       }), [qe, Pe]), (0, Me.useEffect)((() => {
-         if (!se) return;
-         const ee = setTimeout((() => {
- ... (53 more removed lines; see GitHub link above)
+     function pE() {}
+     pE.resetWarningCache = OE, EE.exports = function() {
+       function EE(EE, mE, XE, OE, pE, lE) {
+         if (lE !== uE) {
+           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw UE.name = "Invariant Violation", UE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L741-L842` → after: `L307-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L307-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L307-L334) · [Before (L741-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L741-L842)

```diff
-     function qP(ee) {
-       let {
-         map: Pe,
-         chance: Ne,
-         mine: qe,
-         onVote: Ye,
-         showHeads: te,
-         imageDir: se,
-         mutationLabel: Qe,
-         addShown: xe
-       } = ee;
-       const {
-         t: me
-       } = (0, je.D)(), [he, ue, He, , Xe, , , de, Ve, Fe] = Pe, [Se, Ze] = (0, Me.useState)(!1);
-       return (0, oe.jsxs)(Le.e, {
-         as: "button",
- ... (86 more removed lines; see GitHub link above)
+       function mE() {
+         return EE
+       }
+       EE.isRequired = EE;
+       var XE = {
+         array: EE,
+         bigint: EE,
+         bool: EE,
+         func: EE,
+         number: EE,
+         object: EE,
+         string: EE,
+         symbol: EE,
+         any: EE,
+         arrayOf: mE,
+         element: EE,
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L845-L976` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L337-L338) · [Before (L845-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L845-L976)

```diff
-   65905: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       h: () => Le,
-       c: () => he,
-       e: () => me
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(1874),
-       Ye = Ne(1623),
-       te = Ne(1974),
-       le = Ne(7031),
-       se = Ne(7982),
-       Qe = Ne(4286),
-       xe = Ne(65913),
-       Re = Ne(1411);
- ... (116 more removed lines; see GitHub link above)
+   8044: (EE, mE, XE) => {
+     EE.exports = XE(8052)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L978-L1021` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L340-L341) · [Before (L978-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L978-L1021)

```diff
-   66e3: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => se
-     });
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(1874),
-       Ye = Ne(1411);
-     const te = 19,
-       le = 2 * Math.PI * te;
- 
-     function se(ee) {
-       let {
-         secondsLeft: Pe,
-         totalSeconds: Ne,
-         done: Me,
- ... (28 more removed lines; see GitHub link above)
+   8061: EE => {
+     EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1023` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L343) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L1023)

```diff
-   65993: (ee, Pe, Ne) => {
+   42003: (EE, mE, XE) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1027-L1124` → after: `L347-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L347-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L347-L353) · [Before (L1027-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L1027-L1124)

```diff
-     var Me = Ne(1874),
-       qe = Ne(1623),
-       ye = Ne(66e3),
-       Ye = Ne(65913),
-       te = Ne(1411);
- 
-     function le(ee) {
-       let {
-         killerId: Pe,
-         eyebrow: Ne,
-         title: le,
-         detail: se,
-         state: Qe
-       } = ee;
-       return (0, te.jsxs)(qe.e, {
-         level: 3,
- ... (82 more removed lines; see GitHub link above)
+     var uE = XE(86);
+     const OE = uE.useLayoutEffect;
+     const pE = function(EE) {
+       var mE = (0, uE.useRef)(EE);
+       return OE((function() {
+         mE.current = EE
+       })), mE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1126-L1146` → after: `L355-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L355-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L355-L366) · [Before (L1126-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L1126-L1146)

```diff
- 
-     function ye(ee, Pe) {
-       (0, Me.b)(null === Pe ? null : ee, Pe, qe)
-     }
-   },
-   65973: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => qe
-     });
-     var Me = Ne(64);
- 
-     function qe(ee) {
-       const [Pe, Ne] = (0, Me.useReducer)((ee => ee + 1), 0);
-       (0, Me.useEffect)((() => {
-         const Pe = ee - performance.now();
-         if (0 === ee || Pe <= 0) return;
- ... (5 more removed lines; see GitHub link above)
+     var lE = function(EE) {
+       var mE = pE(EE);
+       (0, uE.useEffect)((function() {
+         var EE = function(EE) {
+           var XE;
+           if (null != mE.current && (XE = mE.current(EE)), EE.defaultPrevented && (EE.returnValue = ""), "string" === typeof XE) return EE.returnValue = XE, XE
+         };
+         return window.addEventListener("beforeunload", EE),
+           function() {
+             window.removeEventListener("beforeunload", EE)
+           }
+       }), [])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1149-L1165` → after: `L369-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L369-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/154.js#L369-L482) · [Before (L1149-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/154.js#L1149-L1165)

```diff
-   65903: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => te,
-       f: () => ye,
-       h: () => Ye,
-       j: () => Me,
-       m: () => qe
-     });
-     const Me = "lobbyMapVote";
- 
-     function qe(ee, Pe) {
-       const Ne = ee.reduce(((ee, Pe) => ee + Pe[5]), 0);
-       return 0 === Ne ? 0 === ee.length ? 0 : Math.round(100 / ee.length) : Math.round(ee[Pe][5] / Ne * 100)
-     }
-     const ye = "lobbyMapAdd",
-       Ye = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   41910: EE => {
+     var mE, XE = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       uE = /OS X/.test(XE),
+       OE = /Opera/.test(XE),
+       pE = !/like Gecko/.test(XE) && !OE,
+       lE = EE.exports = {
+         0: uE ? "<menu>" : "<UNK>",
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155];
+ export const ids = [155, 156];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L358` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L4) · [Before (L4-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L4-L358)

```diff
-   8013: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Re,
-       e: () => xe,
-       g: () => Le
-     });
-     var Me = Ne(1623),
-       qe = (Ne(8019), Ne(1535)),
-       ye = Ne(1373),
-       Ye = Ne.n(ye),
-       te = Ne(1847),
-       le = (Ne(64), Ne(6840)),
-       se = Ne(1874),
-       Qe = Ne(1411);
- 
-     function xe(ee) {
- ... (339 more removed lines; see GitHub link above)
+   8074: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L361-L362` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L7) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L361-L362)

```diff
-       f: () => ue,
-       j: () => Xe
+       h: () => pE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L364-L459` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L17) · [Before (L364-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L364-L459)

```diff
-     Ne(64);
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(449),
-       Ye = Ne(7145),
-       te = Ne(792),
-       le = Ne(8013),
-       se = Ne(5255),
-       Qe = Ne(1874),
-       xe = Ne(1535),
-       Re = Ne(8028),
-       Le = Ne(1623),
-       me = Ne(1411);
- 
-     function he(ee) {
-       let {
- ... (80 more removed lines; see GitHub link above)
+     var uE = XE(1547),
+       OE = XE(2032);
+     async function pE(EE, mE) {
+       try {
+         return await OE.b.getGame(EE, mE, !0)
+       } catch (XE) {
+         if ((0, OE.c)(XE)) throw XE;
+         return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L461-L499` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L19-L22) · [Before (L461-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L461-L499)

```diff
- 
-     function Xe(ee) {
-       var Pe, Ne;
-       let {
-         schematicData: Me,
-         updateSchematicData: qe,
-         publishFormEnabled: Qe,
-         formEnabled: Le
-       } = ee;
-       const {
-         t: ue
-       } = (0, xe.D)(), Xe = !Qe, de = {
-         tpRequests: {
-           isEnabled: () => !Me.disableTpRequests,
-           bZ: ee => qe("disableTpRequests", !ee)
-         },
- ... (23 more removed lines; see GitHub link above)
+     async function lE(EE) {
+       const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L501-L641` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L24-L27) · [Before (L501-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L501-L641)

```diff
-       };
-       return (0, me.jsxs)(me.Fragment, {
-         children: [!1 === Me.schematicContainsSpawnBlock && (0, me.jsx)("div", {
-           className: "ManageWarningBanner",
-           children: ue("worldBuilder:mustContainSpawnBlock")
-         }), (0, me.jsxs)("div", {
-           className: "ManageSettingsGrid",
-           children: [(0, me.jsxs)(he, {
-             icon: "globe",
-             title: ue("worldBuilder:worldRulesSection"),
-             disabled: !Le,
-             children: [(0, me.jsx)(He, {
-               label: ue("classic:defaultGamemode"),
-               caption: ue("classic:defaultGamemodeDescription"),
-               disabled: Xe,
-               children: (0, me.jsx)(se.d, {
- ... (125 more removed lines; see GitHub link above)
+       });
+       if (404 === mE.status || 403 === mE.status) return null;
+       if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
+       return await mE.json()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L644` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L30) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L644)

```diff
-   8002: (ee, Pe, Ne) => {
+   12910: (EE, mE, XE) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L646` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L32) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L646)

```diff
-       j: () => uP,
+       c: () => cE,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L649` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L35-L36) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L649)

```diff
-       m: () => HP
+       g: () => IE,
+       k: () => LE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L651-L742` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L38-L41) · [Before (L651-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L651-L742)

```diff
-     var Me = Ne(64),
-       qe = Ne(1834),
-       ye = Ne(1974),
-       Ye = Ne(2327),
-       te = Ne(1535),
-       le = Ne(1982),
-       se = Ne(1847),
-       Qe = Ne(1874),
-       xe = Ne(437),
-       Re = Ne(8004),
-       Le = Ne(8033),
-       me = Ne(1373),
-       he = Ne.n(me),
-       ue = Ne(2107),
-       He = Ne(2006),
-       Xe = Ne(3036),
- ... (76 more removed lines; see GitHub link above)
+     var uE = XE(739),
+       OE = XE(1575),
+       pE = XE(2429);
+     const lE = 5e3;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L745-L933` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L44) · [Before (L745-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L745-L933)

```diff
-       var Pe;
-       let {
-         schematicId: Ne,
-         hasReadUploadPolicy: qe,
-         onPolicyValidationError: le,
-         onThumbnailReady: se
-       } = ee;
-       const {
-         t: Re
-       } = (0, te.D)(), [Le, me] = (0, Me.useState)(null), [ue, He] = (0, Me.useState)(""), [Xe, de] = (0, Me.useState)(""), [Ve, Ze] = (0, Me.useState)(!0), [je, Ke] = (0, Me.useState)(!1), ze = (0, Me.useRef)(!1), [Je, Ee] = (0, Me.useState)(null), [Te, oe] = (0, Me.useState)(!1 … [truncated]
-         getRootProps: fe,
-         getInputProps: Ie,
-         isDragActive: ie
-       } = (0, Fe.e)({
-         accept: {
-           "image/*": ve
- ... (173 more removed lines; see GitHub link above)
+       return EE.code !== uE.o.REQUEST_TO_MATCHMAKING || !0 === EE.debugResult.zu ? null : void 0 !== EE.debugResult.error ? (0, pE.b)(EE.debugResult.error) ? "unreachable" : null : EE.message === uE.r || EE.message === uE.n ? "noServer" : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L937-L1159` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L47-L52) · [Before (L937-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L937-L1159)

```diff
-     function Be(ee) {
-       let {
-         schematicId: Pe,
-         ownedThumbnailCount: Ne,
-         onClose: qe,
-         onThumbnailReady: ye
-       } = ee;
-       const {
-         t: Ye
-       } = (0, te.D)(), {
-         userContext: se
-       } = (0, de.d)(), [Re, Le] = (0, Me.useState)(!1), [me, ue] = (0, Me.useState)(!1), [He, Xe] = (0, Me.useState)(!1), Ve = (0, Me.useRef)(), {
-         loading: Fe,
-         eligibility: We
-       } = (0, je.b)(), ke = (0, je.e)();
-       (0, Me.useEffect)((() => () => {
- ... (207 more removed lines; see GitHub link above)
+     function DE(EE, mE) {
+       return OE.d.errorWithCode(EE, uE.o.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== mE && Number.isFinite(mE) ? {
+           retryAfterMs: mE
+         } : {}
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1164-L1210` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L57-L59) · [Before (L1164-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1164-L1210)

```diff
-       var Pe;
-       let {
-         rejected: {
-           thumbnail: Ne,
-           rejection: Me
-         }
-       } = ee;
-       const {
-         t: qe
-       } = (0, te.D)(), ye = null !== (Pe = (0, Ie.e)(Oe, Me.policyId)) && void 0 !== Pe ? Pe : Oe["custom-game-bad-thumbnail"], Ye = new Date(Me.at).toLocaleDateString();
-       return (0, we.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, we.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== Ne.preview && (0, we.jsx)("img", {
-             src: Ne.preview,
- ... (31 more removed lines; see GitHub link above)
+       return OE.d.errorWithCode(String(EE), uE.o.REQUEST_TO_MATCHMAKING, {
+         error: EE,
+         severity: "medium"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1213` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L62) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1213)

```diff
-     var be = Ne(1541);
+     const CE = new WeakSet;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1216` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L65) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1216)

```diff
-       return null !== ee.preview ? ee.preview : ee.approved ? `${be.clientSideServerUrls.s3Url}/${(0,ue.d)(ee.id)}` : null
+       CE.add(EE)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1218-L1223` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L67-L69) · [Before (L1218-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1218-L1223)

```diff
- 
-     function PP(ee) {
-       return null !== ee.pendingKey ? {
-         pendingKey: ee.pendingKey
-       } : {
-         thumbnailId: ee.id
+     class cE {
+       constructor(EE, mE) {
+         this.joinSignal = EE, this.onWaiting = mE, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, CE.has(EE) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1225-L1293` → after: `L71-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L71-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L71-L95) · [Before (L1225-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1225-L1293)

```diff
-     }
- 
-     function NP(ee) {
-       var Pe, Ne;
-       let {
-         schematicData: Ye,
-         updateSchematicData: se,
-         publishFormEnabled: xe,
-         onClose: Re
-       } = ee;
-       const {
-         t: Le
-       } = (0, te.D)(), {
-         userContext: me,
-         isUserContextUpdating: ue
-       } = (0, de.d)(), Fe = (0, Xe.d)(), [Se, Ze] = (0, Me.useState)([]), [je, Ke] = (0, Me.useState)([]), [ze, We] = (0, Me.useState)(!0), [ke, De] = (0, Me.useState)(!1), [Je, ve] = (0, Me.useState)(null !== (Pe = Ye.customThumbnailId) && void 0 !== Pe ? Pe : null), [pe, Ae] =  … [truncated]
- ... (53 more removed lines; see GitHub link above)
+       async waitToAskAgain(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (this.joinSignal.aborted) return "left";
+         const XE = function(EE, mE) {
+             let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+             const uE = Math.min(Math.max(EE * 2 ** mE, 2e3), 15e3);
+             return Math.round(uE * (.75 + .5 * XE()))
+           }(EE, null === mE ? this.restartWaits : this.transientWaits),
+           uE = performance.now();
+         let OE;
+         return null === mE ? (this.deadline ??= uE + 18e4, OE = this.deadline) : (this.transientDeadline ??= mE + 6e4, OE = this.transientDeadline), uE + XE > OE ? "over" : (null === mE ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
+           function(EE, mE) {
+             if (mE.aborted) return Promise.resolve(!1);
+             return new Promise((XE => {
+               const uE = () => {
+                   clearTimeout(OE), XE(!1)
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1295-L1304` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L97-L98) · [Before (L1295-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1295-L1304)

```diff
- 
-       function Oe(ee) {
-         ve(ee), Ee.current = ee;
-         const Pe = Date.now() - Ue.current;
-         Pe >= 1e3 ? ie() : (Ge({
-           text: Le("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), Te.current || (Te.current = setTimeout((() => {
-           ie()
-         }), 1e3 - Pe)))
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1460-L1476` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L101-L104) · [Before (L1460-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1460-L1476)

```diff
-     var MP = Ne(3070),
-       qP = Ne(8096),
-       yP = Ne(8105),
-       YP = Ne(8110);
- 
-     function tP(ee) {
-       let {
-         schematicData: Pe,
-         setTexturePack: Ne,
-         initializeTexturePack: qe,
-         publishFormEnabled: ye
-       } = ee;
-       const {
-         t: Ye
-       } = (0, te.D)(), [le, se] = (0, Me.useState)(null), [Qe, xe] = (0, Me.useState)(null), [Re, Le] = (0, Me.useState)(!1), me = (0, Xe.d)(), ue = ye && !Re, He = Pe.customTexturePackKey;
- 
- ... (1 more removed lines; see GitHub link above)
+     async function LE(EE, mE, XE) {
+       let uE = EE,
+         pE = !1;
+       for (;;) {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1478-L1500` → after: `L106-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L106-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L106-L121) · [Before (L1478-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1478-L1500)

```diff
-         se(ee.metaData.id), xe(null !== (Pe = ee.metaData.fromFolderName) && void 0 !== Pe ? Pe : null), (ee.metaData.id !== MP.p.CUSTOM || ee.metaData.fromFolderName) && Ne(ee)
-       }
-       return (0, Me.useEffect)((() => {
-         He && (Le(!0), (0, qP.c)(He).then((ee => {
-           var Pe;
-           me.current && (ee ? (se(ee.metaData.id), xe(null !== (Pe = ee.metaData.fromFolderName) && void 0 !== Pe ? Pe : null), qe(ee)) : console.error(`No texture pack at ${He}`))
-         })).catch((ee => {
-           console.error("Error fetching texture pack: ", ee)
-         })).finally((() => {
-           Le(!1)
-         })))
-       }), [He, qe, me]), (0, we.jsxs)("div", {
-         className: "BloxdForm TexturePackSection",
-         children: [(0, we.jsx)("div", {
-           className: "SectionTitle",
-           children: Ye("customTexturePack:customTexturePack")
- ... (7 more removed lines; see GitHub link above)
+         if (!uE.result.isError()) return XE.placed(), uE;
+         const EE = uE.result.asError(),
+           {
+             retryAfterMs: qE,
+             ...CE
+           } = EE.debugResult,
+           IE = void 0 === qE ? UE(EE) : null;
+         if (void 0 === qE && null === IE) return uE;
+         const cE = await XE.waitToAskAgain(null !== qE && void 0 !== qE ? qE : lE, null === IE ? null : null !== (DE = uE.askedAt) && void 0 !== DE ? DE : uE.at);
+         if ("left" === cE) return null;
+         if ("over" === cE) {
+           if (null !== IE && !pE) return uE;
+           return {
+             result: OE.d.errorWithCode(EE.message, EE.code, {
+               ...CE,
+               serverWaitEnded: !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1502-L1698` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L123-L127) · [Before (L1502-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1502-L1698)

```diff
-             onClick: () => {
-               ue && (se(null), Ne(null), xe(null))
-             },
-             children: (0, we.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(MP.p).map((ee => (0, we.jsx)(yP.f, {
-             id: ee,
-             isSelected: ee === le,
-             setSelected: de,
-             disabled: !ue
-           }, ee)))]
-         }), le === MP.p.CUSTOM && (0, we.jsx)(YP.d, {
-           folderName: Qe,
-           onTexturePackUpdated: de,
- ... (181 more removed lines; see GitHub link above)
+             at: uE.at,
+             askedAt: uE.askedAt
+           }
+         }
+         pE ||= null !== IE, uE = await mE("unreachable" === IE)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1753-L1755` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L131-L133) · [Before (L1753-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1753-L1755)

```diff
-   8033: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => he
+   43936: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       gamePackSource: () => OE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1757-L1768` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L135) · [Before (L1757-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1757-L1768)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(1535),
-       te = Ne(1874),
-       le = Ne(1974),
-       se = Ne(1847),
-       Qe = Ne(1982),
-       xe = Ne(8041),
-       Re = Ne(1838),
-       Le = Ne(8057),
-       me = Ne(1411);
+     var uE = XE(8074);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1771-L1863` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L138-L140) · [Before (L1771-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1771-L1863)

```diff
-       let {
-         editor: Pe,
-         className: Ne,
-         publishRefusal: qe = null
-       } = ee;
-       const {
-         t: he
-       } = (0, Ye.D)(), {
-         schematicData: ue,
-         formEnabled: He,
-         publishFormEnabled: Xe,
-         publishSuspendedUntil: de
-       } = Pe, Ve = !He || !Xe, Fe = (0, Le.g)(), [Se, Ze] = (0, Me.useState)(!1), je = () => {
-         Ze(!1)
-       };
-       return (0, me.jsxs)("div", {
- ... (77 more removed lines; see GitHub link above)
+       return {
+         packKey: async mE => (await (0, uE.h)(EE, mE)).customTexturePackKey,
+         fetchPack: uE.d
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1877-L1881` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L144-L150) · [Before (L1877-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1877-L1881)

```diff
-   8057: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te,
-       e: () => le,
-       g: () => se
+   54771: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       fetchGuestContext: () => ME,
+       guestJoinTarget: () => yE,
+       guestJoinWithPack: () => AE,
+       guestPackForGame: () => eE,
+       invalidateGuestTrafficCode: () => TE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1883-L1886` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L152-L161) · [Before (L1883-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1883-L1886)

```diff
-     var Me = Ne(64),
-       qe = Ne(2006),
-       ye = Ne(1535),
-       Ye = Ne(1458);
+     var uE = XE(1575),
+       OE = XE(1547),
+       pE = XE(2032),
+       lE = XE(129),
+       UE = XE(41689),
+       DE = XE(12910),
+       qE = XE(1448),
+       CE = XE(41354),
+       IE = XE(43936),
+       cE = XE(43692);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1889-L1927` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L164) · [Before (L1889-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1889-L1927)

```diff
-       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: Pe
-       } = (0, Ye.d)(), [Ne, ye] = (0, Me.useState)((() => ({
-         loading: ee && Pe.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, Me.useEffect)((() => {
-           if (!ee || !Pe.isLoggedIn()) return void ye({
-             loading: !1,
-             eligibility: null
-           });
-           let Ne = !1;
-           return qe.c.getCreatorEligibility(Pe).then((ee => {
-             Ne || ye({
-               loading: !1,
- ... (23 more removed lines; see GitHub link above)
+       if (lE.featureFlags.useTurnstile) throw new CE.TurnstilePageError
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1931-L1940` → after: `L168-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L168-L170) · [Before (L1931-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1931-L1940)

```diff
-       const {
-         t: ee,
-         selectedLanguage: Pe
-       } = (0, ye.D)();
-       return (Ne, Me) => ee(Ne, {
-         date: (0, ye.g)(Pe.code, Ne, Me, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
-       })
+       return (0, qE.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       }).catch((EE => (console.warn("the guest context didn't load", EE), null)))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1942-L1956` → after: `L172-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L172-L178) · [Before (L1942-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1942-L1956)

```diff
- 
-     function se() {
-       const {
-         t: ee,
-         selectedLanguage: Pe
-       } = (0, ye.D)();
-       return Ne => {
-         const Me = "worldBuilder:publishSuspended";
-         return ee(Me, {
-           date: (0, ye.g)(Pe.code, Me, Ne, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
+     async function eE(EE, mE, XE, uE) {
+       try {
+         const OE = await XE;
+         if (null === OE) return void console.warn(`the texture pack step for ${EE} has no guest context: the pack in play stays`);
+         await mE.packForGame(EE, (0, IE.gamePackSource)(OE), uE)
+       } catch (OE) {
+         console.warn(`the texture pack step for ${EE} failed: the pack in play stays`, OE)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L1959-L2003` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L181-L184) · [Before (L1959-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L1959-L2003)

```diff
-   },
-   8130: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => de
-     });
-     var Me = Ne(64),
-       qe = Ne(120),
-       ye = Ne(767),
-       Ye = Ne(742),
-       te = Ne(3971),
-       le = Ne(2066),
-       se = Ne(23),
-       Qe = Ne(2640),
-       xe = Ne(2006),
-       Re = Ne(3112),
-       Le = Ne(1834),
- ... (29 more removed lines; see GitHub link above)
+     async function AE(EE, mE, XE, uE) {
+       LE();
+       const OE = ME();
+       return await XE(((mE, XE) => eE(EE, mE, OE, XE))), yE(EE, mE, uE(), await OE)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2005-L2061` → after: `L186-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L186-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L186-L239) · [Before (L2005-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L2005-L2061)

```diff
- 
-     function de(ee) {
-       var Pe, Ne;
-       let {
-         onNavigateAway: de,
-         inSourceWorld: Ve = !1,
-         canManage: Fe = !0,
-         presetGameCategory: Se = null
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const {
-         userContext: Ze
-       } = (0, he.d)(), je = (0, ue.useNavigatePreserveSearch)(), [Ke, ze] = (0, Me.useState)({
-         ...ee,
-         gameCategory: null !== Se && void 0 !== Se ? Se : ee.gameCategory
-       }), [We, ke] = (0, Me.useState)("Enter"), [De, Je] = (0, Me.useState)(void 0), [ve, pe] = (0, Me.useState)(!1), Ae = (0, Me.useRef)(Xe(ee, ee.gamePublished)), ne = (0, Me.useRef)(void 0), Ue = "Enter" === We, we = null !== (Pe = null === (Ne = (0, He.b)(Fe).eligibility) ||  … [truncated]
- 
- ... (41 more removed lines; see GitHub link above)
+     let PE = null,
+       oE = null;
+     async function JE() {
+       if ((null === PE || PE.hasExpired()) && (oE ??= (0, qE.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((EE => {
+           PE = EE
+         })).finally((() => {
+           oE = null
+         })), await oE), null === PE) throw new Error("no guest context to post as");
+       return PE.getMetricsCookies()
+     }
+     async function TE() {
+       var EE;
+       await (null === (EE = PE) || void 0 === EE ? void 0 : EE.invalidateTrafficCode())
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2063-L2089` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L241-L243) · [Before (L2063-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L2063-L2089)

```diff
-         schematicData: Ke,
-         updateSchematicData: oe,
-         setTexturePack: Je,
-         initializeTexturePack: ge,
-         updateState: We,
-         formEnabled: Ue,
-         publishFormEnabled: Ee,
-         hasUnsavedChanges: Te,
-         publishSuspendedUntil: we,
-         canEditSourceWorld: !Ve,
-         saveSchematic: re,
-         unpublishSchematic: function() {
-           Le.NotificationProvider.showPromptPopup({
-             icon: "rocket-launch",
-             title: "worldBuilder:unpublishAsGameConfirmTitle",
-             subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
- ... (11 more removed lines; see GitHub link above)
+         target: {
+           ...await (0, cE.d)(CE, AE, XE, !1),
+           postCookies: JE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2091-L2106` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L245-L246) · [Before (L2091-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L2091-L2106)

```diff
-         editSourceWorld: function() {
-           ke("Loading"), Re.c.getSourceWorld(Ke.schematicId).then((ee => {
-             Qe.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, se.l)("other"), je((0, qe.c)("classic", ee)), null === de || void 0 === de || de()
-           })).catch((ee => {
-             console.error("Failed to get source world:", ee), ke("Error"), setTimeout((() => {
-               ke("Enter")
-             }), 1e3)
-           }))
-         },
-         playGame: function() {
-           Qe.gameBridge.send("leaveGame", {
-             reloadPath: "/"
-           }), je(Ge()), null === de || void 0 === de || de()
-         }
+         matchedAt: ME,
+         freshMs: cE.b
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L2109-L2145` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/155.js#L249) · [Before (L2109-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/155.js#L2109-L2145)

```diff
-   },
-   8050: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => le
-     });
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(7086),
-       te = Ne(1411);
- 
-     function le(ee) {
-       let {
-         children: Pe,
-         className: Ne,
-         padDefaultFocus: qe = !1,
- ... (21 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/156.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/156.js#L4)

```diff
-   38364: (ee, Pe, Ne) => {
+   8074: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/156.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/156.js#L6)

```diff
-       b: () => le
+       d: () => lE,
+       h: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L8-L12` → after: `L9-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L9-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/156.js#L9-L34) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/156.js#L8-L12)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(7086),
-       te = Ne(1411);
+     var uE = XE(1547),
+       OE = XE(2032);
+     async function pE(EE, mE) {
+       try {
+         return await OE.b.getGame(EE, mE, !0)
+       } catch (XE) {
+         if ((0, OE.c)(XE)) throw XE;
+         return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
+       }
+     }
+     async function lE(EE) {
+       const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
+         headers: {
+           Accept: "application/json"
+         }
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L15-L29` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/156.js#L37-L40) · [Before (L15-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/156.js#L15-L29)

```diff
-       let {
-         locked: Pe,
-         children: Ne
-       } = ee;
-       const Me = (0, ye.useRef)(null),
-         le = (0, Ye.e)(Me, "y");
-       return (0, te.jsx)("div", {
-         ref: Me,
-         className: qe()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: le.before,
-           CreateCustomLobbyBodyMoreBelow: le.after
-         }),
-         "data-pad-ignore": Pe || void 0,
-         children: Ne
-       })
+       return {
+         packKey: async mE => (await (0, uE.h)(EE, mE)).customTexturePackKey,
+         fetchPack: uE.d
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L31-L364` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/156.js#L42) · [Before (L31-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/156.js#L31-L364)

```diff
-   },
-   41682: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       showFirstWorldSetupV2Popup: () => ue
-     });
-     Ne(8019), Ne(38350);
-     var Me = Ne(7145),
-       qe = Ne(64),
-       ye = Ne(3112),
-       Ye = Ne(1535),
-       te = Ne(1834),
-       le = Ne(38364),
-       se = Ne(8028),
-       Qe = Ne(1974),
-       xe = Ne(1658),
-       Re = Ne(3036),
- ... (318 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   38364: (ee, Pe, Ne) => {
+   8091: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L6)

```diff
-       b: () => le
+       d: () => CE,
+       h: () => qE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8` → after: `L9-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L9-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L9-L132) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L8)

```diff
-     var Me = Ne(1373),
+     var uE = XE(86),
+       OE = XE(1991),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(6125),
+       DE = XE(1412);
+ 
+     function qE() {
+       return !(0, lE.isMobile)()
+     }
+ 
+     function CE(EE) {
+       let {
+         disabled: mE,
+         openFolderPicker: XE,
+         onFiles: lE
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10-L25` → after: `L134-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L134-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L134-L170) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L10-L25)

```diff
-       ye = Ne(64),
-       Ye = Ne(7086),
-       te = Ne(1411);
- 
-     function le(ee) {
-       let {
-         locked: Pe,
-         children: Ne
-       } = ee;
-       const Me = (0, ye.useRef)(null),
-         le = (0, Ye.e)(Me, "y");
-       return (0, te.jsx)("div", {
-         ref: Me,
-         className: qe()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: le.before,
-           CreateCustomLobbyBodyMoreBelow: le.after
+       lE = XE(8038),
+       UE = XE(2001),
+       DE = XE(1897),
+       qE = XE(1530),
+       CE = XE(10089),
+       IE = XE(6197),
+       cE = XE(8089),
+       LE = XE(8091),
+       ME = XE(1412);
+ 
+     function eE(EE) {
+       let {
+         busy: mE,
+         disabled: XE,
+         onFiles: uE,
+         footer: OE
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L27-L129` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L172-L175) · [Before (L27-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L27-L129)

```diff
-         "data-pad-ignore": Pe || void 0,
-         children: Ne
-       })
-     }
-   },
-   41688: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       showFirstWorldSetupPopup: () => He
-     });
-     Ne(8019), Ne(38350);
-     var Me = Ne(7145),
-       qe = Ne(64),
-       ye = Ne(3112),
-       Ye = Ne(1535),
-       te = Ne(1834),
-       le = Ne(38364),
- ... (87 more removed lines; see GitHub link above)
+         children: [(0, ME.jsx)("input", {
+           ...cE({
+             webkitdirectory: "true"
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L131-L155` → after: `L177-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L177-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L177-L190) · [Before (L131-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L131-L155)

```diff
-           className: "FirstWorldSetupLead",
-           children: [(0, ue.jsx)("div", {
-             className: "FirstWorldSetupSummary",
-             children: ne
-           }), (0, ue.jsx)(xe.m, {
-             className: "FirstWorldSetupPlay",
-             padDefaultFocus: !0,
-             loading: Ke,
-             onClick: () => {
-               Ae("play")
-             },
-             children: Ve("general:play")
-           }), We && (0, ue.jsx)("div", {
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: We
-           }), (0, ue.jsxs)("button", {
- ... (9 more removed lines; see GitHub link above)
+           className: "ShaderPackDropZoneBody",
+           children: [mE && (0, ME.jsx)(UE.b, {}), !mE && (0, ME.jsxs)(ME.Fragment, {
+             children: [(0, ME.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, ME.jsx)(DE.d, {
+                 name: "up-from-bracket"
+               })
+             }), (0, ME.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: CE((0, LE.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, ME.jsx)(LE.d, {
+               disabled: XE,
+               openFolderPicker: AE,
+               onFiles: uE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L158-L237` → after: `L193-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L193-L197) · [Before (L158-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L158-L237)

```diff
-         }), Ze && (0, ue.jsx)(le.b, {
-           locked: Ke,
-           children: (0, ue.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, ue.jsx)(me.b, {
-               value: Fe.defaultGamemode,
-               onChange: ee => {
-                 (0, Me.t)(ee) && ee !== Fe.defaultGamemode && ((0, he.s)({
-                   defaultGamemode: ee
-                 }), Se({
-                   ...Fe,
-                   defaultGamemode: ee
-                 }))
-               },
-               showAll: !1,
-               disabled: Ke
- ... (64 more removed lines; see GitHub link above)
+         }), OE && (0, ME.jsx)("div", {
+           className: "ShaderPackDropZoneFooter",
+           onDrop: EE => {
+             EE.preventDefault()
+           },
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L254-L273` → after: `L206-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L206-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L206-L408) · [Before (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L254-L273)

```diff
-       } = (0, Ye.D)(), Qe = Ne();
-       return (0, le.jsxs)(te.e, {
-         level: 2,
-         className: qe()("PluginCard", {
-           PluginCardEnabled: Qe,
-           PluginCardDisabledForm: ye
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": ye || void 0,
-         onClick: () => {
-           ye || Me(!Qe)
-         },
-         children: [(0, le.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, le.jsx)("img", {
-             src: `/textures/games/classic/customGames/${Pe}.png`,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, qE.F)(), [XE, OE] = (0, uE.useState)(!1), [pE, lE] = (0, uE.useState)(null), UE = (0, uE.useRef)(!1);
+       return {
+         loading: XE,
+         error: pE,
+         setError: lE,
+         onFiles: async function(XE) {
+           if (!UE.current) {
+             UE.current = !0, OE(!0), lE(null);
+             try {
+               await EE(await (0, CE.b)(XE))
+             } catch (uE) {
+               uE instanceof IE.e ? lE((0, cE.h)(mE, uE.translationKey, uE.params)) : (console.error("Failed to load the shader pack", uE), lE(mE("shaderPack:unexpectedError")))
+             } finally {
+               UE.current = !1, OE(!1)
+             }
+           }
+ ... (187 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L275-L279` → after: `L410-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L410-L420) · [Before (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L275-L279)

```diff
-             className: "PluginCardTitle",
-             children: se(Re[Pe])
-           }), (0, le.jsx)("div", {
-             className: "PluginCardDescription",
-             children: se(Le[Pe])
+             className: "ShaderPackPublishPackName",
+             children: zE.pack.manifest.name
+           }), (0, JE.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [HE("shaderPackListing:sizeValue", {
+               kilobytes: String((0, PE.V)(zE.sourceBytes))
+             }), " \xb7", " ", HE("shaderPackListing:filesValue", {
+               files: String(zE.pack.files.length)
+             })]
+           }), (0, JE.jsx)(yE, {
+             picked: zE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L281-L283` → after: `L422-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L422-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L422-L492) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L281-L283)

```diff
-         }), (0, le.jsx)("span", {
-           className: "PluginCardToggleLabel",
-           children: se(Qe ? "general:on" : "general:off")
+         }), !TE && (0, JE.jsxs)(JE.Fragment, {
+           children: [(0, JE.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, JE.jsx)("span", {
+               children: HE("general:name")
+             }), (0, JE.jsx)(qE.e, {
+               className: "ShaderPackPublishInput",
+               defaultValue: sE,
+               maxLength: OE.z,
+               onValueChange: KE
+             }, SE), zE && ZE && (0, JE.jsx)("span", {
+               className: "ShaderPackPublishHint",
+               children: HE("shaderPackListing:nameTooShort", {
+                 min: String(OE.B)
+               })
+             })]
+ ... (55 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L287-L303` → after: `L496-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L496-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L496-L533) · [Before (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L303)

```diff
-     const Re = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       Le = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
- ... (1 more removed lines; see GitHub link above)
+ 
+     function yE(EE) {
+       var mE;
+       let {
+         picked: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, ME.F)(), {
+         validation: OE
+       } = XE;
+       if (null === OE) return (0, JE.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: uE("shaderPackListing:publishUnchecked")
+       });
+       if (!OE.ok) {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L306` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L555) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L306)

```diff
-   38359: (ee, Pe, Ne) => {
+   10115: (EE, mE, XE) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L308-L309` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L557-L559) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L308-L309)

```diff
-       b: () => Qe,
-       f: () => xe
+       e: () => CE,
+       i: () => LE,
+       m: () => IE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L311-L342` → after: `L561-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L561-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L561-L612) · [Before (L311-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L311-L342)

```diff
-     var Me = Ne(1623),
-       qe = (Ne(64), Ne(1373)),
-       ye = Ne.n(qe),
-       Ye = Ne(7145),
-       te = Ne(449),
-       le = Ne(1535),
-       se = Ne(1411);
- 
-     function Qe(ee) {
-       let {
-         value: Pe,
-         onChange: Ne,
-         showAll: qe,
-         disabled: Qe = !1
-       } = ee;
-       const {
- ... (16 more removed lines; see GitHub link above)
+     var uE = XE(5741),
+       OE = XE(10120),
+       pE = XE(10127),
+       lE = XE(5810),
+       UE = XE(803);
+     const DE = 100,
+       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function CE(EE) {
+       var mE;
+       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
+         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
+       return uE ? {
+         forWarnings: uE,
+         errors: XE,
+         warnings: []
+ ... (36 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L344-L398` → after: `L614-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L614-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/157.js#L614-L662) · [Before (L344-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/157.js#L344-L398)

```diff
-             disabled: Qe,
-             onClick: () => {
-               Ne(ee)
-             },
-             style: {
-               "--background-image": `url(${te.v[ee]})`
-             },
-             children: te.s[ee]
-           }, ee) : null))
-         })]
-       })
-     }
- 
-     function xe(ee) {
-       let {
-         mapTypes: Pe,
- ... (39 more removed lines; see GitHub link above)
+             OE = mE.popErrorScope(),
+             {
+               messages: pE
+             } = await uE.getCompilationInfo(),
+             lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
+             UE = await OE;
+           UE && 0 === lE.length && lE.push({
+             file: null,
+             line: 0,
+             message: UE.message,
+             variants: [XE.key]
+           });
+           return lE
+         }(EE, lE, mE))));
+         return DE ? null : ME(EE, EE.xG(XE.flat()), mE)
+       } catch (qE) {
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L21` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L5-L13) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L21)

```diff
-   8088: (ee, Pe) => {
-     Pe.e = function(ee, Pe) {
-       if (ee && Pe) {
-         var Ne = Array.isArray(Pe) ? Pe : Pe.split(","),
-           Me = ee.name || "",
-           qe = (ee.type || "").toLowerCase(),
-           ye = qe.replace(/\/.*$/, "");
-         return Ne.some((function(ee) {
-           var Pe = ee.trim().toLowerCase();
-           return "." === Pe.charAt(0) ? Me.toLowerCase().endsWith(Pe) : Pe.endsWith("/*") ? ye === Pe.replace(/\/.*$/, "") : qe === Pe
-         }))
-       }
-       return !0
-     }
-   },
-   8062: (ee, Pe, Ne) => {
- ... (2 more removed lines; see GitHub link above)
+   9514: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Graph: () => FE,
+       debug: () => sX,
+       default: () => BX,
+       graphlib: () => pE,
+       layout: () => MX,
+       util: () => RX,
+       version: () => pm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L23-L33` → after: `L15-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L15-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L15-L92) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L23-L33)

```diff
-     var Me = Ne(64),
-       qe = Ne(8068),
-       ye = Ne.n(qe);
- 
-     function Ye(ee, Pe, Ne, Me) {
-       return new(Ne || (Ne = Promise))((function(qe, ye) {
-         function Ye(ee) {
-           try {
-             le(Me.next(ee))
-           } catch (Pe) {
-             ye(Pe)
+     var uE = Object.defineProperty,
+       OE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? uE(EE, mE, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: XE
+       }) : EE[mE] = XE)(EE, "symbol" != typeof mE ? mE + "" : mE, XE),
+       pE = {};
+     ((EE, mE) => {
+       for (var XE in mE) uE(EE, XE, {
+         get: mE[XE],
+         enumerable: !0
+       })
+     })(pE, {
+       Graph: () => FE,
+       alg: () => PE
+ ... (62 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L36-L41` → after: `L96-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L96-L102) · [Before (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L36-L41)

```diff
- 
-         function te(ee) {
-           try {
-             le(Me.throw(ee))
-           } catch (Pe) {
-             ye(Pe)
+         setParent(EE, mE) {
+           if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
+           if (void 0 === mE) mE = "\0";
+           else {
+             for (let XE = mE += ""; void 0 !== XE; XE = this.parent(XE))
+               if (XE === EE) throw new Error("Setting " + mE + " as parent of " + EE + " would create a cycle");
+             this.setNode(mE)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L44-L45` → after: `L106-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L106-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L106-L141) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L44-L45)

```diff
- 
-         function le(ee) {
+         parent(EE) {
+           if (this._isCompound) {
+             let mE = this._parent[EE];
+             if ("\0" !== mE) return mE
+           }
+         }
+         children() {
+           let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let mE = this._children[EE];
+             if (mE) return Object.keys(mE)
+           } else {
+             if ("\0" === EE) return this.nodes();
+             if (this.hasNode(EE)) return []
+           }
+           return []
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L47-L49` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L143-L144) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L47-L49)

```diff
-           ee.done ? qe(ee.value) : (Pe = ee.value, Pe instanceof Ne ? Pe : new Ne((function(ee) {
-             ee(Pe)
-           }))).then(Ye, te)
+           let XE;
+           return XE = this.isDirected() ? this.successors(EE) : this.neighbors(EE), 0 === (null != (mE = null == XE ? void 0 : XE.length) ? mE : 0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L51-L124` → after: `L146-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L146-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L146-L189) · [Before (L51-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L51-L124)

```diff
-         le((Me = Me.apply(ee, Pe || [])).next())
-       }))
-     }
- 
-     function te(ee, Pe) {
-       var Ne, Me, qe, ye, Ye = {
-         label: 0,
-         sent: function() {
-           if (1 & qe[0]) throw qe[1];
-           return qe[1]
-         },
-         trys: [],
-         ops: []
-       };
-       return ye = {
-         next: te(0),
- ... (58 more removed lines; see GitHub link above)
+         filterNodes(EE) {
+           let mE = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           mE.setGraph(this.graph()), Object.entries(this._nodes).forEach((XE => {
+             let [uE, OE] = XE;
+             EE(uE) && mE.setNode(uE, OE)
+           })), Object.values(this._edgeObjs).forEach((EE => {
+             mE.hasNode(EE.v) && mE.hasNode(EE.w) && mE.setEdge(EE, this.edge(EE))
+           }));
+           let XE = {},
+             uE = EE => {
+               let OE = this.parent(EE);
+               return !OE || mE.hasNode(OE) ? (XE[EE] = OE, OE) : OE in XE ? XE[OE] : uE(OE)
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L126` → after: `L191-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L191-L197) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L126)

```diff
-           }([te, le])
+             let lE = {
+               v: OE,
+               w: pE
+             };
+             return uE && (lE.name = uE), lE
+           }(this._isDirected, OE, pE, lE);
+           return OE = cE.v, pE = cE.w, Object.freeze(cE), this._edgeObjs[CE] = cE, qE(this._preds[pE], OE), qE(this._sucs[OE], pE), this._in[pE][CE] = cE, this._out[OE][CE] = cE, this._edgeCount++, this
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L128` → after: `L199-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L199-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L199-L245) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L128)

```diff
-       }
+         edge(EE, mE, XE) {
+           let uE = 1 === arguments.length ? cE(this._isDirected, EE) : IE(this._isDirected, EE, mE, XE);
+           return this._edgeLabels[uE]
+         }
+         edgeAsObj(EE, mE, XE) {
+           let uE = 1 === arguments.length ? this.edge(EE) : this.edge(EE, mE, XE);
+           return "object" != typeof uE || null === uE ? {
+             label: uE
+           } : uE
+         }
+         hasEdge(EE, mE, XE) {
+           return (1 === arguments.length ? cE(this._isDirected, EE) : IE(this._isDirected, EE, mE, XE)) in this._edgeLabels
+         }
+         removeEdge(EE, mE, XE) {
+           let uE = 1 === arguments.length ? cE(this._isDirected, EE) : IE(this._isDirected, EE, mE, XE),
+             OE = this._edgeObjs[uE];
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L133-L151` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L249) · [Before (L133-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L133-L151)

```diff
-       var Ne = "function" === typeof Symbol && ee[Symbol.iterator];
-       if (!Ne) return ee;
-       var Me, qe, ye = Ne.call(ee),
-         Ye = [];
-       try {
-         for (;
-           (void 0 === Pe || Pe-- > 0) && !(Me = ye.next()).done;) Ye.push(Me.value)
-       } catch (te) {
-         qe = {
-           error: te
-         }
-       } finally {
-         try {
-           Me && !Me.done && (Ne = ye.return) && Ne.call(ye)
-         } finally {
-           if (qe) throw qe.error
- ... (3 more removed lines; see GitHub link above)
+       void 0 !== EE[mE] && !--EE[mE] && delete EE[mE]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L154-L242` → after: `L252-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L252-L260) · [Before (L154-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L154-L242)

```diff
-     function se(ee, Pe, Ne) {
-       if (Ne || 2 === arguments.length)
-         for (var Me, qe = 0, ye = Pe.length; qe < ye; qe++) !Me && qe in Pe || (Me || (Me = Array.prototype.slice.call(Pe, 0, qe)), Me[qe] = Pe[qe]);
-       return ee.concat(Me || Array.prototype.slice.call(Pe))
-     }
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var Qe = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
-       ["azw", "application/vnd.amazon.ebook"],
-       ["bin", "application/octet-stream"],
-       ["bmp", "image/bmp"],
- ... (73 more removed lines; see GitHub link above)
+     function IE(EE, mE, XE, uE) {
+       let OE = "" + mE,
+         pE = "" + XE;
+       if (!EE && OE > pE) {
+         let EE = OE;
+         OE = pE, pE = EE
+       }
+       return OE + "\x01" + pE + "\x01" + (void 0 === uE ? "\0" : uE)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L245-L268` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L263) · [Before (L245-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L245-L268)

```diff
-       var Ne = function(ee) {
-         var Pe = ee.name;
-         if (Pe && -1 !== Pe.lastIndexOf(".") && !ee.type) {
-           var Ne = Pe.split(".").pop().toLowerCase(),
-             Me = Qe.get(Ne);
-           Me && Object.defineProperty(ee, "type", {
-             value: Me,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return ee
-       }(ee);
-       if ("string" !== typeof Ne.path) {
-         var Me = ee.webkitRelativePath;
- ... (8 more removed lines; see GitHub link above)
+       return IE(EE, mE.v, mE.w, mE.name)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L273` → after: `L267-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L267-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L267-L277) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L273)

```diff
-       return "object" === typeof ee && null !== ee
+       let mE = {
+           options: {
+             directed: EE.isDirected(),
+             multigraph: EE.isMultigraph(),
+             compound: EE.isCompound()
+           },
+           nodes: ME(EE),
+           edges: eE(EE)
+         },
+         XE = EE.graph();
+       return void 0 !== XE && (mE.value = structuredClone(XE)), mE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L277-L278` → after: `L281-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L281-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L281-L287) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L277-L278)

```diff
-       return Xe(ee.target.files).map((function(ee) {
-         return xe(ee)
+       return EE.nodes().map((mE => {
+         let XE = EE.node(mE),
+           uE = EE.parent(mE),
+           OE = {
+             v: mE
+           };
+         return void 0 !== XE && (OE.value = XE), void 0 !== uE && (OE.parent = uE), OE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L283-L295` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L292-L298) · [Before (L283-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L283-L295)

```diff
-       return Ye(this, void 0, void 0, (function() {
-         return te(this, (function(Pe) {
-           switch (Pe.label) {
-             case 0:
-               return [4, Promise.all(ee.map((function(ee) {
-                 return ee.getFile()
-               })))];
-             case 1:
-               return [2, Pe.sent().map((function(ee) {
-                 return xe(ee)
-               }))]
-           }
-         }))
+       return EE.edges().map((mE => {
+         let XE = EE.edge(mE),
+           uE = {
+             v: mE.v,
+             w: mE.w
+           };
+         return void 0 !== mE.name && (uE.name = mE.name), void 0 !== XE && (uE.value = XE), uE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L299-L316` → after: `L302-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L302-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L302-L312) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L299-L316)

```diff
-     function ue(ee, Pe) {
-       return Ye(this, void 0, void 0, (function() {
-         var Ne;
-         return te(this, (function(Me) {
-           switch (Me.label) {
-             case 0:
-               return ee.items ? (Ne = Xe(ee.items).filter((function(ee) {
-                 return "file" === ee.kind
-               })), "drop" !== Pe ? [2, Ne] : [4, Promise.all(Ne.map(de))]) : [3, 2];
-             case 1:
-               return [2, He(Ve(Me.sent()))];
-             case 2:
-               return [2, He(Xe(ee.files).map((function(ee) {
-                 return xe(ee)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function AE(EE) {
+       let mE = new DE(EE.options);
+       return void 0 !== EE.value && mE.setGraph(EE.value), EE.nodes.forEach((EE => {
+         mE.setNode(EE.v, EE.value), EE.parent && mE.setParent(EE.v, EE.parent)
+       })), EE.edges.forEach((EE => {
+         mE.setEdge({
+           v: EE.v,
+           w: EE.w,
+           name: EE.name
+         }, EE.value)
+       })), mE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L319-L322` → after: `L337-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L337-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L337-L378) · [Before (L319-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L319-L322)

```diff
-     function He(ee) {
-       return ee.filter((function(ee) {
-         return -1 === Re.indexOf(ee.name)
-       }))
+     function JE(EE, mE, XE, uE) {
+       return function(EE, mE, XE, uE) {
+         let OE, pE = {},
+           lE = 0,
+           UE = EE.nodes(),
+           DE = function(EE) {
+             let mE = pE[EE.v],
+               uE = pE[EE.w];
+             if (!mE || !uE) return;
+             let lE = XE(EE);
+             mE.distance + lE < uE.distance && (pE[EE.w] = {
+               distance: mE.distance + lE,
+               predecessor: EE.v
+             }, OE = !0)
+           },
+           qE = function() {
+ ... (26 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L326-L329` → after: `L382-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L382-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L382-L387) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L326-L329)

```diff
-       if (null === ee) return [];
-       for (var Pe = [], Ne = 0; Ne < ee.length; Ne++) {
-         var Me = ee[Ne];
-         Pe.push(Me)
+       let mE, XE = {},
+         uE = [];
+ 
+       function OE(uE) {
+         var pE, lE;
+         uE in XE || (XE[uE] = !0, mE.push(uE), null == (pE = EE.successors(uE)) || pE.forEach(OE), null == (lE = EE.predecessors(uE)) || lE.forEach(OE))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L331` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L389-L391) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L331)

```diff
-       return Pe
+       return EE.nodes().forEach((function(EE) {
+         mE = [], OE(EE), mE.length && uE.push(mE)
+       })), uE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L334-L337` → after: `L462-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L462-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L462-L491) · [Before (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L334-L337)

```diff
-     function de(ee) {
-       if ("function" !== typeof ee.webkitGetAsEntry) return Fe(ee);
-       var Pe = ee.webkitGetAsEntry();
-       return Pe && Pe.isDirectory ? Ze(Pe) : Fe(ee)
+     function HE(EE, mE, XE, uE) {
+       return function(EE, mE, XE, uE) {
+         let OE, pE, lE = {},
+           UE = new yE,
+           DE = function(EE) {
+             let mE = EE.v !== OE ? EE.v : EE.w,
+               uE = lE[mE];
+             if (!uE) return;
+             let DE = XE(EE),
+               qE = pE.distance + DE;
+             if (DE < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + EE + " Weight: " + DE);
+             qE < uE.distance && (uE.distance = qE, uE.predecessor = OE, UE.decrease(mE, qE))
+           };
+         for (EE.nodes().forEach((function(EE) {
+             let XE = EE === mE ? 0 : Number.POSITIVE_INFINITY;
+             lE[EE] = {
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L340-L343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L494-L497) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L340-L343)

```diff
-     function Ve(ee) {
-       return ee.reduce((function(ee, Pe) {
-         return se(se([], le(ee), !1), le(Array.isArray(Pe) ? Ve(Pe) : [Pe]), !1)
-       }), [])
+     function hE(EE, mE, XE) {
+       return EE.nodes().reduce((function(uE, OE) {
+         return uE[OE] = HE(EE, OE, mE, XE), uE
+       }), {})
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L347-L350` → after: `L501-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L501-L534) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L347-L350)

```diff
-       var Pe = ee.getAsFile();
-       if (!Pe) return Promise.reject("".concat(ee, " is not a File"));
-       var Ne = xe(Pe);
-       return Promise.resolve(Ne)
+       let mE = 0,
+         XE = [],
+         uE = {},
+         OE = [];
+ 
+       function pE(lE) {
+         var UE;
+         let DE = uE[lE] = {
+           onStack: !0,
+           lowlink: mE,
+           index: mE++
+         };
+         if (XE.push(lE), null == (UE = EE.successors(lE)) || UE.forEach((function(EE) {
+             if (EE in uE) {
+               let mE = uE[EE];
+               null != mE && mE.onStack && (DE.lowlink = Math.min(DE.lowlink, mE.index))
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L354-L357` → after: `L538-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L538-L541) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L354-L357)

```diff
-       return Ye(this, void 0, void 0, (function() {
-         return te(this, (function(Pe) {
-           return [2, ee.isDirectory ? Ze(ee) : je(ee)]
-         }))
+       return jE(EE).filter((function(mE) {
+         var XE;
+         let uE = mE[0];
+         return !!uE && (mE.length > 1 || 1 === mE.length && (null != (XE = EE.outEdges(uE, uE)) ? XE : []).length > 0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L361-L388` → after: `L546-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L546-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L546-L579) · [Before (L361-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L361-L388)

```diff
-     function Ze(ee) {
-       var Pe = ee.createReader();
-       return new Promise((function(ee, Ne) {
-         var Me = [];
-         ! function qe() {
-           var ye = this;
-           Pe.readEntries((function(Pe) {
-             return Ye(ye, void 0, void 0, (function() {
-               var ye, Ye, le;
-               return te(this, (function(te) {
-                 switch (te.label) {
-                   case 0:
-                     if (Pe.length) return [3, 5];
-                     te.label = 1;
-                   case 1:
-                     return te.trys.push([1, 3, , 4]), [4, Promise.all(Me)];
- ... (12 more removed lines; see GitHub link above)
+     function SE(EE, mE, XE) {
+       return function(EE, mE, XE) {
+         let uE = {},
+           OE = EE.nodes();
+         return OE.forEach((function(EE) {
+           let pE = {};
+           uE[EE] = pE, pE[EE] = {
+             distance: 0,
+             predecessor: ""
+           }, OE.forEach((function(mE) {
+             EE !== mE && (pE[mE] = {
+               distance: Number.POSITIVE_INFINITY,
+               predecessor: ""
+             })
+           })), XE(EE).forEach((function(XE) {
+             let uE = XE.v === EE ? XE.w : XE.v,
+ ... (18 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L393-L394` → after: `L582-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L582-L586) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L393-L394)

```diff
-         }()
-       }))
+         })), uE
+       }(EE, mE || QE, XE || function(mE) {
+         var XE;
+         return null != (XE = EE.outEdges(mE)) ? XE : []
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L398-L409` → after: `L595-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L595-L603) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L398-L409)

```diff
-       return Ye(this, void 0, void 0, (function() {
-         return te(this, (function(Pe) {
-           return [2, new Promise((function(Pe, Ne) {
-             ee.file((function(Ne) {
-               var Me = xe(Ne, ee.fullPath);
-               Pe(Me)
-             }), (function(ee) {
-               Ne(ee)
-             }))
-           }))]
-         }))
-       }))
+       let mE = {},
+         XE = {},
+         uE = [];
+       if (EE.sinks().forEach((function OE(pE) {
+           var lE;
+           if (pE in XE) throw new iE;
+           pE in mE || (XE[pE] = !0, mE[pE] = !0, null == (lE = EE.predecessors(pE)) || lE.forEach(OE), delete XE[pE], uE.push(pE))
+         })), Object.keys(mE).length !== EE.nodeCount()) throw new iE;
+       return uE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L414-L420` → after: `L607-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L607-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L607-L613) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L414-L420)

```diff
-       return function(ee) {
-         if (Array.isArray(ee)) return pe(ee)
-       }(ee) || function(ee) {
-         if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
-       }(ee) || ve(ee) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       try {
+         sE(EE)
+       } catch (mE) {
+         if (mE instanceof iE) return !1;
+         throw mE
+       }
+       return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L423-L431` → after: `L616-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L616-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L616-L626) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L423-L431)

```diff
-     function We(ee, Pe) {
-       var Ne = Object.keys(ee);
-       if (Object.getOwnPropertySymbols) {
-         var Me = Object.getOwnPropertySymbols(ee);
-         Pe && (Me = Me.filter((function(Pe) {
-           return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
-         }))), Ne.push.apply(Ne, Me)
-       }
-       return Ne
+     function BE(EE, mE, XE, uE, OE) {
+       Array.isArray(mE) || (mE = [mE]);
+       let pE = mE => {
+           var XE;
+           return null != (XE = EE.isDirected() ? EE.successors(mE) : EE.neighbors(mE)) ? XE : []
+         },
+         lE = {};
+       return mE.forEach((function(mE) {
+         if (!EE.hasNode(mE)) throw new Error("Graph does not have node: " + mE);
+         OE = fE(EE, mE, "post" === XE, lE, pE, uE, OE)
+       })), OE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L434-L443` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L629-L632) · [Before (L434-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L434-L443)

```diff
-     function ke(ee) {
-       for (var Pe = 1; Pe < arguments.length; Pe++) {
-         var Ne = null != arguments[Pe] ? arguments[Pe] : {};
-         Pe % 2 ? We(Object(Ne), !0).forEach((function(Pe) {
-           De(ee, Pe, Ne[Pe])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : We(Object(Ne)).forEach((function(Pe) {
-           Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
-         }))
-       }
-       return ee
+     function fE(EE, mE, XE, uE, OE, pE, lE) {
+       return mE in uE || (uE[mE] = !0, XE || (lE = pE(lE, mE)), OE(mE).forEach((function(mE) {
+         lE = fE(EE, mE, XE, uE, OE, pE, lE)
+       })), XE && (lE = pE(lE, mE))), lE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L447-L452` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L636-L638) · [Before (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L447-L452)

```diff
-       return Pe in ee ? Object.defineProperty(ee, Pe, {
-         value: Ne,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ee[Pe] = Ne, ee
+       return BE(EE, mE, XE, (function(EE, mE) {
+         return EE.push(mE), EE
+       }), [])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L456-L478` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L642) · [Before (L456-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L456-L478)

```diff
-       return function(ee) {
-         if (Array.isArray(ee)) return ee
-       }(ee) || function(ee, Pe) {
-         var Ne = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
-         if (null == Ne) return;
-         var Me, qe, ye = [],
-           Ye = !0,
-           te = !1;
-         try {
-           for (Ne = Ne.call(ee); !(Ye = (Me = Ne.next()).done) && (ye.push(Me.value), !Pe || ye.length !== Pe); Ye = !0);
-         } catch (le) {
-           te = !0, qe = le
-         } finally {
-           try {
-             Ye || null == Ne.return || Ne.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       return KE(EE, mE, "post")
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L482-L486` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L646) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L482-L486)

```diff
-       if (ee) {
-         if ("string" === typeof ee) return pe(ee, Pe);
-         var Ne = Object.prototype.toString.call(ee).slice(8, -1);
-         return "Object" === Ne && ee.constructor && (Ne = ee.constructor.name), "Map" === Ne || "Set" === Ne ? Array.from(ee) : "Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne) ? pe(ee, Pe) : void 0
-       }
+       return KE(EE, mE, "pre")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L490-L509` → after: `L650-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L650-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L650-L660) · [Before (L490-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L490-L509)

```diff
-       (null == Pe || Pe > ee.length) && (Pe = ee.length);
-       for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
-       return Me
-     }
-     var Ae = "file-invalid-type",
-       ne = "file-too-large",
-       Ue = "file-too-small",
-       we = "too-many-files",
-       Ee = function(ee) {
-         ee = Array.isArray(ee) && 1 === ee.length ? ee[0] : ee;
-         var Pe = Array.isArray(ee) ? "one of ".concat(ee.join(", ")) : ee;
-         return {
-           code: Ae,
-           message: "File type must be ".concat(Pe)
-         }
-       },
- ... (4 more removed lines; see GitHub link above)
+       var XE;
+       let uE, OE = new DE,
+         pE = {},
+         lE = new yE;
+ 
+       function UE(EE) {
+         let XE = EE.v === uE ? EE.w : EE.v,
+           OE = lE.priority(XE);
+         if (void 0 !== OE) {
+           let UE = mE(EE);
+           UE < OE && (pE[XE] = uE, lE.decrease(XE, UE))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L511-L515` → after: `L662-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L662-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L662-L674) · [Before (L511-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L511-L515)

```diff
-       },
-       oe = function(ee) {
-         return {
-           code: Ue,
-           message: "File is smaller than ".concat(ee, " ").concat(1 === ee ? "byte" : "bytes")
+       }
+       if (0 === EE.nodeCount()) return OE;
+       EE.nodes().forEach((function(EE) {
+         lE.add(EE, Number.POSITIVE_INFINITY), OE.setNode(EE)
+       }));
+       let qE = EE.nodes()[0];
+       void 0 !== qE && lE.decrease(qE, 0);
+       let CE = !1;
+       for (; lE.size() > 0;) {
+         if (uE = lE.removeMin(), uE in pE) OE.setEdge(uE, pE[uE]);
+         else {
+           if (CE) throw new Error("Input graph is not connected: " + EE);
+           CE = !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L517-L521` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L676-L679) · [Before (L517-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L517-L521)

```diff
-       },
-       ge = {
-         code: we,
-         message: "Too many files"
-       };
+         null == (XE = EE.nodeEdges(uE)) || XE.forEach(UE)
+       }
+       return OE
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L523-L525` → after: `L681-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L681-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L681-L705) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L523-L525)

```diff
-     function Ge(ee, Pe) {
-       var Ne = "application/x-moz-file" === ee.type || (0, Ke.e)(ee, Pe);
-       return [Ne, Ne ? null : Ee(Pe)]
+     function NE(EE, mE, XE, uE) {
+       return function(EE, mE, XE, uE) {
+         if (void 0 === XE) return HE(EE, mE, XE, uE);
+         let OE = !1,
+           pE = EE.nodes();
+         for (let lE = 0; lE < pE.length; lE++) {
+           let UE = pE[lE];
+           if (void 0 === UE) continue;
+           let DE = uE(UE);
+           for (let EE = 0; EE < DE.length; EE++) {
+             let mE = DE[EE];
+             if (!mE) continue;
+             let uE = mE.v === UE ? mE.v : mE.w;
+             XE({
+               v: uE,
+               w: uE === mE.v ? mE.w : mE.v
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L528-L536` → after: `L709-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L709-L712) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L528-L536)

```diff
-     function re(ee, Pe, Ne) {
-       if (Be(ee.size))
-         if (Be(Pe) && Be(Ne)) {
-           if (ee.size > Ne) return [!1, Te(Ne)];
-           if (ee.size < Pe) return [!1, oe(Pe)]
-         } else {
-           if (Be(Pe) && ee.size < Pe) return [!1, oe(Pe)];
-           if (Be(Ne) && ee.size > Ne) return [!1, Te(Ne)]
-         } return [!0, null]
+     function wE(EE, mE, XE, uE) {
+       let OE = uE;
+       for (; EE.hasNode(OE);) OE = tE(uE);
+       return XE.dummy = mE, EE.setNode(OE, XE), OE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L540` → after: `L716-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L716-L723) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L540)

```diff
-       return void 0 !== ee && null !== ee
+       let mE = new FE({
+         multigraph: EE.isMultigraph()
+       }).setGraph(EE.graph());
+       return EE.nodes().forEach((XE => {
+         EE.children(XE).length || mE.setNode(XE, EE.node(XE))
+       })), EE.edges().forEach((XE => {
+         mE.setEdge(XE, EE.edge(XE))
+       })), mE
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L543-L544` → after: `L726-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L726-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L726-L737) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L543-L544)

```diff
-     function Ce(ee) {
-       return "function" === typeof ee.isPropagationStopped ? ee.isPropagationStopped() : "undefined" !== typeof ee.cancelBubble && ee.cancelBubble
+     function vE(EE, mE) {
+       let XE, uE, OE = EE.x,
+         pE = EE.y,
+         lE = mE.x - OE,
+         UE = mE.y - pE,
+         DE = EE.width / 2,
+         qE = EE.height / 2;
+       if (!lE && !UE) throw new Error("Not possible to find intersection inside of the rectangle");
+       return Math.abs(UE) * DE > Math.abs(lE) * qE ? (UE < 0 && (qE = -qE), XE = qE * lE / UE, uE = qE) : (lE < 0 && (DE = -DE), XE = DE, uE = DE * UE / lE), {
+         x: OE + XE,
+         y: pE + uE
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L548-L550` → after: `L741-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L741-L746) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L548-L550)

```diff
-       return ee.dataTransfer ? Array.prototype.some.call(ee.dataTransfer.types, (function(ee) {
-         return "Files" === ee || "application/x-moz-file" === ee
-       })) : !!ee.target && !!ee.target.files
+       let mE = Em(rE(EE) + 1).map((() => []));
+       return EE.nodes().forEach((XE => {
+         let uE = EE.node(XE),
+           OE = uE.rank;
+         void 0 !== OE && (mE[OE] || (mE[OE] = []), mE[OE][uE.order] = XE)
+       })), mE
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L553-L554` → after: `L749-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L749-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L749-L754) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L553-L554)

```diff
-     function Ie(ee) {
-       ee.preventDefault()
+     function VE(EE, mE, XE, uE) {
+       let OE = {
+         width: 0,
+         height: 0
+       };
+       return arguments.length >= 4 && (OE.rank = XE, OE.order = uE), wE(EE, "border", OE, mE)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L557-L563` → after: `L758-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L758-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L758-L769) · [Before (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L557-L563)

```diff
-     function ie() {
-       for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
-       return function(ee) {
-         for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
-         return Pe.some((function(Pe) {
-           return !Ce(ee) && Pe && Pe.apply(void 0, [ee].concat(Me)), Ce(ee)
-         }))
+     function kE(EE, mE) {
+       if (mE.length > YE) {
+         let XE = function(EE) {
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YE,
+             XE = [];
+           for (let uE = 0; uE < EE.length; uE += mE) {
+             let OE = EE.slice(uE, uE + mE);
+             XE.push(OE)
+           }
+           return XE
+         }(mE);
+         return EE(...XE.map((mE => EE(...mE))))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L568` → after: `L775-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L775-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L775-L779) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L568)

```diff
-       return "audio/*" === ee || "video/*" === ee || "image/*" === ee || "text/*" === ee || /\w+\/[-+.\w]+/g.test(ee)
+       let mE = EE.nodes().map((mE => {
+         let XE = EE.node(mE).rank;
+         return void 0 === XE ? Number.MIN_VALUE : XE
+       }));
+       return kE(Math.max, mE)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L571-L572` → after: `L782-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L782-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L782-L788) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L571-L572)

```diff
-     function ce(ee) {
-       return /^.*\.[\w]+$/.test(ee)
+     function ZE(EE, mE) {
+       let XE = Date.now();
+       try {
+         return mE()
+       } finally {
+         console.log(EE + " time: " + (Date.now() - XE) + "ms")
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L579-L586` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L791-L792) · [Before (L579-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L579-L586)

```diff
-     function NP(ee) {
-       return function(ee) {
-         if (Array.isArray(ee)) return yP(ee)
-       }(ee) || function(ee) {
-         if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
-       }(ee) || qP(ee) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+     function dE(EE, mE) {
+       return mE()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L589-L612` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L796-L797) · [Before (L589-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L589-L612)

```diff
-     function MP(ee, Pe) {
-       return function(ee) {
-         if (Array.isArray(ee)) return ee
-       }(ee) || function(ee, Pe) {
-         var Ne = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
-         if (null == Ne) return;
-         var Me, qe, ye = [],
-           Ye = !0,
-           te = !1;
-         try {
-           for (Ne = Ne.call(ee); !(Ye = (Me = Ne.next()).done) && (ye.push(Me.value), !Pe || ye.length !== Pe); Ye = !0);
-         } catch (le) {
-           te = !0, qe = le
-         } finally {
-           try {
-             Ye || null == Ne.return || Ne.return()
- ... (8 more removed lines; see GitHub link above)
+     function tE(EE) {
+       return EE + "" + ++aE
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L616-L620` → after: `L801-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L801-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L801-L807) · [Before (L616-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L616-L620)

```diff
-       if (ee) {
-         if ("string" === typeof ee) return yP(ee, Pe);
-         var Ne = Object.prototype.toString.call(ee).slice(8, -1);
-         return "Object" === Ne && ee.constructor && (Ne = ee.constructor.name), "Map" === Ne || "Set" === Ne ? Array.from(ee) : "Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne) ? yP(ee, Pe) : void 0
-       }
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == mE && (mE = EE, EE = 0);
+       let uE = EE => EE < mE;
+       XE < 0 && (uE = EE => mE < EE);
+       let OE = [];
+       for (let pE = EE; uE(pE); pE += XE) OE.push(pE);
+       return OE
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L624-L625` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L811-L812) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L624-L625)

```diff
-       (null == Pe || Pe > ee.length) && (Pe = ee.length);
-       for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
+       let XE = {};
+       for (let uE of mE) void 0 !== EE[uE] && (XE[uE] = EE[uE]);
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L630-L637` → after: `L817-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L817-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L817-L842) · [Before (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L630-L637)

```diff
-       var Ne = Object.keys(ee);
-       if (Object.getOwnPropertySymbols) {
-         var Me = Object.getOwnPropertySymbols(ee);
-         Pe && (Me = Me.filter((function(Pe) {
-           return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
-         }))), Ne.push.apply(Ne, Me)
-       }
-       return Ne
+       let XE;
+       return XE = "string" == typeof mE ? EE => EE[mE] : mE, Object.entries(EE).reduce(((EE, mE) => {
+         let [uE, OE] = mE;
+         return EE[uE] = XE(OE, uE), EE
+       }), {})
+     }
+     var um = "\0";
+ 
+     function Om(EE, mE, XE) {
+       var uE, OE, pE, lE, UE, DE;
+       if (!(EE && mE && XE && "edge" === mE.dummy && "edge" === XE.dummy && mE.edgeObj && XE.edgeObj && EE[mE.edgeObj.v] && EE[XE.edgeObj.v] && EE[mE.edgeObj.w] && EE[XE.edgeObj.w])) return 0;
+       let qE = !0;
+       mE.edgeObj.w === XE.edgeObj.w && (qE = !1);
+       let CE = qE ? null != (OE = null == (uE = EE[mE.edgeObj.v]) ? void 0 : uE.rank) ? OE : NaN : null != (lE = null == (pE = EE[mE.edgeObj.w]) ? void 0 : pE.rank) ? lE : NaN,
+         IE = Object.entries(EE).find((EE => {
+           var XE, uE;
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L641-L649` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L847) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L641-L649)

```diff
-       for (var Pe = 1; Pe < arguments.length; Pe++) {
-         var Ne = null != arguments[Pe] ? arguments[Pe] : {};
-         Pe % 2 ? YP(Object(Ne), !0).forEach((function(Pe) {
-           lP(ee, Pe, Ne[Pe])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : YP(Object(Ne)).forEach((function(Pe) {
-           Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
-         }))
-       }
-       return ee
+       EE._prev._next = EE._next, EE._next._prev = EE._prev, delete EE._next, delete EE._prev
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L652-L658` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L850-L851) · [Before (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L652-L658)

```diff
-     function lP(ee, Pe, Ne) {
-       return Pe in ee ? Object.defineProperty(ee, Pe, {
-         value: Ne,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ee[Pe] = Ne, ee
+     function Um(EE, mE) {
+       if ("_next" !== EE && "_prev" !== EE) return mE
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L662-L667` → after: `L879-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L879-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L879-L927) · [Before (L662-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L662-L667)

```diff
-       if (null == ee) return {};
-       var Ne, Me, qe = function(ee, Pe) {
-         if (null == ee) return {};
-         var Ne, Me, qe = {},
-           ye = Object.keys(ee);
-         for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.indexOf(Ne) >= 0 || (qe[Ne] = ee[Ne]);
+       if (EE.nodeCount() <= 1) return [];
+       let XE = function(EE, mE) {
+         let XE = new FE,
+           uE = 0,
+           OE = 0;
+         EE.nodes().forEach((EE => {
+           XE.setNode(EE, {
+             v: EE,
+             in: 0,
+             out: 0
+           })
+         })), EE.edges().forEach((EE => {
+           let pE = XE.edge(EE.v, EE.w) || 0,
+             lE = mE(EE),
+             UE = pE + lE;
+           XE.setEdge(EE.v, EE.w, UE);
+ ... (33 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L669-L673` → after: `L929-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L929-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L929-L1044) · [Before (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L669-L673)

```diff
-       }(ee, Pe);
-       if (Object.getOwnPropertySymbols) {
-         var ye = Object.getOwnPropertySymbols(ee);
-         for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.indexOf(Ne) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
-       }
+       }(XE.graph, XE.buckets, XE.zeroIdx).flatMap((mE => EE.outEdges(mE.v, mE.w) || []))
+     }
+ 
+     function Im(EE, mE, XE, uE, OE) {
+       let pE = [],
+         lE = OE ? pE : void 0;
+       return (EE.inEdges(uE.v) || []).forEach((uE => {
+         let lE = EE.edge(uE),
+           UE = EE.node(uE.v);
+         OE && pE.push({
+           v: uE.v,
+           w: uE.w
+         }), UE.out -= lE, cm(mE, XE, UE)
+       })), (EE.outEdges(uE.v) || []).forEach((uE => {
+         let OE = EE.edge(uE),
+           pE = uE.w,
+ ... (100 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L676-L699` → after: `L1058-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1058-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1058-L1166) · [Before (L676-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L676-L699)

```diff
-     var QP = (0, Me.forwardRef)((function(ee, Pe) {
-       var Ne = ee.children,
-         qe = LP(sP(ee, ae)),
-         ye = qe.open,
-         Ye = sP(qe, be);
-       return (0, Me.useImperativeHandle)(Pe, (function() {
-         return {
-           open: ye
-         }
-       }), [ye]), Me.createElement(Me.Fragment, null, Ne(tP(tP({}, Ye), {}, {
-         open: ye
-       })))
-     }));
-     QP.displayName = "Dropzone";
-     var xP = {
-       disabled: !1,
- ... (8 more removed lines; see GitHub link above)
+ 
+     function Jm(EE, mE) {
+       return mE.edges().reduce(((XE, uE) => {
+         let OE = Number.POSITIVE_INFINITY;
+         return EE.hasNode(uE.v) !== EE.hasNode(uE.w) && (OE = Am(mE, uE)), OE < XE[0] ? [OE, uE] : XE
+       }), [Number.POSITIVE_INFINITY, null])[1]
+     }
+ 
+     function Tm(EE, mE, XE) {
+       EE.nodes().forEach((EE => mE.node(EE).rank += XE))
+     }
+     var {
+       preorder: ym,
+       postorder: bm
+     } = PE, Hm = hm;
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L701-L750` → after: `L1168-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1168-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1168-L1191) · [Before (L701-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L701-L750)

```diff
-         }))
-       },
-       maxSize: 1 / 0,
-       minSize: 0,
-       multiple: !0,
-       maxFiles: 0,
-       preventDropOnDocument: !0,
-       noClick: !1,
-       noKeyboard: !1,
-       noDrag: !1,
-       noDragEventsBubbling: !1,
-       validator: null,
-       useFsAccessApi: !0,
-       autoFocus: !1
-     };
-     QP.defaultProps = xP, QP.propTypes = {
- ... (34 more removed lines; see GitHub link above)
+         }(EE, mE)
+     }
+ 
+     function Bm(EE, mE, XE) {
+       return XE.low <= mE.lim && mE.lim <= XE.lim
+     }
+     hm.initLowLimValues = Qm, hm.initCutValues = jm, hm.calcCutValue = zm, hm.leaveEdge = im, hm.enterEdge = sm, hm.exchangeEdges = Rm;
+     var fm = function(EE) {
+       let mE = EE.graph().ranker;
+       if ("function" == typeof mE) return mE(EE);
+       switch (mE) {
+         case "network-simplex":
+         default:
+           gm(EE);
+           break;
+         case "tight-tree":
+ ... (8 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L753-L835` → after: `L1195-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1195-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1195-L1244) · [Before (L753-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L753-L835)

```diff
-     function LP() {
-       var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         Pe = tP(tP({}, xP), ee),
-         Ne = Pe.accept,
-         qe = Pe.disabled,
-         ye = Pe.getFilesFromEvent,
-         Ye = Pe.maxSize,
-         te = Pe.minSize,
-         le = Pe.multiple,
-         se = Pe.maxFiles,
-         Qe = Pe.onDragEnter,
-         xe = Pe.onDragLeave,
-         Re = Pe.onDragOver,
-         Le = Pe.onDrop,
-         me = Pe.onDropAccepted,
-         he = Pe.onDropRejected,
- ... (67 more removed lines; see GitHub link above)
+     function gm(EE) {
+       Hm(EE)
+     }
+     var Wm = function(EE) {
+       let mE = function(EE) {
+           let mE = {},
+             XE = 0;
+ 
+           function uE(OE) {
+             let pE = XE;
+             EE.children(OE).forEach(uE), mE[OE] = {
+               low: pE,
+               lim: XE++
+             }
+           }
+           return EE.children(um).forEach(uE), mE
+ ... (34 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L837-L838` → after: `L1246-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1246-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1246-L1256) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L837-L838)

```diff
-       }), [we, be, ne, qP]);
-       var YP = (0, Me.useRef)([]),
+           if (!CE) {
+             for (; DE < lE.length - 1 && EE.node(lE[DE + 1]).minRank <= uE.rank;) DE++;
+             qE = lE[DE]
+           }
+           void 0 !== qE && EE.setParent(XE, qE), XE = EE.successors(XE)[0]
+         }
+       }))
+     };
+ 
+     function xm(EE) {
+       let mE = wE(EE, "root", {}, "_root"),
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L840-L845` → after: `L1258-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1258-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1258-L1449) · [Before (L840-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L840-L845)

```diff
-           Ue.current && Ue.current.contains(ee.target) || (ee.preventDefault(), YP.current = [])
-         };
-       (0, Me.useEffect)((function() {
-         return Ve && (document.addEventListener("dragover", Ie, !1), document.addEventListener("drop", QP, !1)),
-           function() {
-             Ve && (document.removeEventListener("dragover", Ie), document.removeEventListener("drop", QP))
+           let mE = {};
+ 
+           function XE(uE, OE) {
+             let pE = EE.children(uE);
+             pE && pE.length && pE.forEach((EE => XE(EE, OE + 1))), mE[uE] = OE
+           }
+           return EE.children(um).forEach((EE => XE(EE, 1))), mE
+         }(EE),
+         uE = Object.values(XE),
+         OE = kE(Math.max, uE) - 1,
+         pE = 2 * OE + 1;
+       EE.graph().nestingRoot = mE, EE.edges().forEach((mE => EE.edge(mE).minlen *= pE));
+       let lE = function(EE) {
+         return EE.edges().reduce(((mE, XE) => mE + EE.edge(XE).weight), 0)
+       }(EE) + 1;
+       EE.children(um).forEach((uE => {
+ ... (176 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L847-L886` → after: `L1451-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1451-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1451-L1454) · [Before (L847-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L847-L886)

```diff
-       }), [Ue, Ve]), (0, Me.useEffect)((function() {
-         return !qe && de && Ue.current && Ue.current.focus(),
-           function() {}
-       }), [Ue, de, qe]);
-       var LP = (0, Me.useCallback)((function(ee) {
-           Ke ? Ke(ee) : console.error(ee)
-         }), [Ke]),
-         uP = (0, Me.useCallback)((function(ee) {
-           ee.preventDefault(), ee.persist(), DP(ee), YP.current = [].concat(NP(YP.current), [ee.target]), fe(ee) && Promise.resolve(ye(ee)).then((function(Pe) {
-             if (!Ce(ee) || je) {
-               var Ne = Pe.length,
-                 Me = Ne > 0 && function(ee) {
-                   var Pe = ee.files,
-                     Ne = ee.accept,
-                     Me = ee.minSize,
-                     qe = ee.maxSize,
- ... (24 more removed lines; see GitHub link above)
+ 
+           function uE(mE) {
+             return XE => {
+               XE.in.push(mE), 0 === --XE.indegree && EE.push(XE)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L888-L931` → after: `L1456-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1456-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1456-L1550) · [Before (L888-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L888-L931)

```diff
-           })).catch((function(ee) {
-             return LP(ee)
-           }))
-         }), [ye, Qe, LP, je, ve, te, Ye, le, se, We]),
-         HP = (0, Me.useCallback)((function(ee) {
-           ee.preventDefault(), ee.persist(), DP(ee);
-           var Pe = fe(ee);
-           if (Pe && ee.dataTransfer) try {
-             ee.dataTransfer.dropEffect = "copy"
-           } catch (Ne) {}
-           return Pe && Re && Re(ee), !1
-         }), [Re, je]),
-         XP = (0, Me.useCallback)((function(ee) {
-           ee.preventDefault(), ee.persist(), DP(ee);
-           var Pe = YP.current.filter((function(ee) {
-               return Ue.current && Ue.current.contains(ee)
- ... (28 more removed lines; see GitHub link above)
+           }
+           for (; EE.length;) {
+             let OE = EE.pop();
+             mE.push(OE), OE.in.reverse().forEach(XE(OE)), OE.out.forEach(uE(OE))
+           }
+           return mE.filter((EE => !EE.merged)).map((EE => mm(EE, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(XE).filter((EE => !EE.indegree)))
+     }
+ 
+     function tm(EE, mE, XE, uE, OE) {
+       let pE = {},
+         lE = null,
+         UE = null,
+         DE = OE;
+       "boolean" == typeof mE ? (DE = mE, pE = {}) : mE && (pE = mE, lE = null != XE ? XE : null, UE = null != uE ? uE : null);
+       let qE = function(EE, mE) {
+ ... (79 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L933-L936` → after: `L1552-L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1552-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1552-L1634) · [Before (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L933-L936)

```diff
-           })), (!le && Ne.length > 1 || le && se >= 1 && Ne.length > se) && (Ne.forEach((function(ee) {
-             Me.push({
-               file: ee,
-               errors: [ge]
+           }
+         }))
+       }(EE, oE);
+       HE.forEach((mE => {
+         if (EE.children(mE.v).length) {
+           let {
+             result: uE
+           } = mX(EE, mE.v, XE, AE, PE);
+           bE[mE.v] = uE, Object.hasOwn(uE, "barycenter") && function(EE, mE) {
+             void 0 !== EE.barycenter ? (EE.barycenter = (EE.barycenter * EE.weight + mE.barycenter * mE.weight) / (EE.weight + mE.weight), EE.weight += mE.weight) : (EE.barycenter = mE.barycenter, EE.weight = mE.weight)
+           }(mE, uE)
+         }
+       }));
+       let hE = am(HE, XE);
+       ! function(EE, mE) {
+         EE.forEach((EE => {
+ ... (67 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L938-L950` → after: `L1636-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1636-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1636-L1638) · [Before (L938-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L938-L950)

```diff
-           })), Ne.splice(0)), oe({
-             acceptedFiles: Ne,
-             fileRejections: Me,
-             type: "setFiles"
-           }), Le && Le(Ne, Me, Pe), Me.length > 0 && he && he(Me, Pe), Ne.length > 0 && me && me(Ne, Pe)
-         }), [oe, le, ve, te, Ye, se, Le, me, he, We]),
-         VP = (0, Me.useCallback)((function(ee) {
-           ee.preventDefault(), ee.persist(), DP(ee), YP.current = [], fe(ee) && Promise.resolve(ye(ee)).then((function(Pe) {
-             Ce(ee) && !je || dP(Pe, ee)
-           })).catch((function(ee) {
-             return LP(ee)
-           })), oe({
-             type: "reset"
+           })), Object.hasOwn(lE, "minRank") && pE.setNode(uE, {
+             borderLeft: lE.borderLeft[mE],
+             borderRight: lE.borderRight[mE]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L952-L974` → after: `L1640-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1640-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1640-L1696) · [Before (L952-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L952-L974)

```diff
-         }), [ye, dP, LP, je]),
-         FP = (0, Me.useCallback)((function() {
-           if (qP.current) {
-             oe({
-               type: "openDialog"
-             }), Ae();
-             var ee = {
-               multiple: le,
-               types: pe
-             };
-             window.showOpenFilePicker(ee).then((function(ee) {
-               return ye(ee)
-             })).then((function(ee) {
-               dP(ee, null), oe({
-                 type: "closeDialog"
-               })
- ... (7 more removed lines; see GitHub link above)
+         }
+       })), pE
+     }
+ 
+     function uX(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof mE.customOrder) return void mE.customOrder(EE, uX);
+       let uE = rE(EE),
+         OE = OX(EE, Em(1, uE + 1), "inEdges"),
+         pE = OX(EE, Em(uE - 1, -1, -1), "outEdges"),
+         lE = rm(EE, XE);
+       if (lX(EE, lE), mE.disableOptimalOrderHeuristic) return;
+       let UE, DE = Number.POSITIVE_INFINITY,
+         qE = mE.constraints || [];
+       for (let CE = 0, IE = 0; IE < 4; ++CE, ++IE) {
+ ... (41 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L976-L1042` → after: `L1698-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1698-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1698-L1779) · [Before (L976-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L976-L1042)

```diff
-           } else we.current && (oe({
-             type: "openDialog"
-           }), Ae(), we.current.value = null, we.current.click())
-         }), [oe, Ae, ne, Xe, dP, LP, pe, le]),
-         SP = (0, Me.useCallback)((function(ee) {
-           Ue.current && Ue.current.isEqualNode(ee.target) && (" " !== ee.key && "Enter" !== ee.key && 32 !== ee.keyCode && 13 !== ee.keyCode || (ee.preventDefault(), FP()))
-         }), [Ue, FP]),
-         ZP = (0, Me.useCallback)((function() {
-           oe({
-             type: "focus"
-           })
-         }), []),
-         jP = (0, Me.useCallback)((function() {
-           oe({
-             type: "blur"
-           })
- ... (51 more removed lines; see GitHub link above)
+           }(EE, pE, UE.vs)
+       }))
+     }
+ 
+     function lX(EE, mE) {
+       Object.values(mE).forEach((mE => mE.forEach(((mE, XE) => EE.node(mE).order = XE))))
+     }
+ 
+     function UX(EE, mE, XE) {
+       if (mE > XE) {
+         let EE = mE;
+         mE = XE, XE = EE
+       }
+       let uE = EE[mE];
+       uE || (EE[mE] = uE = {}), uE[XE] = !0
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1044-L1066` → after: `L1781-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1781-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1781-L1854) · [Before (L1044-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L1044-L1066)

```diff
-         }), [Ue, SP, ZP, jP, KP, uP, HP, XP, VP, Se, Ze, qe]),
-         vP = (0, Me.useCallback)((function(ee) {
-           ee.stopPropagation()
-         }), []),
-         pP = (0, Me.useMemo)((function() {
-           return function() {
-             var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-               Pe = ee.refKey,
-               Ne = void 0 === Pe ? "ref" : Pe,
-               Me = ee.onChange,
-               qe = ee.onClick,
-               ye = sP(ee, PP);
-             return tP(tP({}, lP({
-               accept: ve,
-               multiple: le,
-               type: "file",
- ... (7 more removed lines; see GitHub link above)
+           OE = XE.pop()
+         }
+       }
+       return DE((function(EE) {
+         let mE = lE.inEdges(EE);
+         pE[EE] = mE ? mE.reduce(((EE, mE) => {
+           var XE;
+           let uE = null != (XE = pE[mE.v]) ? XE : 0,
+             OE = lE.edge(mE);
+           return Math.max(EE, uE + (void 0 !== OE ? OE : 0))
+         }), 0) : 0
+       }), (function(EE) {
+         return lE.predecessors(EE) || []
+       })), DE((function(mE) {
+         let XE = lE.outEdges(mE),
+           uE = Number.POSITIVE_INFINITY;
+ ... (58 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1068-L1076` → after: `L1856-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1856-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1856-L1977) · [Before (L1068-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L1068-L1076)

```diff
-         }), [we, Ne, le, VP, qe]);
-       return tP(tP({}, Te), {}, {
-         eW: ae && !qe,
-         getRootProps: JP,
-         getInputProps: pP,
-         rootRef: Ue,
-         inputRef: we,
-         open: zP(FP)
-       })
+           return mE.length && mE.reduce((function(mE, XE) {
+             let OE = -1,
+               pE = -1,
+               lE = 0;
+             return XE.forEach(((UE, DE) => {
+               if ("border" === EE.node(UE).dummy) {
+                 let mE = EE.predecessors(UE);
+                 if (mE && mE.length) {
+                   let UE = mE[0];
+                   if (void 0 === UE) return;
+                   pE = EE.node(UE).order, uE(XE, lE, DE, OE, pE), lE = DE, OE = pE
+                 }
+               }
+               uE(XE, lE, XE.length, pE, mE.length)
+             })), XE
+           })), XE
+ ... (106 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1080-L1101` → after: `L1981-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1981-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L1981-L2027) · [Before (L1080-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L1080-L1101)

```diff
-       switch (Pe.type) {
-         case "focus":
-           return tP(tP({}, ee), {}, {
-             eW: !0
-           });
-         case "blur":
-           return tP(tP({}, ee), {}, {
-             eW: !1
-           });
-         case "openDialog":
-           return tP(tP({}, RP), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return tP(tP({}, ee), {}, {
-             isFileDialogActive: !1
- ... (6 more removed lines; see GitHub link above)
+       (function(EE) {
+         let mE = nE(EE),
+           XE = EE.graph(),
+           uE = XE.ranksep,
+           OE = XE.rankalign,
+           pE = 0;
+         mE.forEach((mE => {
+           let XE = mE.reduce(((mE, XE) => {
+             var uE;
+             let OE = null != (uE = EE.node(XE).height) ? uE : 0;
+             return mE > OE ? mE : OE
+           }), 0);
+           mE.forEach((mE => {
+             let uE = EE.node(mE);
+             uE.y = "top" === OE ? pE + uE.height / 2 : "bottom" === OE ? pE + XE - uE.height / 2 : pE + XE / 2
+           })), pE += XE + uE
+ ... (31 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1103-L1106` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L2029-L2030) · [Before (L1103-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L1103-L1106)

```diff
-         case "setFiles":
-           return tP(tP({}, ee), {}, {
-             acceptedFiles: Pe.acceptedFiles,
-             fileRejections: Pe.fileRejections
+           lE.setGraph({
+             rankdir: OE.rankdir
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1108-L1110` → after: `L2032-L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2032-L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L2032-L2099) · [Before (L1108-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L1108-L1110)

```diff
-         case "reset":
-           return tP({}, RP);
-         default:
+           let UE = EE.children(uE);
+           UE.forEach((mE => {
+             let XE = {
+               ...EE.node(mE)
+             };
+             lE.setNode(mE, XE);
+             let OE = EE.parent(mE);
+             OE && OE !== uE && UE.includes(OE) && lE.setParent(mE, OE)
+           }));
+           let DE = new Set;
+           EE.edges().forEach((mE => {
+             let XE = eX(EE, mE.v, uE),
+               OE = eX(EE, mE.w, uE);
+             if (XE && OE && XE !== OE) {
+               let uE = `${XE}\0${OE}`;
+               DE.has(uE) || (DE.add(uE), lE.setEdge(XE, OE, {
+ ... (52 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1115` → after: `L2497-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2497-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/158.js#L2497-L2596) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/158.js#L1115)

```diff
-     function hP() {}
+     function oX(EE, mE) {
+       EE.nodes().forEach((XE => {
+         let uE = EE.node(XE),
+           OE = mE.node(XE);
+         uE && (uE.x = OE.x, uE.y = OE.y, uE.order = OE.order, uE.rank = OE.rank, mE.children(XE).length && (uE.width = OE.width, uE.height = OE.height))
+       })), EE.edges().forEach((XE => {
+         let uE = EE.edge(XE),
+           OE = mE.edge(XE);
+         uE.points = OE.points, Object.hasOwn(OE, "x") && (uE.x = OE.x, uE.y = OE.y)
+       })), EE.graph().width = mE.graph().width, EE.graph().height = mE.graph().height
+     }
+     var JX = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
+       TX = {
+         ranksep: 50,
+         edgesep: 20,
+         nodesep: 50,
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L5-L14` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L23) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L14)

```diff
-   9293: function(ee, Pe, Ne) {
-     var Me;
-     ! function() {
-       var qe, ye = 1e9,
-         Ye = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+     9568: (EE, mE, XE) => {
+       XE.d(mE, {
+         e: () => KE,
+         h: () => qE,
+         i: () => cE,
+         k: () => zE,
+         m: () => FE,
+         n: () => PE,
+         o: () => IE,
+         q: () => DE,
+         r: () => eE,
+         v: () => sE
+       });
+       var uE = XE(9525),
+         OE = XE(9575);
+       const pE = {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L16-L26` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L25-L29) · [Before (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L16-L26)

```diff
-         te = !0,
-         le = "[DecimalError] ",
-         se = le + "Invalid argument: ",
-         Qe = le + "Exponent out of range: ",
-         xe = Math.floor,
-         Re = Math.pow,
-         Le = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
-         me = 1e7,
-         he = 9007199254740991,
-         ue = xe(1286742750677284.5),
-         He = {};
+         lE = new Set(["giveItem", "applyEffect"]);
+ 
+       function UE(EE) {
+         return EE.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L29-L34` → after: `L32-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L32-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L32-L44) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L29-L34)

```diff
-         var Ne, Me, qe, ye, Ye, le, se, Qe, xe = ee.constructor,
-           Re = xe.precision;
-         if (!ee.s || !Pe.s) return Pe.s || (Pe = new xe(ee)), te ? ke(Pe, Re) : Pe;
-         if (se = ee.d, Qe = Pe.d, Ye = ee.e, qe = Pe.e, se = se.slice(), ye = Ye - qe) {
-           for (ye < 0 ? (Me = se, ye = -ye, le = Qe.length) : (Me = Qe, qe = Ye, le = se.length), ye > (le = (Ye = Math.ceil(Re / 7)) > le ? Ye + 1 : le + 1) && (ye = le, Me.length = 1), Me.reverse(); ye--;) Me.push(0);
-           Me.reverse()
+         const XE = [];
+         let uE = 0,
+           OE = null,
+           pE = mE;
+         for (let lE = mE; lE < EE.length; lE++) {
+           const mE = EE[lE];
+           if (null !== OE) "\\" === mE ? lE++ : mE === OE && (OE = null);
+           else if ('"' === mE || "'" === mE || "`" === mE) OE = mE;
+           else if ("([{".includes(mE)) uE++;
+           else if (")]}".includes(mE)) {
+             if (0 === uE) return XE.push(EE.slice(pE, lE).trim()), XE;
+             uE--
+           } else "," === mE && 0 === uE && (XE.push(EE.slice(pE, lE).trim()), pE = lE + 1)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L36-L38` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L46) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L36-L38)

```diff
-         for ((le = se.length) - (ye = Qe.length) < 0 && (ye = le, Me = Qe, Qe = se, se = Me), Ne = 0; ye;) Ne = (se[--ye] = se[ye] + Qe[ye] + Ne) / me | 0, se[ye] %= me;
-         for (Ne && (se.unshift(Ne), ++qe), le = se.length; 0 == se[--le];) se.pop();
-         return Pe.d = se, Pe.e = qe, te ? ke(Pe, Re) : Pe
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L41-L42` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L49-L53) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L41-L42)

```diff
-       function de(ee, Pe, Ne) {
-         if (ee !== ~~ee || ee < Pe || ee > Ne) throw Error(se + ee)
+       function qE(EE, mE) {
+         var XE, uE, OE, pE;
+         const lE = null !== (XE = null !== (uE = null === (OE = /^\[\s*(.*?)\s*\]$/.exec(null !== EE && void 0 !== EE ? EE : "")) || void 0 === OE ? void 0 : OE[1]) && void 0 !== uE ? uE : EE) && void 0 !== XE ? XE : "",
+           UE = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(lE);
+         return null !== UE ? UE[2] : null !== (pE = mE.get(lE)) && void 0 !== pE ? pE : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L46-L54` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L57-L58) · [Before (L46-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L46-L54)

```diff
-         var Pe, Ne, Me, qe = ee.length - 1,
-           ye = "",
-           Ye = ee[0];
-         if (qe > 0) {
-           for (ye += Ye, Pe = 1; Pe < qe; Pe++)(Ne = 7 - (Me = ee[Pe] + "").length) && (ye += Ke(Ne)), ye += Me;
-           (Ne = 7 - (Me = (Ye = ee[Pe]) + "").length) && (ye += Ke(Ne))
-         } else if (0 === Ye) return "0";
-         for (; Ye % 10 === 0;) Ye /= 10;
-         return ye + Ye
+         const mE = /\bapi\.\w+\s*\(/.exec(EE);
+         return null === mE ? null : DE(EE, mE.index + mE[0].length)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L221-L230` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L61-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L61-L74) · [Before (L221-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L221-L230)

```diff
-         function Pe(ee, Pe, Ne, Me) {
-           var qe, ye;
-           if (Ne != Me) ye = Ne > Me ? 1 : -1;
-           else
-             for (qe = ye = 0; qe < Ne; qe++)
-               if (ee[qe] != Pe[qe]) {
-                 ye = ee[qe] > Pe[qe] ? 1 : -1;
-                 break
-               } return ye
-         }
+       function IE(EE, mE, XE, uE) {
+         var OE, pE;
+         const lE = null === (OE = CE(mE)) || void 0 === OE ? void 0 : OE[0];
+         if (void 0 === EE || void 0 === lE) return !1;
+         if (EE.replace(/\s+/g, "") === lE.replace(/\s+/g, "")) return !0;
+         const UE = null === (pE = uE.callbacks.find((EE => {
+             let {
+               name: mE
+             } = EE;
+             return mE === XE
+           }))) || void 0 === pE ? void 0 : pE.params,
+           DE = (null !== UE && void 0 !== UE ? UE : []).filter((EE => null !== EE && /player|id$|^p$/i.test(EE)));
+         return void 0 !== UE && 1 === DE.length
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L232-L253` → after: `L76-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L76-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L76-L112) · [Before (L232-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L232-L253)

```diff
-         function Ne(ee, Pe, Ne) {
-           for (var Me = 0; Ne--;) ee[Ne] -= Me, Me = ee[Ne] < Pe[Ne] ? 1 : 0, ee[Ne] = Me * me + ee[Ne] - Pe[Ne];
-           for (; !ee[0] && ee.length > 1;) ee.shift()
-         }
-         return function(Me, qe, ye, Ye) {
-           var te, se, Qe, xe, Re, Le, he, ue, He, Xe, de, Ve, Fe, Se, je, Ke, ze, We, De = Me.constructor,
-             Je = Me.s == qe.s ? 1 : -1,
-             ve = Me.d,
-             pe = qe.d;
-           if (!Me.s) return new De(Me);
-           if (!qe.s) throw Error(le + "Division by zero");
-           for (se = Me.e - qe.e, ze = pe.length, je = ve.length, ue = (he = new De(Je)).d = [], Qe = 0; pe[Qe] == (ve[Qe] || 0);) ++Qe;
-           if (pe[Qe] > (ve[Qe] || 0) && --se, (Ve = null == ye ? ye = De.precision : Ye ? ye + (Ze(Me) - Ze(qe)) + 1 : ye) < 0) return new De(0);
-           if (Ve = Ve / 7 + 2 | 0, Qe = 0, 1 == ze)
-             for (xe = 0, pe = pe[0], Ve++;
-               (Qe < je || xe) && Ve--; Qe++) Fe = xe * me + (ve[Qe] || 0), ue[Qe] = Fe / pe | 0, xe = Fe % pe | 0;
- ... (6 more removed lines; see GitHub link above)
+       function cE(EE, mE, XE) {
+         let CE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === EE || null === mE || null === XE || void 0 === XE || EE.length > uE.t || /\breplace\b/i.test(mE)) return null;
+         const cE = new Set(XE.callbacks.map((EE => {
+             let {
+               name: mE
+             } = EE;
+             return mE
+           }))),
+           LE = [...mE.matchAll(OE.e)].map((EE => {
+             let [mE] = EE;
+             return mE
+           })).filter((EE => cE.has(EE)));
+         if (1 !== new Set(LE).size) return null;
+         const ME = LE[0],
+           eE = wE(XE.constants);
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L255-L270` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L114-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L114-L124) · [Before (L255-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L255-L270)

```diff
-           return ue[0] || ue.shift(), he.e = se, ke(he, Ye ? ye + Ze(he) + 1 : ye)
-         }
-       }();
- 
-       function Se(ee, Pe) {
-         var Ne, Me, ye, Ye, le, se = 0,
-           xe = 0,
-           Le = ee.constructor,
-           me = Le.precision;
-         if (Ze(ee) > 16) throw Error(Qe + Ze(ee));
-         if (!ee.s) return new Le(qe);
-         for (null == Pe ? (te = !1, le = me) : le = Pe, Ye = new Le(.03125); ee.abs().gte(.1);) ee = ee.times(Ye), xe += 5;
-         for (le += Math.log(Re(2, xe)) / Math.LN10 * 2 + 5 | 0, Ne = Me = ye = new Le(qe), Le.precision = le;;) {
-           if (Me = ke(Me.times(ee), le), Ne = Ne.times(++se), Ve((Ye = ye.plus(Fe(Me, Ne, le))).d).slice(0, le) === Ve(ye.d).slice(0, le)) {
-             for (; xe--;) ye = ke(ye.times(ye), le);
-             return Le.precision = me, null == Pe ? (te = !0, ke(ye, me)) : ye
+           if (!lE.has(mE)) continue;
+           const yE = cE.flatMap((EE => {
+               const mE = qE(EE, eE);
+               return null === mE ? [] : [mE]
+             })),
+             bE = 0 === yE.length ? void 0 : (null !== (AE = XE.calls) && void 0 !== AE ? AE : []).find((EE => EE.name === mE && (0, OE.f)(EE.where) === ME && EE.strings.join("\n") === yE.join("\n") && (void 0 === EE.line || IE(cE[0], EE.line, ME, XE)) && (CE || void 0 === EE.line … [truncated]
+           var JE;
+           if (void 0 !== bE) return {
+             where: bE.where,
+             line: null !== (JE = bE.line) && void 0 !== JE ? JE : null,
+             text: bE.strings.join(", ")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L275-L279` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L129-L130) · [Before (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L275-L279)

```diff
- 
-       function Ze(ee) {
-         for (var Pe = 7 * ee.e, Ne = ee.d[0]; Ne >= 10; Ne /= 10) Pe++;
-         return Pe
-       }
+       const LE = /^\s*api\.\w+\s*\(/,
+         ME = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L282-L283` → after: `L133-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L133-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L133-L151) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L282-L283)

```diff
-         if (Pe > ee.LN10.sd()) throw te = !0, Ne && (ee.precision = Ne), Error(le + "LN10 precision limit exceeded");
-         return ke(new ee(ee.LN10), Pe)
+         if (null === EE || EE.length > uE.t) return null;
+         const OE = EE.split("\n"),
+           pE = [],
+           lE = [];
+         let UE = "";
+         for (const uE of OE) {
+           const EE = AE(uE) && !oE(UE) ? cE(uE, mE, XE) : null;
+           null !== EE && JE(uE, EE, XE) ? pE.push({
+             line: uE.trim(),
+             done: EE
+           }) : lE.push(uE), "" === uE.trim() || /^\s*\/\//.test(uE) || (UE = uE)
+         }
+         const DE = lE.join("\n").trim(),
+           qE = DE.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           CE = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(qE);
+         return 0 !== pE.length && CE ? {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L287-L288` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L155-L158) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L287-L288)

```diff
-         for (var Pe = ""; ee--;) Pe += "0";
-         return Pe
+         const mE = LE.exec(EE);
+         if (null === mE) return !1;
+         const XE = PE(EE, mE[0].length);
+         return null !== XE && /^\s*;?\s*(?:\/\/.*)?$/.test(EE.slice(XE + 1))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L292-L304` → after: `L162-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L162-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L162-L172) · [Before (L292-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L292-L304)

```diff
-         var Ne, Me, ye, Ye, se, Qe, xe, Re, Le, me = 1,
-           he = ee,
-           ue = he.d,
-           He = he.constructor,
-           Xe = He.precision;
-         if (he.s < 1) throw Error(le + (he.s ? "NaN" : "-Infinity"));
-         if (he.eq(qe)) return new He(0);
-         if (null == Pe ? (te = !1, Re = Xe) : Re = Pe, he.eq(10)) return null == Pe && (te = !0), je(He, Re);
-         if (Re += 10, He.precision = Re, Me = (Ne = Ve(ue)).charAt(0), Ye = Ze(he), !(Math.abs(Ye) < 15e14)) return xe = je(He, Re + 2, Xe).times(Ye + ""), he = ze(new He(Me + "." + Ne.slice(1)), Re - 10).plus(xe), He.precision = Xe, null == Pe ? (te = !0, ke(he, Xe)) : he;
-         for (; Me < 7 && 1 != Me || 1 == Me && Ne.charAt(1) > 3;) Me = (Ne = Ve((he = he.times(ee)).d)).charAt(0), me++;
-         for (Ye = Ze(he), Me > 1 ? (he = new He("0." + Ne), Ye++) : he = new He(Me + "." + Ne.slice(1)), Qe = se = he = Fe(he.minus(qe), he.plus(qe), Re), Le = ke(he.times(he), Re), ye = 3;;) {
-           if (se = ke(se.times(Le), Re), Ve((xe = Qe.plus(Fe(se, new He(ye), Re))).d).slice(0, Re) === Ve(Qe.d).slice(0, Re)) return Qe = Qe.times(2), 0 !== Ye && (Qe = Qe.plus(je(He, Re + 2, Xe).times(Ye + ""))), Qe = Fe(Qe, new He(me), Re), He.precision = Xe, null == Pe ? (te = … [truncated]
-           Qe = xe, ye += 2
+         let XE = 0,
+           uE = null;
+         for (let OE = mE; OE < EE.length; OE++) {
+           const mE = EE[OE];
+           if (null !== uE) "\\" === mE ? OE++ : mE === uE && (uE = null);
+           else if ('"' === mE || "'" === mE || "`" === mE) uE = mE;
+           else if ("([{".includes(mE)) XE++;
+           else if (")]}".includes(mE)) {
+             if (0 === XE) return OE;
+             XE--
+           }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L308-L320` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L177-L179) · [Before (L308-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L308-L320)

```diff
-       function We(ee, Pe) {
-         var Ne, Me, qe;
-         for ((Ne = Pe.indexOf(".")) > -1 && (Pe = Pe.replace(".", "")), (Me = Pe.search(/e/i)) > 0 ? (Ne < 0 && (Ne = Me), Ne += +Pe.slice(Me + 1), Pe = Pe.substring(0, Me)) : Ne < 0 && (Ne = Pe.length), Me = 0; 48 === Pe.charCodeAt(Me);) ++Me;
-         for (qe = Pe.length; 48 === Pe.charCodeAt(qe - 1);) --qe;
-         if (Pe = Pe.slice(Me, qe)) {
-           if (qe -= Me, Ne = Ne - Me - 1, ee.e = xe(Ne / 7), ee.d = [], Me = (Ne + 1) % 7, Ne < 0 && (Me += 7), Me < qe) {
-             for (Me && ee.d.push(+Pe.slice(0, Me)), qe -= 7; Me < qe;) ee.d.push(+Pe.slice(Me, Me += 7));
-             Me = 7 - (Pe = Pe.slice(Me)).length
-           } else Me -= qe;
-           for (; Me--;) Pe += "0";
-           if (ee.d.push(+Pe), te && (ee.e > ue || ee.e < -ue)) throw Error(Qe + Ne)
-         } else ee.s = 0, ee.e = 0, ee.d = [0];
-         return ee
+       function oE(EE) {
+         const mE = EE.replace(/\/\/.*$/, "").trim();
+         return ME.test(mE) && !/[{;]$/.test(mE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L324-L371` → after: `L183-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L183-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L183-L187) · [Before (L324-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L324-L371)

```diff
-         var Me, qe, ye, Ye, le, se, Le, he, He = ee.d;
-         for (Ye = 1, ye = He[0]; ye >= 10; ye /= 10) Ye++;
-         if ((Me = Pe - Ye) < 0) Me += 7, qe = Pe, Le = He[he = 0];
-         else {
-           if ((he = Math.ceil((Me + 1) / 7)) >= (ye = He.length)) return ee;
-           for (Le = ye = He[he], Ye = 1; ye >= 10; ye /= 10) Ye++;
-           qe = (Me %= 7) - 7 + Ye
-         }
-         if (void 0 !== Ne && (le = Le / (ye = Re(10, Ye - qe - 1)) % 10 | 0, se = Pe < 0 || void 0 !== He[he + 1] || Le % ye, se = Ne < 4 ? (le || se) && (0 == Ne || Ne == (ee.s < 0 ? 3 : 2)) : le > 5 || 5 == le && (4 == Ne || se || 6 == Ne && (Me > 0 ? qe > 0 ? Le / Re(10, Ye -  … [truncated]
-         if (0 == Me ? (He.length = he, ye = 1, he--) : (He.length = he + 1, ye = Re(10, 7 - Me), He[he] = qe > 0 ? (Le / Re(10, Ye - qe) % Re(10, qe) | 0) * ye : 0), se)
-           for (;;) {
-             if (0 == he) {
-               (He[0] += ye) == me && (He[0] = 1, ++ee.e);
-               break
-             }
-             if (He[he] += ye, He[he] != me) break;
- ... (32 more removed lines; see GitHub link above)
+         var uE, OE;
+         if (!lE.has(null !== (uE = gE(EE)) && void 0 !== uE ? uE : "") || null === mE.line) return !0;
+         const pE = CE(EE),
+           UE = wE(null !== (OE = null === XE || void 0 === XE ? void 0 : XE.constants) && void 0 !== OE ? OE : []);
+         return null !== pE && TE(pE, mE.line, UE)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L375-L394` → after: `L191-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L191-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L191-L205) · [Before (L375-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L375-L394)

```diff
-         var Me, qe = Ze(ee),
-           ye = Ve(ee.d),
-           Ye = ye.length;
-         return Pe ? (Ne && (Me = Ne - Ye) > 0 ? ye = ye.charAt(0) + "." + ye.slice(1) + Ke(Me) : Ye > 1 && (ye = ye.charAt(0) + "." + ye.slice(1)), ye = ye + (qe < 0 ? "e" : "e+") + qe) : qe < 0 ? (ye = "0." + Ke(-qe - 1) + ye, Ne && (Me = Ne - Ye) > 0 && (ye += Ke(Me))) : qe >=  … [truncated]
-       }
- 
-       function ve(ee, Pe) {
-         if (ee.length > Pe) return ee.length = Pe, !0
-       }
- 
-       function pe(ee) {
-         if (!ee || "object" !== typeof ee) throw Error(le + "Object expected");
-         var Pe, Ne, Me, qe = ["precision", 1, ye, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (Pe = 0; Pe < qe.length; Pe += 3)
-           if (void 0 !== (Me = ee[Ne = qe[Pe]])) {
-             if (!(xe(Me) === Me && Me >= qe[Pe + 1] && Me <= qe[Pe + 2])) throw Error(se + Ne + ": " + Me);
- ... (4 more removed lines; see GitHub link above)
+         var uE, OE;
+         let pE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const lE = CE(mE);
+         if (null === lE) return !1;
+         const UE = null !== (uE = yE[null !== (OE = gE(mE)) && void 0 !== OE ? OE : ""]) && void 0 !== uE ? uE : [],
+           DE = EE => {
+             var mE;
+             return null !== (mE = qE(EE, XE)) && void 0 !== mE ? mE : EE.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let CE = 1; CE < Math.max(EE.length, lE.length); CE++) {
+           var IE, cE;
+           const mE = null !== (IE = EE[CE]) && void 0 !== IE ? IE : UE[CE],
+             uE = null !== (cE = lE[CE]) && void 0 !== cE ? cE : UE[CE];
+           if (void 0 === mE || void 0 === uE) return !1;
+           if ((!pE || null === qE(mE, XE)) && DE(mE) !== DE(uE)) return !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L396` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L207) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L396)

```diff
-         return this
+         return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L398-L399` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L209-L218) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L398-L399)

```diff
-       Ye = function ee(Pe) {
-         var Ne, Me, qe;
+       const yE = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         bE = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         HE = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         hE = /`([^`\n]+)`/g,
+         jE = 1e3;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L401-L410` → after: `L220-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L220-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L220-L245) · [Before (L401-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L401-L410)

```diff
-         function ye(ee) {
-           var Pe = this;
-           if (!(Pe instanceof ye)) return new ye(ee);
-           if (Pe.constructor = ye, ee instanceof ye) return Pe.s = ee.s, Pe.e = ee.e, void(Pe.d = (ee = ee.d) ? ee.slice() : ee);
-           if ("number" === typeof ee) {
-             if (0 * ee !== 0) throw Error(se + ee);
-             if (ee > 0) Pe.s = 1;
-             else {
-               if (!(ee < 0)) return Pe.s = 0, Pe.e = 0, void(Pe.d = [0]);
-               ee = -ee, Pe.s = -1
+       function zE(EE, mE) {
+         if (null === mE || void 0 === mE || EE.length > jE || !EE.includes("api.")) return null;
+         const XE = new Set([...EE.matchAll(OE.e)].map((EE => {
+           let [mE] = EE;
+           return mE
+         })));
+         if (XE.size > 1 || 0 === XE.size && !HE.test(EE)) return null;
+         const uE = 1 === XE.size ? [...XE][0] : "onPlayerJoin",
+           pE = wE(mE.constants);
+         for (const [, CE] of EE.matchAll(hE))
+           for (const EE of CE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+             var lE;
+             const XE = EE[1],
+               IE = Object.hasOwn(bE, XE) ? bE[XE] : void 0,
+               cE = void 0 === IE ? null : DE(CE, EE.index + EE[0].length),
+               LE = null === cE || void 0 === IE ? null : qE(cE[IE], pE);
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L414-L442` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L248) · [Before (L414-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L414-L442)

```diff
-           if ("string" !== typeof ee) throw Error(se + ee);
-           if (45 === ee.charCodeAt(0) ? (ee = ee.slice(1), Pe.s = -1) : Pe.s = 1, !Le.test(ee)) throw Error(se + ee);
-           We(Pe, ee)
-         }
-         if (ye.prototype = He, ye.ROUND_UP = 0, ye.ROUND_DOWN = 1, ye.ROUND_CEIL = 2, ye.ROUND_FLOOR = 3, ye.ROUND_HALF_UP = 4, ye.ROUND_HALF_DOWN = 5, ye.ROUND_HALF_EVEN = 6, ye.ROUND_HALF_CEIL = 7, ye.ROUND_HALF_FLOOR = 8, ye.clone = ee, ye.config = ye.set = pe, void 0 === Pe & … [truncated]
-           for (qe = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Ne = 0; Ne < qe.length;) Pe.hasOwnProperty(Me = qe[Ne++]) || (Pe[Me] = this[Me]);
-         return ye.config(Pe), ye
-       }(Ye), Ye.default = Ye.Decimal = Ye, qe = new Ye(1), void 0 === (Me = function() {
-         return Ye
-       }.call(Pe, Ne, Pe, ee)) || (ee.exports = Me)
-     }()
-   },
-   8875: (ee, Pe, Ne) => {
-     var Me = Ne(8347)(Ne(8191), "DataView");
-     ee.exports = Me
-   },
- ... (13 more removed lines; see GitHub link above)
+         return null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L444-L452` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L250-L252) · [Before (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L444-L452)

```diff
-     }
-     le.prototype.clear = Me, le.prototype.delete = qe, le.prototype.get = ye, le.prototype.has = Ye, le.prototype.set = te, ee.exports = le
-   },
-   8418: (ee, Pe, Ne) => {
-     var Me = Ne(8422),
-       qe = Ne(8429),
-       ye = Ne(8443),
-       Ye = Ne(8449),
-       te = Ne(8451);
+       const QE = 4,
+         SE = 2,
+         iE = 50;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L454-L459` → after: `L254-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L254-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L254-L278) · [Before (L454-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L454-L459)

```diff
-     function le(ee) {
-       var Pe = -1,
-         Ne = null == ee ? 0 : ee.length;
-       for (this.clear(); ++Pe < Ne;) {
-         var Me = ee[Pe];
-         this.set(Me[0], Me[1])
+       function sE(EE) {
+         var mE, XE;
+         if (null === EE || void 0 === EE) return null;
+         const uE = (null !== (mE = EE.calls) && void 0 !== mE ? mE : []).flatMap((EE => {
+             let {
+               name: mE,
+               strings: XE,
+               where: uE
+             } = EE;
+             return "onPlayerJoin" !== (0, OE.f)(uE) || void 0 === XE[0] ? [] : "giveItem" === mE ? [XE[0]] : "applyEffect" === mE ? [`the ${XE[0]} effect`] : []
+           })),
+           pE = (null !== (XE = EE.messages) && void 0 !== XE ? XE : []).filter((EE => {
+             let {
+               where: mE
+             } = EE;
+             return "onPlayerJoin" === (0, OE.f)(mE)
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L475-L480` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L281-L283) · [Before (L475-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L475-L480)

```diff
-     function le(ee) {
-       var Pe = -1,
-         Ne = null == ee ? 0 : ee.length;
-       for (this.clear(); ++Pe < Ne;) {
-         var Me = ee[Pe];
-         this.set(Me[0], Me[1])
+       function RE(EE) {
+         var mE;
+         return EE.length <= 1 ? null !== (mE = EE[0]) && void 0 !== mE ? mE : "" : `${EE.slice(0,-1).join(", ")} and ${EE[EE.length-1]}`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L482-L496` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L285) · [Before (L482-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L482-L496)

```diff
-     }
-     le.prototype.clear = Me, le.prototype.delete = qe, le.prototype.get = ye, le.prototype.has = Ye, le.prototype.set = te, ee.exports = le
-   },
-   8878: (ee, Pe, Ne) => {
-     var Me = Ne(8347)(Ne(8191), "Promise");
-     ee.exports = Me
-   },
-   8880: (ee, Pe, Ne) => {
-     var Me = Ne(8347)(Ne(8191), "Set");
-     ee.exports = Me
-   },
-   8718: (ee, Pe, Ne) => {
-     var Me = Ne(8311),
-       qe = Ne(8726),
-       ye = Ne(8729);
+       const BE = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L498-L1073` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L287-L288) · [Before (L498-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L498-L1073)

```diff
-     function Ye(ee) {
-       var Pe = -1,
-         Ne = null == ee ? 0 : ee.length;
-       for (this.__data__ = new Me; ++Pe < Ne;) this.add(ee[Pe])
-     }
-     Ye.prototype.add = Ye.prototype.push = qe, Ye.prototype.has = ye, ee.exports = Ye
-   },
-   8660: (ee, Pe, Ne) => {
-     var Me = Ne(8418),
-       qe = Ne(8668),
-       ye = Ne(8675),
-       Ye = Ne(8677),
-       te = Ne(8686),
-       le = Ne(8691);
- 
-     function se(ee) {
- ... (560 more removed lines; see GitHub link above)
+       function fE(EE) {
+         return new Set(EE.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((EE => "" === EE || BE.has(EE) ? [] : /^(?:minutes?|mins?)$/.test(EE) ? ["min"] : /^(?:seconds?|secs?)$/.test(EE) ? ["sec"] : [EE.length > 3 && EE … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1075-L1109` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L290-L293) · [Before (L1075-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1075-L1109)

```diff
-       return Le
-     }
-   },
-   8740: ee => {
-     ee.exports = function(ee, Pe) {
-       return ee.has(Pe)
-     }
-   },
-   8284: (ee, Pe, Ne) => {
-     var Me = Ne(8254),
-       qe = Ne(8290),
-       ye = Ne(8293),
-       Ye = Ne(8494);
-     ee.exports = function(ee, Pe) {
-       return Me(ee) ? ee : qe(ee, Pe) ? [ee] : ye(Ye(ee))
-     }
- ... (19 more removed lines; see GitHub link above)
+ 
+       function KE(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const uE = fE(EE),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1111-L1165` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L295) · [Before (L1111-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1111-L1165)

```diff
-         if (!le && !Qe && !Ye && ee > Pe || Ye && te && se && !le && !Qe || qe && te && se || !Ne && se || !ye) return 1;
-         if (!qe && !Ye && !Qe && ee < Pe || Qe && Ne && ye && !qe && !Ye || le && Ne && ye || !te && ye || !se) return -1
-       }
-       return 0
-     }
-   },
-   8986: (ee, Pe, Ne) => {
-     var Me = Ne(8994);
-     ee.exports = function(ee, Pe, Ne) {
-       for (var qe = -1, ye = ee.criteria, Ye = Pe.criteria, te = ye.length, le = Ne.length; ++qe < te;) {
-         var se = Me(ye[qe], Ye[qe]);
-         if (se) return qe >= le ? se : se * ("desc" == Ne[qe] ? -1 : 1)
-       }
-       return ee.index - Pe.index
-     }
-   },
- ... (39 more removed lines; see GitHub link above)
+         return uE.size >= 2 && uE.size >= XE * OE.size && [...uE].every((EE => OE.has(EE)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1167-L1180` → after: `L297-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L297-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L297-L320) · [Before (L1167-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1167-L1180)

```diff
-     }
-   },
-   9442: (ee, Pe, Ne) => {
-     var Me = Ne(8645),
-       qe = Ne(8590),
-       ye = Ne(8802);
-     ee.exports = function(ee) {
-       return function(Pe, Ne, Ye) {
-         var te = Object(Pe);
-         if (!qe(Pe)) {
-           var le = Me(Ne, 3);
-           Pe = ye(Pe), Ne = function(ee) {
-             return le(te[ee], ee, te)
-           }
+ 
+       function gE(EE) {
+         var mE, XE;
+         return void 0 === EE ? null : null !== (mE = null === (XE = /\bapi\.(\w+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
+       }
+       const WE = .7,
+         xE = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         NE = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function FE(EE, mE, XE, lE, CE) {
+         var IE, LE;
+         if (null === EE || null === mE || null === CE || void 0 === CE || EE.length > uE.t) return null;
+         const ME = (null !== (IE = CE.messages) && void 0 !== IE ? IE : []).filter((EE => !EE.text.includes("\u2026"))),
+           eE = wE(CE.constants),
+           AE = [];
+         for (const uE of EE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1182-L1238` → after: `L322-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L322-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L322-L331) · [Before (L1182-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1182-L1238)

```diff
-         var se = ee(Pe, Ne, Ye);
-         return se > -1 ? te[le ? Pe[se] : se] : void 0
-       }
-     }
-   },
-   8573: (ee, Pe, Ne) => {
-     var Me = Ne(8579),
-       qe = Ne(8587),
-       ye = Ne(8607);
-     ee.exports = function(ee) {
-       return function(Pe, Ne, Ye) {
-         return Ye && "number" != typeof Ye && qe(Pe, Ne, Ye) && (Ne = Ye = void 0), Pe = ye(Pe), void 0 === Ne ? (Ne = Pe, Pe = 0) : Ne = ye(Ne), Ye = void 0 === Ye ? Pe < Ne ? 1 : -1 : ye(Ye), Me(Pe, Ne, Ye, ee)
-       }
-     }
-   },
-   9127: (ee, Pe, Ne) => {
- ... (41 more removed lines; see GitHub link above)
+         if (/\breplace\b/i.test(mE)) {
+           var PE, oE, JE;
+           const EE = null === (PE = /`([^`\n]+)`/.exec(mE)) || void 0 === PE || null === (oE = PE[1]) || void 0 === oE ? void 0 : oE.replace(/\s+/g, " ").trim(),
+             XE = void 0 === EE ? void 0 : ME.find((mE => void 0 !== mE.line && mE.line.replace(/\s+/g, " ").trim() === EE));
+           return void 0 !== XE && 1 === AE.length && gE(XE.line) === AE[0].name && KE(AE[0].text, XE.text, WE) && UE(AE[0].text) !== UE(XE.text) ? {
+             kind: "sameWords",
+             where: XE.where,
+             line: null !== (JE = XE.line) && void 0 !== JE ? JE : null,
+             text: XE.text
+           } : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1240-L1245` → after: `L333-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L333-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L333-L357) · [Before (L1240-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1240-L1245)

```diff
-         if (ue) {
-           if (!qe(Pe, (function(ee, Pe) {
-               if (!ye(ue, Pe) && (He === ee || te(He, ee, Ne, Ye, le))) return ue.push(Pe)
-             }))) {
-             he = !1;
-             break
+         const TE = new Set(CE.callbacks.map((EE => {
+             let {
+               name: mE
+             } = EE;
+             return mE
+           }))),
+           yE = new Set([...mE.matchAll(OE.e)].map((EE => {
+             let [mE] = EE;
+             return mE
+           })).filter((EE => TE.has(EE))));
+         if (1 !== yE.size) return null;
+         const bE = [...yE][0],
+           HE = ME.filter((EE => (0, OE.f)(EE.where) === bE));
+         for (const {
+             name: uE,
+             text: OE
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1321-L1357` → after: `L360-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L360-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L360-L379) · [Before (L1321-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1321-L1357)

```diff
-         ue || (ue = "constructor" == Re)
-       }
-       if (he && !ue) {
-         var Ve = ee.constructor,
-           Fe = Pe.constructor;
-         Ve == Fe || !("constructor" in ee) || !("constructor" in Pe) || "function" == typeof Ve && Ve instanceof Ve && "function" == typeof Fe && Fe instanceof Fe || (he = !1)
-       }
-       return te.delete(ee), te.delete(Pe), he
-     }
-   },
-   8193: (ee, Pe, Ne) => {
-     var Me = "object" == typeof Ne.g && Ne.g && Ne.g.Object === Object && Ne.g;
-     ee.exports = Me
-   },
-   8777: (ee, Pe, Ne) => {
-     var Me = Ne(8779),
- ... (21 more removed lines; see GitHub link above)
+         const jE = HE.find((EE => void 0 !== EE.line && /\bapi\.sendMessage\b/.test(EE.line))),
+           zE = xE.test(`${null!==XE&&void 0!==XE?XE:""}\n${lE}`);
+         var QE;
+         if ("onPlayerJoin" === bE && void 0 !== jE && zE && AE.some((EE => {
+             let {
+               name: mE
+             } = EE;
+             return "sendMessage" === mE
+           }))) return {
+           kind: "secondMessage",
+           where: jE.where,
+           line: null !== (QE = jE.line) && void 0 !== QE ? QE : null,
+           text: jE.text
+         };
+         const SE = (null !== (LE = CE.calls) && void 0 !== LE ? LE : []).filter((EE => "giveItem" === EE.name && (0, OE.f)(EE.where) === bE && void 0 !== EE.strings[0]));
+         return NE.test(null !== XE && void 0 !== XE ? XE : "") && EE.split("\n").some((EE => /\bapi\.giveItem\s*\(/.test(EE) && null !== cE(EE, mE, CE, !0))) && SE.length > 0 ? {
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1359-L1398` → after: `L381-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L381-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L381-L392) · [Before (L1359-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1359-L1398)

```diff
-       return Pe
-     }
-   },
-   8347: (ee, Pe, Ne) => {
-     var Me = Ne(8352),
-       qe = Ne(8383);
-     ee.exports = function(ee, Pe) {
-       var Ne = qe(ee, Pe);
-       return Me(Ne) ? Ne : void 0
-     }
-   },
-   9393: (ee, Pe, Ne) => {
-     var Me = Ne(8859)(Object.getPrototypeOf, Object);
-     ee.exports = Me
-   },
-   8237: (ee, Pe, Ne) => {
- ... (24 more removed lines; see GitHub link above)
+ 
+       function wE(EE) {
+         return new Map(EE.flatMap((EE => {
+           var mE;
+           let {
+             name: XE,
+             value: uE
+           } = EE;
+           const OE = null === (mE = /^(["'`])(.*)\1$/.exec(uE)) || void 0 === mE ? void 0 : mE[2];
+           return void 0 === OE ? [] : [
+             [XE, OE]
+           ]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1883-L1896` → after: `L395-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L395-L405) · [Before (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1883-L1896)

```diff
-     }
-   },
-   8169: (ee, Pe, Ne) => {
-     var Me = Ne(8175),
-       qe = Ne(8184),
-       ye = Ne(8199),
-       Ye = Math.max,
-       te = Math.min;
-     ee.exports = function(ee, Pe, Ne) {
-       var le, se, Qe, xe, Re, Le, me = 0,
-         he = !1,
-         ue = !1,
-         He = !0;
-       if ("function" != typeof ee) throw new TypeError("Expected a function");
+     },
+     9575: (EE, mE, XE) => {
+       XE.d(mE, {
+         c: () => OE,
+         e: () => uE,
+         f: () => pE,
+         g: () => lE,
+         i: () => UE
+       });
+       const uE = /\b(?:on[A-Z]\w*|tick)\b/g,
+         OE = /tick|loop|update/i;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1899-L1901` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L408) · [Before (L1899-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1899-L1901)

```diff
-         var Ne = le,
-           Me = se;
-         return le = se = void 0, me = Pe, xe = ee.apply(Me, Ne)
+         return EE.split(" > ")[0].trim()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1905-L1906` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L412) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1905-L1906)

```diff
-         var Ne = ee - Le;
-         return void 0 === Le || Ne >= Pe || Ne < 0 || ue && ee - me >= Qe
+         return EE.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((EE => EE.split(">").map((EE => EE.trim()))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1909-L1916` → after: `L415-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L415-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L415-L439) · [Before (L1909-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1909-L1916)

```diff
-       function Ve() {
-         var ee = qe();
-         if (de(ee)) return Fe(ee);
-         Re = setTimeout(Ve, function(ee) {
-           var Ne = Pe - (ee - Le);
-           return ue ? te(Ne, Qe - (ee - me)) : Ne
-         }(ee))
-       }
+       function UE(EE) {
+         var mE;
+         const XE = EE.trim(),
+           uE = null === (mE = /^\((.*)\)$/.exec(XE)) || void 0 === mE ? void 0 : mE[1];
+         if (void 0 === uE) return XE;
+         let OE = 0;
+         for (const pE of uE)
+           if (OE += "(" === pE ? 1 : ")" === pE ? -1 : 0, OE < 0) return XE;
+         return uE.trim()
+       }
+     },
+     9562: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => jE,
+         g: () => zE
+       });
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1919` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L442) · [Before (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1919)

```diff
-         return Re = void 0, He && le ? Xe(ee) : (le = se = void 0, xe)
+         return pE.test(EE.split(".").pop())
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L1922-L2171` → after: `L445-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L445-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L445-L477) · [Before (L1922-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L1922-L2171)

```diff
-       function Se() {
-         var ee = qe(),
-           Ne = de(ee);
-         if (le = arguments, se = this, Le = ee, Ne) {
-           if (void 0 === Re) return function(ee) {
-             return me = ee, Re = setTimeout(Ve, Pe), he ? Xe(ee) : xe
-           }(Le);
-           if (ue) return clearTimeout(Re), Re = setTimeout(Ve, Pe), Xe(Le)
-         }
-         return void 0 === Re && (Re = setTimeout(Ve, Pe)), xe
-       }
-       return Pe = ye(Pe) || 0, Me(Ne) && (he = !!Ne.leading, Qe = (ue = "maxWait" in Ne) ? Ye(ye(Ne.maxWait) || 0, Pe) : Qe, He = "trailing" in Ne ? !!Ne.trailing : He), Se.cancel = function() {
-         void 0 !== Re && clearTimeout(Re), me = 0, le = Le = se = Re = void 0
-       }, Se.flush = function() {
-         return void 0 === Re ? xe : Fe(qe())
-       }, Se
- ... (234 more removed lines; see GitHub link above)
+       function LE(EE, mE, XE) {
+         let uE = 0,
+           OE = mE;
+         for (; OE >= 0 && OE < EE.length; OE += XE) {
+           const mE = EE[OE],
+             pE = 1 === XE ? ")]}" : "([{";
+           if ((1 === XE ? "([{" : ")]}").includes(mE)) uE++;
+           else if (pE.includes(mE)) {
+             if (0 === uE) break;
+             uE--
+           } else if (0 === uE) {
+             const uE = 1 === XE ? EE.slice(OE, OE + 2) : EE.slice(OE - 1, OE + 1),
+               pE = ">" === mE && "=" === EE[OE - 1];
+             if ("&&" === uE || "||" === uE || "?:,;".includes(mE) || "=" === mE && "<=" !== uE && ">=" !== uE || pE) break;
+             if ("!" === mE && -1 === XE && "=" !== EE[OE + 1]) return null
+           }
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2173-L2292` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L479-L480) · [Before (L2173-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2173-L2292)

```diff
-     function qe(ee, Pe) {
-       if ("function" != typeof ee || null != Pe && "function" != typeof Pe) throw new TypeError("Expected a function");
-       var Ne = function() {
-         var Me = arguments,
-           qe = Pe ? Pe.apply(this, Me) : Me[0],
-           ye = Ne.cache;
-         if (ye.has(qe)) return ye.get(qe);
-         var Ye = ee.apply(this, Me);
-         return Ne.cache = ye.set(qe, Ye) || ye, Ye
-       };
-       return Ne.cache = new(qe.Cache || Me), Ne
-     }
-     qe.Cache = Me, ee.exports = qe
-   },
-   9266: (ee, Pe, Ne) => {
-     var Me = Ne(9255),
- ... (104 more removed lines; see GitHub link above)
+       function oE(EE) {
+         return EE.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2320` → after: `L483-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L483-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L483-L495) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2320)

```diff
-     function qe() {}
+       function JE(EE) {
+         const mE = oE(EE);
+         return /^(?:cost|price)$/.test(mE.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(mE[0]) || /^(?:needed|required)$/.test(mE.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
+       }
+       const TE = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const yE = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         bE = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2322-L2327` → after: `L497-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L497-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L497-L534) · [Before (L2322-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2322-L2327)

```diff
-     function ye() {}
-     ye.resetWarningCache = qe, ee.exports = function() {
-       function ee(ee, Pe, Ne, qe, ye, Ye) {
-         if (Ye !== Me) {
-           var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw te.name = "Invariant Violation", te
+       function HE(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           lE = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (mE.length > CE) return null;
+         if (uE) return {
+           hint: `a bigger ${EE} makes \`${mE}\` true later, so it lasts longer`,
+           ...ME
+         };
+         const UE = `a bigger ${EE} makes \`${mE}\` true ${XE?"more":"less"} often`,
+           DE = function(EE, mE, XE, uE) {
+             var OE, pE;
+             if (null === mE || ! function(EE) {
+                 const mE = oE(EE);
+                 return mE.includes("void") || mE.includes("height") || "y" === mE.at(-1) && mE.some((EE => bE.test(EE)))
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2331-L2383` → after: `L538-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L538-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L538-L569) · [Before (L2331-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2331-L2383)

```diff
-       function Pe() {
-         return ee
-       }
-       ee.isRequired = ee;
-       var Ne = {
-         array: ee,
-         bigint: ee,
-         bool: ee,
-         func: ee,
-         number: ee,
-         object: ee,
-         string: ee,
-         symbol: ee,
-         any: ee,
-         arrayOf: Pe,
-         element: ee,
- ... (37 more removed lines; see GitHub link above)
+       function hE(EE, mE) {
+         const XE = (0, uE.j)(EE);
+         if (function(EE, mE) {
+             const XE = new RegExp(`^\\s*${(0,uE.j)(EE)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...mE.matchAll(/\bsetTimeout\s*\(/g)].some((EE => {
+               const uE = function(EE, mE) {
+                 let XE = 0,
+                   uE = null,
+                   OE = -1;
+                 for (let pE = mE; pE < EE.length; pE++) {
+                   const mE = EE[pE];
+                   if (null !== uE) "\\" === mE ? pE++ : mE === uE && (uE = null);
+                   else if ('"' === mE || "'" === mE || "`" === mE) uE = mE;
+                   else if ("([{".includes(mE)) XE++;
+                   else if (")]}".includes(mE)) {
+                     if (0 === XE) return -1 === OE ? null : EE.slice(OE + 1, pE);
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2387-L2396` → after: `L572-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L572-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L572-L597) · [Before (L2387-L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2387-L2396)

```diff
-     function Qe(ee) {
-       return function(Pe, Ne, Me) {
-         if (!Pe || !Ne || "object" !== typeof Pe || "object" !== typeof Ne) return ee(Pe, Ne, Me);
-         const {
-           cache: qe
-         } = Me, ye = qe.get(Pe), Ye = qe.get(Ne);
-         if (ye && Ye) return ye === Ne && Ye === Pe;
-         qe.set(Pe, Ne), qe.set(Ne, Pe);
-         const te = ee(Pe, Ne, Me);
-         return qe.delete(Pe), qe.delete(Ne), te
+       function jE(EE, mE) {
+         var XE;
+         return null !== (XE = function(EE, mE, XE) {
+           const pE = `${(0,uE.j)(EE)}(?![\\w$])`,
+             CE = EE => (0, OE.e)(EE, new RegExp(pE), OE.p).length > 0;
+           for (const uE of (0, OE.e)(mE, new RegExp(pE, "g"), OE.p)) {
+             const pE = mE.slice(0, uE.index),
+               ME = mE.slice(uE.index + EE.length),
+               eE = (0, OE.e)(pE, lE, (0, OE.l)("<>=!"))[0];
+             if (void 0 !== eE && DE.test(ME)) {
+               const uE = eE[1],
+                 OE = LE(mE, pE.length - eE[0].length - 1, -1);
+               if (null !== OE && !CE(OE)) {
+                 const mE = uE.startsWith(">") && cE(EE) && IE.test(OE);
+                 return HE(EE, `${OE} ${uE} ${EE}`, uE.startsWith("<"), mE, OE, XE, TE.test(ME))
+               }
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2405-L2411` → after: `L600-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L600-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L600-L626) · [Before (L2405-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2405-L2411)

```diff
-     function Le(ee, Pe) {
-       return ee === Pe || !ee && !Pe && ee !== ee && Pe !== Pe
-     }
-     const {
-       getOwnPropertyDescriptor: me,
-       keys: he
-     } = Object;
+       function zE(EE, mE) {
+         var XE, uE;
+         return null !== (XE = null === (uE = jE(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === uE ? void 0 : uE.hint) && void 0 !== XE ? XE : null
+       }
+     },
+     9555: (EE, mE, XE) => {
+         XE.d(mE, {
+           B: () => vE,
+           F: () => oE,
+           b: () => ME,
+           c: () => CE,
+           g: () => wE,
+           j: () => WE,
+           k: () => DE,
+           m: () => iE,
+           n: () => RE,
+ ... (11 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2413-L2415` → after: `L628-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L628-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L628-L631) · [Before (L2413-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2413-L2415)

```diff
-     function ue(ee, Pe) {
-       return ee.byteLength === Pe.byteLength && De(new Uint8Array(ee), new Uint8Array(Pe))
-     }
+         function DE(EE, mE) {
+           const XE = EE.replace(lE, "").replace(UE, " ").replace(/\s+/g, " ").trim();
+           return XE.length > mE ? `${qE(XE,mE-1).trimEnd()}\u2026` : XE
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2417-L2423` → after: `L633-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L633-L636) · [Before (L2417-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2417-L2423)

```diff
-     function He(ee, Pe, Ne) {
-       let Me = ee.length;
-       if (Pe.length !== Me) return !1;
-       for (; Me-- > 0;)
-         if (!Ne.equals(ee[Me], Pe[Me], Me, Me, ee, Pe, Ne)) return !1;
-       return !0
-     }
+         function qE(EE, mE) {
+           const XE = EE.charCodeAt(mE - 1);
+           return EE.slice(0, XE >= 55296 && XE <= 56319 ? mE - 1 : mE)
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2425-L2427` → after: `L638-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L638-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L638-L643) · [Before (L2425-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2425-L2427)

```diff
-     function Xe(ee, Pe) {
-       return ee.byteLength === Pe.byteLength && De(new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength), new Uint8Array(Pe.buffer, Pe.byteOffset, Pe.byteLength))
-     }
+         function CE(EE, mE) {
+           return EE.length <= mE ? EE : `${qE(EE,Math.max(0,mE-1))}\u2026`
+         }
+         const IE = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           cE = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           LE = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2429-L2431` → after: `L645-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L645-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L645-L652) · [Before (L2429-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2429-L2431)

```diff
-     function de(ee, Pe) {
-       return Le(ee.getTime(), Pe.getTime())
-     }
+         function ME(EE) {
+           var mE, XE, uE, OE;
+           const pE = DE(EE, 1 / 0);
+           if ("" === pE) return "empty";
+           const lE = null !== (mE = null === (XE = pE.match(IE)) || void 0 === XE ? void 0 : XE.length) && void 0 !== mE ? mE : 0,
+             UE = null !== (uE = null === (OE = pE.match(LE)) || void 0 === OE ? void 0 : OE.length) && void 0 !== uE ? uE : 0;
+           return lE > 0 && (cE.test(pE) ? lE >= UE : lE >= 2 && lE > UE) ? "updateNotes" : "description"
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2433-L2435` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L654-L656) · [Before (L2433-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2433-L2435)

```diff
-     function Ve(ee, Pe) {
-       return ee.name === Pe.name && ee.message === Pe.message && ee.cause === Pe.cause && ee.stack === Pe.stack
-     }
+         function eE(EE) {
+           return `game-text-${EE}`
+         }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2437-L2439` → after: `L658-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L658-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L658-L663) · [Before (L2437-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2437-L2439)

```diff
-     function Fe(ee, Pe) {
-       return ee === Pe
-     }
+         function AE() {
+           return Array.from({
+             length: 6
+           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+         }
+         const PE = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2441-L2465` → after: `L665-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L665-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L665-L668) · [Before (L2441-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2441-L2465)

```diff
-     function Se(ee, Pe, Ne) {
-       const Me = ee.size;
-       if (Me !== Pe.size) return !1;
-       if (!Me) return !0;
-       const qe = new Array(Me),
-         ye = ee.entries();
-       let Ye, te, le = 0;
-       for (;
-         (Ye = ye.next()) && !Ye.done;) {
-         const Me = Pe.entries();
-         let ye = !1,
-           se = 0;
-         for (;
-           (te = Me.next()) && !te.done;) {
-           if (qe[se]) {
-             se++;
- ... (9 more removed lines; see GitHub link above)
+         function oE(EE, mE) {
+           let XE = mE;
+           for (let uE = ""; XE !== uE;) uE = XE, XE = XE.replace(PE, "");
+           return `<${EE}>\n${XE}\n</${EE}>`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2467-L2472` → after: `L670-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L670-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L670-L681) · [Before (L2467-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2467-L2472)

```diff
-         if (!ye) return !1;
-         le++
-       }
-       return !0
-     }
-     const Ze = Le;
+         const JE = {
+             sources: .08,
+             events: .38,
+             codeOnlyEvents: .08,
+             callbacks: .15,
+             playerText: .17,
+             constants: .1,
+             notes: .04
+           },
+           TE = .15,
+           yE = 100,
+           bE = "Messages my game sends";
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2474-L2481` → after: `L683-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L683-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L683-L727) · [Before (L2474-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2474-L2481)

```diff
-     function je(ee, Pe, Ne) {
-       const Me = he(ee);
-       let qe = Me.length;
-       if (he(Pe).length !== qe) return !1;
-       for (; qe-- > 0;)
-         if (!ve(ee, Pe, Ne, Me[qe])) return !1;
-       return !0
-     }
+         function HE(EE) {
+           return EE.map((EE => {
+                 let {
+                   text: mE,
+                   where: XE,
+                   line: uE
+                 } = EE;
+                 return void 0 === uE ? `- ${XE}: ${JSON.stringify(CE(mE,yE))}` : `- ${XE}, current line ${OE=uE,OE.includes("`")?`\`\` ${OE} \`\``: `\`${OE}\``
+               }
+               `;var OE}))}const hE=/[<>*/%+]|-\s*[\w(]|[!=]==?/,jE=.2;function zE(EE){return EE>=1e3?Math.round(EE/100)/10+"k":String(EE)}function QE(EE,mE){return EE.length>mE?`
+               $ {
+                 qE(EE, mE - 2)
+               }
+               \u2026.
+               `:EE}function SE(EE,mE,XE){const uE=[];let OE=0;for(const[pE,lE]of EE.entries()){const UE=EE.length-pE-1,DE=UE>0?XE(UE).length+1:0;if(OE+lE.length+1+DE>mE){const OE=EE.length-pE;return 0===uE.length&&XE(OE).length>mE?[]:[...uE,XE(OE)]}uE.push(lE),OE+=lE.length+1}ret … [truncated]
+               $ {
+ ... (29 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2483-L2492` → after: `L729-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L729-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L729-L745) · [Before (L2483-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2483-L2492)

```diff
-     function Ke(ee, Pe, Ne) {
-       const Me = xe(ee);
-       let qe, ye, Ye, te = Me.length;
-       if (xe(Pe).length !== te) return !1;
-       for (; te-- > 0;) {
-         if (qe = Me[te], !ve(ee, Pe, Ne, qe)) return !1;
-         if (ye = me(ee, qe), Ye = me(Pe, qe), (ye || Ye) && (!ye || !Ye || ye.configurable !== Ye.configurable || ye.enumerable !== Ye.enumerable || ye.writable !== Ye.writable)) return !1
-       }
-       return !0
-     }
+               function WE(EE) {
+                 return EE.omitted.some((EE => gE.test(EE)))
+               }
+               const xE = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), NE = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, FE = /snapshot|balance|heartbeat|periodic|autosave/i;
+ 
+               function wE(EE, mE, XE) {
+                 var uE;
+                 const OE = (null !== (uE = null === XE || void 0 === XE ? void 0 : XE.events) && void 0 !== uE ? uE : []).filter((mE => mE.isLiteralType && mE.eventType.toLowerCase() === EE.toLowerCase()));
+                 return OE.length > 0 && OE.every((EE => {
+                   let {
+                     where: mE,
+                     guard: XE
+                   } = EE;
+                   const uE = mE.split(" > ")[0];
+                   return xE.has(uE) || "tick" === mE && (null === XE || NE.test(XE))
+                 })) ? "timed" : FE.test(EE) || FE.test(mE) ? "named" : null
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2494-L2496` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L747-L749) · [Before (L2494-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2494-L2496)

```diff
-     function ze(ee, Pe) {
-       return Le(ee.valueOf(), Pe.valueOf())
-     }
+               function GE(EE) {
+                 return `fires when: ${EE.where}${null===EE.guard?"":` if ${EE.guard}`}`
+               }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2498-L2500` → after: `L751-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L751-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L751-L965) · [Before (L2498-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2498-L2500)

```diff
-     function We(ee, Pe) {
-       return ee.source === Pe.source && ee.flags === Pe.flags
-     }
+               function vE(EE, mE, XE) {
+                 var OE;
+                 let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE.length;
+                 const UE = EE => Math.floor(XE * JE[EE]),
+                   DE = [],
+                   qE = EE.sources.map((EE => `${EE.name} (${zE(EE.chars)} characters)`)),
+                   IE = `Code: ${zE(EE.totalChars)} characters, ${EE.codeBlockCount} code block${1===EE.codeBlockCount?"":"s"}, ${EE.style}. Largest: ${qE.join(", ")}.`;
+                 DE.push(QE(IE, UE("sources")));
+                 const cE = new Map;
+                 for (const uE of EE.events) {
+                   var LE;
+                   const EE = uE.isLiteralType ? uE.eventType : `(${uE.eventType})`;
+                   cE.set(EE, [...null !== (LE = cE.get(EE)) && void 0 !== LE ? LE : [], uE])
+                 }
+                 const ME = new Map([...cE].map((EE => {
+                     let [mE, XE] = EE;
+ ... (199 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2502-L2525` → after: `L967-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L967-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L967-L973) · [Before (L2502-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2502-L2525)

```diff
-     function ke(ee, Pe, Ne) {
-       const Me = ee.size;
-       if (Me !== Pe.size) return !1;
-       if (!Me) return !0;
-       const qe = new Array(Me),
-         ye = ee.values();
-       let Ye, te;
-       for (;
-         (Ye = ye.next()) && !Ye.done;) {
-         const Me = Pe.values();
-         let ye = !1,
-           le = 0;
-         for (;
-           (te = Me.next()) && !te.done;) {
-           if (!qe[le] && Ne.equals(Ye.value, te.value, Ye.value, te.value, ee, Pe, Ne)) {
-             ye = qe[le] = !0;
- ... (8 more removed lines; see GitHub link above)
+               function UE(EE) {
+                 const mE = EE.lastIndexOf(".");
+                 return -1 === mE ? null : {
+                   object: EE.slice(0, mE),
+                   key: EE.slice(mE + 1)
+                 }
+               }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2527-L2533` → after: `L975-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L975-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L975-L986) · [Before (L2527-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2527-L2533)

```diff
-     function De(ee, Pe) {
-       let Ne = ee.byteLength;
-       if (Pe.byteLength !== Ne || ee.byteOffset !== Pe.byteOffset) return !1;
-       for (; Ne-- > 0;)
-         if (ee[Ne] !== Pe[Ne]) return !1;
-       return !0
-     }
+               function DE(EE) {
+                 const mE = new Map;
+                 for (const {
+                     name: pE
+                   }
+                   of EE) {
+                   var XE, uE, OE;
+                   const EE = null !== (XE = null === (uE = UE(pE)) || void 0 === uE ? void 0 : uE.key) && void 0 !== XE ? XE : pE;
+                   mE.set(EE, (null !== (OE = mE.get(EE)) && void 0 !== OE ? OE : 0) + 1)
+                 }
+                 return mE
+               }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2535-L2537` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L988-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L988-L992) · [Before (L2535-L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2535-L2537)

```diff
-     function Je(ee, Pe) {
-       return ee.hostname === Pe.hostname && ee.pathname === Pe.pathname && ee.protocol === Pe.protocol && ee.port === Pe.port && ee.hash === Pe.hash && ee.username === Pe.username && ee.password === Pe.password
-     }
+               function qE(EE, mE) {
+                 var XE;
+                 const uE = null === (XE = UE(EE)) || void 0 === XE ? void 0 : XE.key;
+                 return void 0 !== uE && 1 === mE.get(uE) ? uE : null
+               }
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2539-L2556` → after: `L994-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L994-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L994-L997) · [Before (L2539-L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2539-L2556)

```diff
-     function ve(ee, Pe, Ne, Me) {
-       return !("_owner" !== Me && "__o" !== Me && "__v" !== Me || !ee.$$typeof && !Pe.$$typeof) || Re(Pe, Me) && Ne.equals(ee[Me], Pe[Me], Me, Me, ee, Pe, Ne)
-     }
-     const pe = {
-         "[object Int8Array]": !0,
-         "[object Uint8Array]": !0,
-         "[object Uint8ClampedArray]": !0,
-         "[object Int16Array]": !0,
-         "[object Uint16Array]": !0,
-         "[object Int32Array]": !0,
-         "[object Uint32Array]": !0,
-         "[object Float16Array]": !0,
-         "[object Float32Array]": !0,
-         "[object Float64Array]": !0,
-         "[object BigInt64Array]": !0,
-         "[object BigUint64Array]": !0
- ... (2 more removed lines; see GitHub link above)
+               function CE(EE) {
+                 const mE = EE.trim();
+                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(mE) ? Number(mE.replace(/_/g, "")) : null
+               }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2558-L2635` → after: `L999-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L999-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L999-L1009) · [Before (L2558-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2558-L2635)

```diff
-     function ne(ee) {
-       let {
-         areArrayBuffersEqual: Pe,
-         areArraysEqual: Ne,
-         areDataViewsEqual: Me,
-         areDatesEqual: qe,
-         areErrorsEqual: ye,
-         areFunctionsEqual: Ye,
-         areMapsEqual: te,
-         areNumbersEqual: le,
-         areObjectsEqual: se,
-         arePrimitiveWrappersEqual: Qe,
-         areRegExpsEqual: xe,
-         areSetsEqual: Re,
-         areTypedArraysEqual: Le,
-         areUrlsEqual: me,
- ... (62 more removed lines; see GitHub link above)
+               function IE(EE) {
+                 const {
+                   name: mE,
+                   value: XE,
+                   declaredWith: uE,
+                   isOwnLine: OE
+                 } = EE;
+                 if (void 0 === uE || !0 !== OE || XE.includes("\u2026") || /^["'`]/.test(XE)) return null;
+                 const pE = UE(mE);
+                 return null === pE ? `${uE} ${mE} = ${XE}` : `${pE.key}: ${XE},`
+               }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2637-L2798` → after: `L1011-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1011-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1011-L1017) · [Before (L2637-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2637-L2798)

```diff
-     function we() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         circular: Pe = !1,
-         createInternalComparator: Ne,
-         createState: Me,
-         strict: qe = !1
-       } = ee, ye = function(ee) {
-         let {
-           circular: Pe,
-           createCustomConfig: Ne,
-           strict: Me
-         } = ee, qe = {
-           areArrayBuffersEqual: ue,
-           areArraysEqual: Me ? Ke : He,
-           areDataViewsEqual: Xe,
- ... (146 more removed lines; see GitHub link above)
+               function cE(EE) {
+                 return null === EE || void 0 === EE ? null : new Map(EE.constants.flatMap((EE => {
+                   const mE = IE(EE);
+                   return null === mE ? [] : [
+                     [EE.name, mE]
+                   ]
+                 })))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2922-L3019` → after: `L1020-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1020-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1020-L1050) · [Before (L2922-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L2922-L3019)

```diff
-     function eP(ee, Pe) {
-       (null == Pe || Pe > ee.length) && (Pe = ee.length);
-       for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
-       return Me
-     }
-     var PP = 1e-4,
-       NP = function(ee, Pe) {
-         return [0, 3 * ee, 3 * Pe - 6 * ee, 3 * ee - 3 * Pe + 1]
-       },
-       MP = function(ee, Pe) {
-         return ee.map((function(ee, Ne) {
-           return ee * Math.pow(Pe, Ne)
-         })).reduce((function(ee, Pe) {
-           return ee + Pe
-         }))
-       },
- ... (82 more removed lines; see GitHub link above)
+               function LE(EE) {
+                 const mE = IE(EE);
+                 if (null === mE) return null;
+                 const XE = UE(EE.name);
+                 return `current line \`${mE}\`${null===XE?"":` inside \`${XE.object}\``}`
+               }
+               const ME = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
+                 eE = 200;
+ 
+               function AE(EE) {
+                 const mE = EE.length > eE ? null : ME.exec(EE.trim());
+                 return null === mE ? null : {
+                   path: mE[2],
+                   value: mE[3].trim()
+                 }
+               }
+ ... (15 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L3021-L3430` → after: `L1052-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1052-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1052-L1085) · [Before (L3021-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L3021-L3430)

```diff
-               return te.isStepper = !0, te.dt = Ye, te
-             }();
-           default:
-             if ("cubic-bezier" === Me.split("(")[0]) return yP(Me)
-         }
-         return "function" === typeof Me ? Me : null
-       };
- 
-     function tP(ee) {
-       return tP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
-         return typeof ee
-       } : function(ee) {
-         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
-       }, tP(ee)
-     }
- 
- ... (394 more removed lines; see GitHub link above)
+                 const [, cE, LE, AE] = IE, bE = UE(LE), hE = null !== (OE = null === bE || void 0 === bE ? void 0 : bE.key) && void 0 !== OE ? OE : LE, jE = `${hE}: ${AE.trim()},`, zE = null === mE || null === (pE = JE.exec(mE)) || void 0 === pE ? void 0 : pE[1];
+                 if (null !== bE && void 0 !== zE && !HE(zE, bE.object)) return {
+                   code: EE,
+                   where: mE
+                 };
+                 if (null !== mE && (null === (lE = PE.exec(mE)) || void 0 === lE ? void 0 : lE[1]) === hE) return {
+                   code: jE,
+                   where: mE
+                 };
+                 const QE = null === mE ? null : oE.exec(mE);
+                 if (null === bE && void 0 === cE && (null === QE || void 0 === QE ? void 0 : QE[2]) === LE) return {
+                   code: `${QE[1]} ${LE} = ${AE.trim()}`,
+                   where: mE
+                 };
+                 if (null === bE || !0 !== (null === XE || void 0 === XE ? void 0 : XE.has(LE))) return {
+                   code: EE,
+ ... (18 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L3679-L3808` → after: `L1089-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1089-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1089-L1110) · [Before (L3679-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L3679-L3808)

```diff
-     function ve(ee) {
-       for (var Pe = 1; Pe < arguments.length; Pe++) {
-         var Ne = null != arguments[Pe] ? arguments[Pe] : {};
-         Pe % 2 ? Je(Object(Ne), !0).forEach((function(Pe) {
-           Ee(ee, Pe, Ne[Pe])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : Je(Object(Ne)).forEach((function(Pe) {
-           Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
-         }))
-       }
-       return ee
-     }
- 
-     function pe(ee, Pe) {
-       for (var Ne = 0; Ne < Pe.length; Ne++) {
-         var Me = Pe[Ne];
-         Me.enumerable = Me.enumerable || !1, Me.configurable = !0, "value" in Me && (Me.writable = !0), Object.defineProperty(ee, Te(Me.key), Me)
- ... (114 more removed lines; see GitHub link above)
+               function HE(EE, mE) {
+                 return EE === mE || mE.startsWith(`${EE}.`)
+               }
+             }, 9525: (EE, mE, XE) => {
+               XE.d(mE, {
+                 C: () => AE,
+                 G: () => JE,
+                 H: () => yE,
+                 L: () => oE,
+                 M: () => IE,
+                 Q: () => qE,
+                 S: () => LE,
+                 e: () => ME,
+                 g: () => UE,
+                 j: () => lE,
+                 k: () => eE,
+ ... (6 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L3810-L4247` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1112-L1114) · [Before (L3810-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L3810-L4247)

```diff
-               return Pe.renderDotItem(le, Me)
-             })),
-             me = {
-               clipPath: ee ? "url(#clipPath-".concat(Ne ? "" : "dots-").concat(Me, ")") : null
-             };
-           return qe.createElement(de.b, De({
-             className: "recharts-area-dots"
-           }, me), Le)
-         }
-       }, {
-         key: "renderHorizontalRect",
-         value: function(ee) {
-           var Pe = this.props,
-             Ne = Pe.baseLine,
-             Me = Pe.points,
-             ye = Pe.strokeWidth,
- ... (422 more removed lines; see GitHub link above)
+               var uE = XE(7928);
+               const OE = 2e3,
+                 pE = 2e4;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4249-L4265` → after: `L1116-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1116-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1116-L1118) · [Before (L4249-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4249-L4265)

```diff
-     function We(ee, Pe) {
-       if (null == ee) return {};
-       var Ne, Me, qe = function(ee, Pe) {
-         if (null == ee) return {};
-         var Ne = {};
-         for (var Me in ee)
-           if (Object.prototype.hasOwnProperty.call(ee, Me)) {
-             if (Pe.indexOf(Me) >= 0) continue;
-             Ne[Me] = ee[Me]
-           } return Ne
-       }(ee, Pe);
-       if (Object.getOwnPropertySymbols) {
-         var ye = Object.getOwnPropertySymbols(ee);
-         for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.indexOf(Ne) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
-       }
-       return qe
- ... (1 more removed lines; see GitHub link above)
+               function lE(EE) {
+                 return EE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+               }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4267-L4289` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1120-L1123) · [Before (L4267-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4267-L4289)

```diff
-     function ke(ee, Pe) {
-       var Ne = ee.x,
-         Me = ee.y,
-         qe = We(ee, Fe),
-         ye = "".concat(Ne),
-         Ye = parseInt(ye, 10),
-         te = "".concat(Me),
-         le = parseInt(te, 10),
-         se = "".concat(Pe.height || qe.height),
-         Qe = parseInt(se, 10),
-         xe = "".concat(Pe.width || qe.width),
-         Re = parseInt(xe, 10);
-       return Ke(Ke(Ke(Ke(Ke({}, Pe), qe), Ye ? {
-         x: Ye
-       } : {}), le ? {
-         y: le
- ... (7 more removed lines; see GitHub link above)
+               function UE(EE) {
+                 return EE.replace(/\$/g, "\\$")
+               }
+               const DE = /[.!?](?=\s|\*|_|$)|\n|$/g;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4291-L4298` → after: `L1125-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1125-L1129) · [Before (L4291-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4291-L4298)

```diff
-     function De(ee) {
-       return Me.createElement(Ve.e, Ze({
-         shapeType: "rectangle",
-         propTransformer: ke,
-         activeClassName: "recharts-active-bar"
-       }, ee))
-     }
-     var Je, ve = ["value", "background"];
+               function qE(EE, mE) {
+                 DE.lastIndex = mE;
+                 const XE = DE.exec(EE);
+                 return XE.index + XE[0].length
+               }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4300-L4306` → after: `L1131-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1131-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1131-L1133) · [Before (L4300-L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4300-L4306)

```diff
-     function pe(ee) {
-       return pe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
-         return typeof ee
-       } : function(ee) {
-         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
-       }, pe(ee)
-     }
+               function CE(EE) {
+                 return (0, uE.D)(EE, /\s+/g, (0, uE.w)(".!?")).flatMap((EE => EE.split("\n")))
+               }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4308-L4324` → after: `L1135-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1135-L1141) · [Before (L4308-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4308-L4324)

```diff
-     function Ae(ee, Pe) {
-       if (null == ee) return {};
-       var Ne, Me, qe = function(ee, Pe) {
-         if (null == ee) return {};
-         var Ne = {};
-         for (var Me in ee)
-           if (Object.prototype.hasOwnProperty.call(ee, Me)) {
-             if (Pe.indexOf(Me) >= 0) continue;
-             Ne[Me] = ee[Me]
-           } return Ne
-       }(ee, Pe);
-       if (Object.getOwnPropertySymbols) {
-         var ye = Object.getOwnPropertySymbols(ee);
-         for (Me = 0; Me < ye.length; Me++) Ne = ye[Me], Pe.indexOf(Ne) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, Ne) && (qe[Ne] = ee[Ne])
-       }
-       return qe
- ... (1 more removed lines; see GitHub link above)
+               function IE(EE, mE) {
+                 let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
+                 const uE = [...EE.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((EE => EE.index)),
+                   OE = uE.filter((EE => EE < mE)),
+                   pE = uE.find((EE => EE >= XE));
+                 return [0 === OE.length ? 0 : OE.at(-1) + 1, void 0 === pE ? EE.length : pE + 1]
+               }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4326-L4334` → after: `L1143-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1143-L1146) · [Before (L4326-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4326-L4334)

```diff
-     function ne() {
-       return ne = Object.assign ? Object.assign.bind() : function(ee) {
-         for (var Pe = 1; Pe < arguments.length; Pe++) {
-           var Ne = arguments[Pe];
-           for (var Me in Ne) Object.prototype.hasOwnProperty.call(Ne, Me) && (ee[Me] = Ne[Me])
-         }
-         return ee
-       }, ne.apply(this, arguments)
-     }
+               function cE(EE, mE) {
+                 const XE = EE.charCodeAt(mE - 1);
+                 return EE.slice(0, mE > 0 && mE < EE.length && XE >= 55296 && XE <= 56319 ? mE - 1 : mE)
+               }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4336-L4345` → after: `L1148-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1148-L1150) · [Before (L4336-L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4336-L4345)

```diff
-     function Ue(ee, Pe) {
-       var Ne = Object.keys(ee);
-       if (Object.getOwnPropertySymbols) {
-         var Me = Object.getOwnPropertySymbols(ee);
-         Pe && (Me = Me.filter((function(Pe) {
-           return Object.getOwnPropertyDescriptor(ee, Pe).enumerable
-         }))), Ne.push.apply(Ne, Me)
-       }
-       return Ne
-     }
+               function LE(EE, mE) {
+                 return `${mE}${EE.replace(/\\/g,"\\\\").split(mE).join(`\\${mE}`)}${mE}`
+               }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4347-L4357` → after: `L1152-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1152-L1154) · [Before (L4347-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4347-L4357)

```diff
-     function we(ee) {
-       for (var Pe = 1; Pe < arguments.length; Pe++) {
-         var Ne = null != arguments[Pe] ? arguments[Pe] : {};
-         Pe % 2 ? Ue(Object(Ne), !0).forEach((function(Pe) {
-           re(ee, Pe, Ne[Pe])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Ne)) : Ue(Object(Ne)).forEach((function(Pe) {
-           Object.defineProperty(ee, Pe, Object.getOwnPropertyDescriptor(Ne, Pe))
-         }))
-       }
-       return ee
-     }
+               function ME(EE) {
+                 return EE.charAt(0).toUpperCase() + EE.slice(1)
+               }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4359-L4364` → after: `L1156-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1156-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1156-L1158) · [Before (L4359-L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4359-L4364)

```diff
-     function Ee(ee, Pe) {
-       for (var Ne = 0; Ne < Pe.length; Ne++) {
-         var Me = Pe[Ne];
-         Me.enumerable = Me.enumerable || !1, Me.configurable = !0, "value" in Me && (Me.writable = !0), Object.defineProperty(ee, Be(Me.key), Me)
-       }
-     }
+               function eE(EE) {
+                 return Math.round(EE).toLocaleString("en-US")
+               }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4366-L4376` → after: `L1160-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1160-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1160-L1163) · [Before (L4366-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4366-L4376)

```diff
-     function Te(ee, Pe, Ne) {
-       return Pe = ge(Pe),
-         function(ee, Pe) {
-           if (Pe && ("object" === pe(Pe) || "function" === typeof Pe)) return Pe;
-           if (void 0 !== Pe) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(ee) {
-             if (void 0 === ee) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return ee
-           }(ee)
-         }(ee, oe() ? Reflect.construct(Pe, Ne || [], ge(ee).constructor) : Pe.apply(ee, Ne))
-     }
+               function AE(EE) {
+                 return EE.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((EE => "" !== EE))
+               }
+               const PE = 3;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4378-L4385` → after: `L1165-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1165-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1165-L1167) · [Before (L4378-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4378-L4385)

```diff
-     function oe() {
-       try {
-         var ee = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
-       } catch (ee) {}
-       return (oe = function() {
-         return !!ee
-       })()
-     }
+               function oE(EE, mE) {
+                 return AE(EE).filter((EE => EE.length >= PE && !/\d/.test(EE))).map((EE => `${EE} ${mE}`))
+               }
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4387-L4391` → after: `L1169-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1169-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1169-L1171) · [Before (L4387-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4387-L4391)

```diff
-     function ge(ee) {
-       return ge = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(ee) {
-         return ee.__proto__ || Object.getPrototypeOf(ee)
-       }, ge(ee)
-     }
+               function JE(EE) {
+                 return EE.split(/[\s:_]+/).filter((EE => "" !== EE)).map(lE).join("[`:_\\s]+")
+               }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4393-L4397` → after: `L1173-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1173-L1175) · [Before (L4393-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4393-L4397)

```diff
-     function Ge(ee, Pe) {
-       return Ge = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(ee, Pe) {
-         return ee.__proto__ = Pe, ee
-       }, Ge(ee, Pe)
-     }
+               function TE(EE) {
+                 return AE(EE.split(".").pop())
+               }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4399-L4406` → after: `L1177-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1177-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1177-L1179) · [Before (L4399-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4399-L4406)

```diff
-     function re(ee, Pe, Ne) {
-       return (Pe = Be(Pe)) in ee ? Object.defineProperty(ee, Pe, {
-         value: Ne,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ee[Pe] = Ne, ee
-     }
+               function yE(EE) {
+                 return EE.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+               }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4408-L4529` → after: `L1181-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1181-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1181-L1187) · [Before (L4408-L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L4408-L4529)

```diff
-     function Be(ee) {
-       var Pe = function(ee, Pe) {
-         if ("object" != pe(ee) || !ee) return ee;
-         var Ne = ee[Symbol.toPrimitive];
-         if (void 0 !== Ne) {
-           var Me = Ne.call(ee, Pe || "default");
-           if ("object" != pe(Me)) return Me;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === Pe ? String : Number)(ee)
-       }(ee, "string");
-       return "symbol" == pe(Pe) ? Pe : Pe + ""
-     }
-     var Ce = function(ee) {
-       function Pe() {
-         var ee;
- ... (106 more removed lines; see GitHub link above)
+               function bE(EE) {
+                 let mE = null;
+                 return () => {
+                   const XE = mE ??= EE();
+                   return XE.catch((() => {
+                     mE === XE && (mE = null)
+                   })), XE
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L19071-L20394` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/159.js#L1192-L1193) · [Before (L19071-L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/159.js#L19071-L20394)

```diff
-           return ZY(ZY({}, ee), {}, jY({}, te, le))
-         }), {});
-         return Object.keys(Ye).reduce((function(Pe, ye) {
-           var te = Ye[ye];
-           if (te.hasStack) {
-             te.stackGroups = Object.keys(te.stackGroups).reduce((function(Pe, ye) {
-               var Ye = te.stackGroups[ye];
-               return ZY(ZY({}, Pe), {}, jY({}, ye, {
-                 numericAxisId: Ne,
-                 cateAxisId: Me,
-                 items: Ye.items,
-                 stackedData: IY(ee, Ye.items, qe)
-               }))
-             }), {})
-           }
-           return ZY(ZY({}, Pe), {}, jY({}, ye, te))
- ... (1308 more removed lines; see GitHub link above)
+           Object.freeze(modules);
+           for (const EE in modules) Object.freeze(modules[EE]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 730];
+ export const ids = [160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L14` → after: `L4-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L47) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/160.js#L4-L14)

```diff
-   8075: (ee, Pe, Ne) => {
-     var Me = Ne(8081);
- 
-     function qe() {}
- 
-     function ye() {}
-     ye.resetWarningCache = qe, ee.exports = function() {
-       function ee(ee, Pe, Ne, qe, ye, Ye) {
-         if (Ye !== Me) {
-           var te = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw te.name = "Invariant Violation", te
+   9548: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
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
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L16-L91` → after: `L49-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L49-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/160.js#L49-L180) · [Before (L16-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/160.js#L16-L91)

```diff
-       }
- 
-       function Pe() {
-         return ee
-       }
-       ee.isRequired = ee;
-       var Ne = {
-         array: ee,
-         bigint: ee,
-         bool: ee,
-         func: ee,
-         number: ee,
-         object: ee,
-         string: ee,
-         symbol: ee,
-         any: ee,
- ... (60 more removed lines; see GitHub link above)
+       },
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
+ ... (116 more added lines; see GitHub link above)
```
