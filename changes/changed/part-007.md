# Changed — Bundle Modifications Report (Part 007 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `7 / 77` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L42) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   10301: (ee, Pe, Ne) => {
+   10243: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       g: () => UE
+     });
+     var uE = XE(129);
+     const OE = "AW-16469618203",
+       pE = !(0, uE.isMobileApp)();
+ 
+     function lE() {
+       pE && window.gtag("config", OE)
+     }
+ 
+     function UE() {
+       pE && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
+ ... (23 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L19` → after: `L44-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L44-L62) · [Before (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L19)

```diff
-       return Me = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
-         return typeof ee
-       } : function(ee) {
-         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
-       }, Me(ee)
-     }
-     Object.defineProperty(Pe, "__esModule", {
-       value: !0
-     }), Pe.default = void 0;
-     var qe = xe(Ne(1373)),
-       ye = function(ee, Pe) {
-         if (!Pe && ee && ee.__esModule) return ee;
-         if (null === ee || "object" !== Me(ee) && "function" !== typeof ee) return {
-           default: ee
+       OE.push(EE)
+     }
+   },
+   41705: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
+       d: () => lE,
+       g: () => DE
+     });
+     var uE = XE(41708);
+     let OE = 0;
+     const pE = new Set;
+ 
+     function lE(EE) {
+       OE++;
+       const mE = (0, uE.c)(),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L21-L35` → after: `L64-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L64-L69) · [Before (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L21-L35)

```diff
-         var Ne = Qe(Pe);
-         if (Ne && Ne.has(ee)) return Ne.get(ee);
-         var qe = {},
-           ye = Object.defineProperty && Object.getOwnPropertyDescriptor;
-         for (var Ye in ee)
-           if ("default" !== Ye && Object.prototype.hasOwnProperty.call(ee, Ye)) {
-             var te = ye ? Object.getOwnPropertyDescriptor(ee, Ye) : null;
-             te && (te.get || te.set) ? Object.defineProperty(qe, Ye, te) : qe[Ye] = ee[Ye]
-           } qe.default = ee, Ne && Ne.set(ee, qe);
-         return qe
-       }(Ne(64)),
-       Ye = xe(Ne(8068)),
-       te = xe(Ne(10306)),
-       le = Ne(10313),
-       se = Ne(1411);
+       return EE.then(XE, XE), EE
+     }
+ 
+     function UE() {
+       return OE > 0
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L38-L43` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L72-L79) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var Pe = new WeakMap,
-         Ne = new WeakMap;
-       return (Qe = function(ee) {
-         return ee ? Ne : Pe
-       })(ee)
+       return new Promise((mE => {
+         let XE = !1;
+         const uE = () => {
+             XE || (XE = !0, clearTimeout(lE), pE.delete(uE), setTimeout(mE, 0))
+           },
+           lE = setTimeout(uE, EE);
+         0 !== OE ? pE.add(uE) : uE()
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L49` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L90-L91) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L47-L49)

```diff
-       return ee && ee.__esModule ? ee : {
-         default: ee
-       }
+       var mE;
+       return !0 !== (null === EE || void 0 === EE ? void 0 : EE.saveData) && !/2g$/.test(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.effectiveType) && void 0 !== mE ? mE : "")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L52-L88` → after: `L94-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L94-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L94-L162) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L52-L88)

```diff
-     function Re(ee, Pe) {
-       var Ne = "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
-       if (!Ne) {
-         if (Array.isArray(ee) || (Ne = function(ee, Pe) {
-             if (!ee) return;
-             if ("string" === typeof ee) return Le(ee, Pe);
-             var Ne = Object.prototype.toString.call(ee).slice(8, -1);
-             "Object" === Ne && ee.constructor && (Ne = ee.constructor.name);
-             if ("Map" === Ne || "Set" === Ne) return Array.from(ee);
-             if ("Arguments" === Ne || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ne)) return Le(ee, Pe)
-           }(ee)) || Pe && ee && "number" === typeof ee.length) {
-           Ne && (ee = Ne);
-           var Me = 0,
-             qe = function() {};
-           return {
-             s: qe,
- ... (21 more removed lines; see GitHub link above)
+     function pE() {
+       return OE(navigator.connection)
+     }
+ 
+     function lE(EE) {
+       return function(EE, mE, XE) {
+         return void 0 !== EE && OE(EE) && "cellular" !== EE.type && (XE || void 0 !== mE && mE > 0 && mE <= uE)
+       }(navigator.connection, navigator.hardwareConcurrency, EE)
+     }
+   },
+   41672: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       loadCharacterCustomisationUI: () => gm,
+       loadCharacterPreview: () => Wm,
+       loadGameAheadOfCode: () => Km,
+       matchmakeAndPlay: () => wm,
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L90-L92` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L164-L167) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L90-L92)

```diff
-         n: function() {
-           var ee = Ne.next();
-           return Ye = ee.done, ee
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L94-L95` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L169-L172) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L94-L95)

```diff
-         e: function(ee) {
-           te = !0, ye = ee
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L97-L102` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L174-L177) · [Before (L97-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L97-L102)

```diff
-         f: function() {
-           try {
-             Ye || null == Ne.return || Ne.return()
-           } finally {
-             if (te) throw ye
-           }
+         place_gone: {
+           ok: "retry_ok:place_gone",
+           failed: "retry_failed:place_gone",
+           unreadable: "retry_skipped_flag_unreadable:place_gone"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L104-L105` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L179-L180) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L104-L105)

```diff
-       }
-     }
+       },
+       dE = new Set([...WE.d, "seat_timeout"]);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L108-L110` → after: `L183-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L183-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L183-L237) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L108-L110)

```diff
-       (null == Pe || Pe > ee.length) && (Pe = ee.length);
-       for (var Ne = 0, Me = new Array(Pe); Ne < Pe; Ne++) Me[Ne] = ee[Ne];
-       return Me
+       if (!EE.isError() || mE.direct || mE.review) return null;
+       const {
+         code: XE,
+         debugResult: uE
+       } = EE.asError(), {
+         zu: pE,
+         gameRefused: lE,
+         rematch: UE,
+         gameServerUnreachable: DE,
+         joinFailure: qE,
+         error: CE
+       } = uE;
+       return !0 === pE || !0 === lE || !0 === UE ? null : XE === OE.o.REQUEST_TO_MATCHMAKING ? (0, rE.b)(CE) && !mE.updateRejoin && !0 !== uE.serverWaitEnded ? "matchmake" : null : XE !== OE.o.CONNECT_TO_GAME_SERVER || void 0 === qE ? null : "refused" === qE.at ? qE.code === nE.e … [truncated]
+     }
+     const tE = {
+       readFlag: () => (0, kE.m)(VE.d, {
+ ... (39 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L113-L117` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L240-L241) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L113-L117)

```diff
-     function me(ee, Pe) {
-       for (var Ne = 0; Ne < Pe.length; Ne++) {
-         var Me = Pe[Ne];
-         Me.enumerable = Me.enumerable || !1, Me.configurable = !0, "value" in Me && (Me.writable = !0), Object.defineProperty(ee, Me.key, Me)
-       }
+     function mm(EE) {
+       null !== EE && WE.g.afterAliasJoinLeft(performance.now() - EE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L120-L123` → after: `L244-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L244-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L244-L257) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L120-L123)

```diff
-     function he(ee, Pe) {
-       return he = Object.setPrototypeOf || function(ee, Pe) {
-         return ee.__proto__ = Pe, ee
-       }, he(ee, Pe)
+     function Xm() {
+       return uE.d.errorWithCode("Left the game while it loaded", OE.o.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         zu: !0
+       })
+     }
+ 
+     function um(EE, mE, XE, uE, OE) {
+       const pE = Om(EE);
+       !(0, TE.H)(pE) && (0, FE.e)() && fE.b.getLobbyKnownPlayers(XE, mE, pE).then((EE => {
+         !0 !== (null === uE || void 0 === uE ? void 0 : uE.aborted) && (0, FE.h)(EE.knownPlayers, OE)
+       })).catch((EE => {
+         console.warn("Couldn't read the lobby's friends and network players", EE), !0 !== (null === uE || void 0 === uE ? void 0 : uE.aborted) && (0, FE.h)([], OE)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L127-L148` → after: `L261-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L261-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L261-L312) · [Before (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L127-L148)

```diff
-       var Pe = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (ee) {
-           return !1
-         }
-       }();
-       return function() {
-         var Ne, qe = Xe(ee);
-         if (Pe) {
-           var ye = Xe(this).constructor;
-           Ne = Reflect.construct(qe, arguments, ye)
-         } else Ne = qe.apply(this, arguments);
- ... (6 more removed lines; see GitHub link above)
+       return EE instanceof yE.g ? EE.getLobbyName() : EE
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+     const pm = 1e4;
+ 
+     function lm(EE, mE, XE, pE) {
+       let lE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         UE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : lE,
+         DE = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         qE = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, SE.n)();
+       const CE = performance.now();
+       return (0, GE.d)(async function(EE, mE, XE, pE) {
+         let lE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+ ... (36 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L152-L153` → after: `L316-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L316-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L316-L360) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L152-L153)

```diff
-       if (void 0 === ee) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return ee
+       const mE = KE.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(EE);
+       return mE.isError() ? uE.d.errorWithCode(mE.asError().message, OE.o.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : uE.d.value(mE.getValue())
+     }
+     window.leaveGame = () => {
+       (0, BE.m)("/")
+     };
+     var Dm = XE(2656),
+       qm = XE(452),
+       Cm = XE(41715),
+       Im = XE(2394),
+       cm = XE(2200),
+       Lm = XE(2605);
+ 
+     function Mm() {
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L157-L182` → after: `L364-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L364-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L364-L420) · [Before (L157-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L157-L182)

```diff
-       return Xe = Object.setPrototypeOf ? Object.getPrototypeOf : function(ee) {
-         return ee.__proto__ || Object.getPrototypeOf(ee)
-       }, Xe(ee)
-     }
- 
-     function de(ee, Pe, Ne) {
-       return Pe in ee ? Object.defineProperty(ee, Pe, {
-         value: Ne,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ee[Pe] = Ne, ee
-     }
-     var Ve = {
-         orientation: {
-           horizontal: {
- ... (10 more removed lines; see GitHub link above)
+       (0, ym.b)(), Hm || (0, Jm.d)({
+         step: "skip",
+         reason: EE
+       })
+     }
+ 
+     function Sm() {
+       (0, lE.c)() ? Qm("join_first"): (0, bm.importClientLoad)().then((async EE => {
+         if ((0, lE.c)()) return void Qm("join_first");
+         Hm = !0, (0, Tm.q)("prefetch");
+         const mE = EE.startLoadAheadOfJoin(hm());
+         (0, om.g)((() => {
+           (0, lE.c)() || EE.probeWebgl2AheadOfJoin()
+         })), await mE, (0, ym.b)(), (0, om.g)(zm)
+       }), (EE => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", EE), Qm("chunk_failed")
+ ... (41 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L185-L236` → after: `L424-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L424-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L424-L498) · [Before (L185-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L185-L236)

```diff
-       },
-       Fe = function(ee) {
-         ! function(ee, Pe) {
-           if ("function" !== typeof Pe && null !== Pe) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(ee, "prototype", {
-             value: Object.create(Pe && Pe.prototype, {
-               constructor: {
-                 value: ee,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), Pe && he(ee, Pe)
-         }(Ye, ee);
-         var Pe, Ne, Me, ye = ue(Ye);
- ... (36 more removed lines; see GitHub link above)
+       }(), (0, bm.loadWasmPreviews)()
+     }
+     em || (em = !0, document.addEventListener("keydown", (EE => {
+       ! function(EE, mE) {
+         if (!pE.e.get("isKeydownEnabled") || EE.repeat || (0, Im.d)(EE)) return;
+         if ("Escape" !== EE.key && (0, Im.f)(EE.target)) return;
+         const XE = EE.code;
+         "Escape" === EE.key ? (0, cm.o)(EE) : Lm.v.OpenSettingsPage.includes(XE) ? (0, cm.T)(EE, qm.o.SETTINGS) : Lm.v.OpenSettings.includes(XE) ? (0, cm.Q)(EE) : Lm.v.OpenCharacterCustomization.includes(XE) ? (0, Cm.e)() || (0, cm.T)(EE, qm.o.CUSTOMISATION, mE()) : Lm.v.ShowDebu … [truncated]
+           showDebugOverlay: !pE.e.get("showDebugOverlay")
+         })
+       }(EE, Mm)
+     }))), (0, UE.d)() ? (0, Tm.f)((() => {
+       (0, qE.g)(Sm)
+     })) : Qm("save_data");
+     const Nm = pE.e.get("router");
+     null === Nm ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function EE(mE) {
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L238-L261` → after: `L500-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L500-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L500-L506) · [Before (L238-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L238-L261)

```diff
-           })), de(He(Ne), "handleEnd", (function(ee) {
-             var Pe = Ne.props.onChangeComplete;
-             Ne.setState({
-               active: !1
-             }, (function() {
-               Pe && Pe(ee)
-             })), document.removeEventListener("mousemove", Ne.handleDrag), document.removeEventListener("mouseup", Ne.handleEnd)
-           })), de(He(Ne), "handleKeyDown", (function(ee) {
-             ee.preventDefault();
-             var Pe, Me = ee.keyCode,
-               qe = Ne.props,
-               ye = qe.value,
-               Ye = qe.min,
-               te = qe.max,
-               le = qe.step,
-               se = qe.onChange;
- ... (8 more removed lines; see GitHub link above)
+             const OE = await (0, vE.k)(mE, (EE => AE(!1, !1, !0, EE)), eE);
+             if (null === OE) return Xm();
+             OE !== mE && (uE = OE), null !== uE && (null === cE || void 0 === cE || cE.markAnswer("own", uE)), mE = OE;
+             const lE = mE.result;
+             if (ME = mE.at, DE.aborted || sE.g.matchmakingEnded(lE.isError() ? null : mE.at), lE.isError()) {
+               const EE = lE.asError();
+               return console.log("Join room did not succeed, reason:", EE.message), EE.forward()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L263-L304` → after: `L508-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L508-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L508-L516) · [Before (L263-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L263-L304)

```diff
-           })), de(He(Ne), "getPositionFromValue", (function(ee) {
-             var Pe = Ne.state.limit,
-               Me = Ne.props,
-               qe = Me.min,
-               ye = (ee - qe) / (Me.max - qe);
-             return Math.round(ye * Pe)
-           })), de(He(Ne), "getValueFromPosition", (function(ee) {
-             var Pe = Ne.state.limit,
-               Me = Ne.props,
-               qe = Me.orientation,
-               ye = Me.min,
-               Ye = Me.max,
-               te = Me.step,
-               se = (0, le.clamp)(ee, 0, Pe) / (Pe || 1),
-               Qe = te * Math.round(se * (Ye - ye) / te),
-               xe = "horizontal" === qe ? Qe + ye : Ye - Qe;
- ... (26 more removed lines; see GitHub link above)
+             LE = lE.getValue(), WE.g.afterMatchmade(LE.endpoint)
+           } else {
+             sE.g.skipPlayWait(), um(XE, pE, UE, DE, (0, FE.b)());
+             const EE = Um(lE.replace("https://", "").replace("http://", ""));
+             if (EE.isError()) return EE.asError().forward();
+             LE = {
+               endpoint: EE.getValue(),
+               gameNameWithVariation: pE,
+               lobbyName: XE instanceof yE.g ? XE.getLobbyName() : XE
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L325-L372` → after: `L519-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L519-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L519-L543) · [Before (L325-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L325-L372)

```diff
-         }, {
-           key: "render",
-           value: function() {
-             var ee = this,
-               Pe = this.props,
-               Ne = Pe.value,
-               Me = Pe.orientation,
-               ye = Pe.className,
-               Ye = Pe.tooltip,
-               te = Pe.reverse,
-               le = Pe.labels,
-               Qe = Pe.min,
-               xe = Pe.max,
-               Le = Pe.handleLabel,
-               me = this.state.active,
-               he = Ve.orientation[Me].dimension,
- ... (32 more removed lines; see GitHub link above)
+           if (DE.aborted) return Xm();
+           console.log(`Connecting to ${LE.gameNameWithVariation} in lobby ${LE.lobbyName} on game server ${LE.endpoint}`), jE.n.DI("matchmakeAndPlayStepCompleted", {
+             step: OE.o.REQUEST_TO_MATCHMAKING,
+             totalSubSteps: 1
+           }), (0, QE.l)((0, TE.H)(lE) ? cE : null), IE.loadStartMarked || (iE.c.markGameLoadStart((0, xE.d)()), IE.loadStartMarked = !0), (0, BE.s)({
+             websocketUrl: LE.endpoint,
+             gameNameWithVariation: LE.gameNameWithVariation,
+             lobbyName: LE.lobbyName
+           }), jE.n.DI("loadingScreenState", "loadingPage:loadingGame");
+           const PE = async () => {
+             const EE = await async function(EE, mE, XE) {
+               const uE = await (0, vE.k)(await EE(!1, !1), (mE => EE(!0, mE)), XE);
+               if (null === uE) return Xm();
+               const OE = uE.result;
+               if (!OE.isError() && !mE.aborted) {
+                 const {
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L375-L417` → after: `L577-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L577-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L577-L590) · [Before (L375-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L375-L417)

```diff
-             return (0, se.jsxs)("div", {
-               ref: function(Pe) {
-                 ee.slider = Pe
-               },
-               className: (0, qe.default)("rangeslider", "rangeslider-".concat(Me), {
-                 "rangeslider-reverse": te
-               }, ye),
-               onMouseDown: this.handleDrag,
-               onMouseUp: this.handleEnd,
-               onTouchStart: this.handleStart,
-               onTouchEnd: this.handleEnd,
-               "aria-valuemin": Qe,
-               "aria-valuemax": xe,
-               "aria-valuenow": Ne,
-               "aria-orientation": Me,
-               children: [(0, se.jsx)("div", {
- ... (27 more removed lines; see GitHub link above)
+           }(LE.endpoint, JE, DE);
+           let fE = null !== hE && void 0 !== hE ? hE : SE.blockedAt,
+             KE = SE.result;
+           const gE = () => null === fE ? null : performance.now() - fE,
+             GE = KE.isError() && !0 === KE.asError().debugResult.rematch,
+             nE = GE && !CE;
+           let VE = null;
+           if (!KE.isError() || oE || DE.aborted || GE || null !== SE.blockedAt || SE.failureChecked || (VE = await WE.g.afterJoinFailed(LE.endpoint, KE.asError().debugResult, gE())), KE.isError() && !oE && ("reroute" === VE || !DE.aborted && (nE || null !== SE.blockedAt))) {
+             if (GE || (fE ??= performance.now(), jE.n.DI("gameServerRouteSwitched")), DE.aborted) return mm(fE), Xm();
+             console.log("Matchmaking again"), IE.matchmadeAgain = !0;
+             const EE = await PE();
+             if (EE.isError()) return EE.asError().forward();
+             if (DE.aborted) return mm(fE), Xm();
+             KE = await JE(DE), VE = null, !KE.isError() || DE.aborted || GE && !HE() || (VE = await WE.g.afterJoinFailed(LE.endpoint, KE.asError().debugResult, gE()))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L419-L478` → after: `L592-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L592-L612) · [Before (L419-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L419-L478)

```diff
-         }]) && me(Pe.prototype, Ne), Me && me(Pe, Me), Object.defineProperty(Pe, "prototype", {
-           writable: !1
-         }), Ye
-       }(ye.Component);
-     de(Fe, "propTypes", {
-       min: Ye.default.number,
-       max: Ye.default.number,
-       step: Ye.default.number,
-       value: Ye.default.number,
-       orientation: Ye.default.string,
-       tooltip: Ye.default.bool,
-       reverse: Ye.default.bool,
-       labels: Ye.default.object,
-       handleLabel: Ye.default.string,
-       format: Ye.default.func,
-       onChangeStart: Ye.default.func,
- ... (44 more removed lines; see GitHub link above)
+           if (KE.isError() && "retry" === VE && !DE.aborted && WE.g.takeAutoRetry()) {
+             if (!await WE.g.waitToRetry(DE)) return Xm();
+             console.log("Joining through Cloudflare again"), IE.matchmadeAgain = !0;
+             const EE = await PE();
+             if (DE.aborted) return Xm();
+             if (EE.isError()) return WE.g.afterAutoRetryFailed(null), KE.asError().forward();
+             if (KE = await JE(DE), KE.isError() && !DE.aborted) {
+               const EE = KE.asError().debugResult;
+               await WE.g.afterJoinFailed(LE.endpoint, EE, null), WE.g.afterAutoRetryFailed(EE)
+             } else if (!KE.isError()) {
+               var YE;
+               WE.g.afterAutoRetryJoined(null !== (YE = gE()) && void 0 !== YE ? YE : 0)
+             }
+           }
+           return KE.isError() ? (!0 === KE.asError().debugResult.zu && DE.aborted && mm(fE), KE.asError().forward()) : (WE.g.afterJoined(LE.endpoint), jE.n.DI("joinedGame", {
+             gameNameWithVariation: LE.gameNameWithVariation,
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L481-L483` → after: `L635-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L635-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L635-L654) · [Before (L481-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L481-L483)

```diff
- 
-       function Pe() {
-         return ee
+     }((async function(EE, mE) {
+       let {
+         place: XE,
+         userContext: pE,
+         direct: lE,
+         matchedAt: UE,
+         rematch: DE
+       } = EE;
+       const qE = lE ? 1 / 0 : UE;
+       let CE;
+       try {
+         CE = await (0, bm.loadWasmPlay)()
+       } catch (IE) {
+         return console.error("The wasm client did not load:", IE), (0, BE.s)({
+           websocketUrl: null
+         }), uE.d.errorWithCode(String(IE), OE.o.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L485-L509` → after: `L656-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L656-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L656-L665) · [Before (L485-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L485-L509)

```diff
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
-         elementType: ee,
-         instanceOf: Pe,
-         node: ee,
- ... (9 more removed lines; see GitHub link above)
+       return CE.playWasmGame({
+         userContext: pE,
+         place: XE,
+         matchedAt: qE,
+         rematch: DE
+       }, mE)
+     }));
+ 
+     function wm() {
+       return (0, bm.loadWasmPlay)().catch((() => {})), Fm(...arguments)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L512-L520` → after: `L668-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L668-L671) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L512-L520)

```diff
-   8068: (ee, Pe, Ne) => {
-     ee.exports = Ne(8075)()
-   },
-   8081: ee => {
-     ee.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   10306: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => je
+   9595: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => CE,
+       g: () => LE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L522-L529` → after: `L673-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L673-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L673-L799) · [Before (L522-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L522-L529)

```diff
-     var Me = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function ee(ee, Pe) {
-           var Ne = -1;
-           return ee.some((function(ee, Me) {
-             return ee[0] === Pe && (Ne = Me, !0)
-           })), Ne
+     var uE = XE(9606),
+       OE = XE(51),
+       pE = XE(848),
+       lE = XE(1562),
+       UE = XE(2530),
+       DE = XE(9602),
+       qE = XE(2464);
+     const CE = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       IE = "gameServerRoute";
+     async function cE(EE) {
+       if (!EE.ok) {
+         const mE = await EE.text().catch((() => ""));
+         return 403 === EE.status && mE === uE.e ? "ipv6Refused" : "other"
+       }
+       const mE = await EE.json().catch((() => null));
+       return "object" === typeof mE && null !== mE && Number.isFinite(mE.version) ? "ours" : "other"
+ ... (111 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L531-L533` → after: `L801-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L801-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L801-L818) · [Before (L531-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L531-L533)

```diff
-         return function() {
-           function Pe() {
-             this.__entries__ = []
+       }
+       async reportRtt(EE, mE, XE) {
+         const uE = "ours" === (await this.probeHost(EE)).answer ? await this.probeHost(EE) : null;
+         "ours" === (null === uE || void 0 === uE ? void 0 : uE.answer) ? this.deps.AI("game_server_rtt", mE, uE.ms): this.deps.AI("game_server_rtt", XE, 0)
+       }
+       probeHost(EE) {
+         return this.deps.probe(`https://${EE}/version`, 8e3)
+       }
+       stored() {
+         return function(EE) {
+           if ("object" !== typeof EE || null === EE) return null;
+           const {
+             route: mE,
+             until: XE
+           } = EE;
+           return "cloudflare" !== mE && "direct" !== mE || "number" !== typeof XE ? null : {
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L535-L595` → after: `L820-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L820-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L820-L839) · [Before (L535-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L535-L595)

```diff
-           return Object.defineProperty(Pe.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
-             },
-             enumerable: !0,
-             configurable: !0
-           }), Pe.prototype.get = function(Pe) {
-             var Ne = ee(this.__entries__, Pe),
-               Me = this.__entries__[Ne];
-             return Me && Me[1]
-           }, Pe.prototype.set = function(Pe, Ne) {
-             var Me = ee(this.__entries__, Pe);
-             ~Me ? this.__entries__[Me][1] = Ne : this.__entries__.push([Pe, Ne])
-           }, Pe.prototype.delete = function(Pe) {
-             var Ne = this.__entries__,
-               Me = ee(Ne, Pe);
- ... (45 more removed lines; see GitHub link above)
+         }(this.deps.storage.getItem(IE))
+       }
+       heldRoute() {
+         const EE = this.stored();
+         return null !== EE && EE.until > this.deps.now() ? EE.route : null
+       }
+       store(EE) {
+         this.deps.storage.setItem(IE, EE)
+       }
+     }({
+       storage: OE.f,
+       probe: async function(EE, mE) {
+         const XE = performance.now(),
+           uE = await (0, lE.t)(EE, {
+             cache: "no-store"
+           }, mE, (async EE => {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L612-L642` → after: `L842-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L842-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L842-L844) · [Before (L612-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L612-L642)

```diff
-           return ee.forEach((function(ee) {
-             return ee.broadcastActive()
-           })), ee.length > 0
-         }, ee.prototype.connect_ = function() {
-           qe && !this.connected_ && (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), le ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
-             attributes: !0,
-             childList: !0,
-             characterData: !0,
-             subtree: !0
-           })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0)
-         }, ee.prototype.disconnect_ = function() {
-           qe && this.connected_ && (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener … [truncated]
-         }, ee.prototype.onTransitionEnd_ = function(ee) {
-           var Pe = ee.propertyName,
-             Ne = void 0 === Pe ? "" : Pe;
-           te.some((function(ee) {
- ... (15 more removed lines; see GitHub link above)
+         return null !== uE && void 0 !== uE ? uE : {
+           answer: "none",
+           ms: 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L646-L647` → after: `L847-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L847-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L847-L872) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L646-L647)

```diff
-       xe = function(ee) {
-         return ee && ee.ownerDocument && ee.ownerDocument.defaultView || ye
+       AI: qE.J,
+       enabled: !(0, pE.isDiscordClient)(),
+       now: Date.now,
+       random: Math.random,
+       delay: EE => new Promise((mE => {
+         setTimeout(mE, EE)
+       })),
+       sleep: UE.b,
+       seatLegs: DE.f
+     })
+   },
+   41697: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE,
+       g: () => CE,
+       j: () => LE,
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L649` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L874-L875) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L649)

```diff
-       Re = Xe(0, 0, 0, 0);
+       DE = "playSessionGameNameWithVariation",
+       qE = "wasMatchmakePlayer";
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L651-L652` → after: `L877-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L877-L879) · [Before (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L651-L652)

```diff
-     function Le(ee) {
-       return parseFloat(ee) || 0
+     function CE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
+       (0, pE.f)(EE, UE)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L655-L659` → after: `L882-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L882-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L882-L888) · [Before (L655-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L655-L659)

```diff
-     function me(ee) {
-       for (var Pe = [], Ne = 1; Ne < arguments.length; Ne++) Pe[Ne - 1] = arguments[Ne];
-       return Pe.reduce((function(Pe, Ne) {
-         return Pe + Le(ee["border-" + Ne + "-width"])
-       }), 0)
+     function IE() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).setItem(qE, !0)
+     }
+ 
+     function cE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
+       return (0, pE.c)(EE, UE)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L663-L666` → after: `L892-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L892-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L892-L893) · [Before (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L663-L666)

```diff
-       var Pe = ee.clientWidth,
-         Ne = ee.clientHeight;
-       if (!Pe && !Ne) return Re;
-       var Me = xe(ee).getComputedStyle(ee),
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE.j;
+       const XE = (0, pE.c)(mE, UE),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L668-L673` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L895-L896) · [Before (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L668-L673)

```diff
-           for (var Pe = {}, Ne = 0, Me = ["top", "right", "bottom", "left"]; Ne < Me.length; Ne++) {
-             var qe = Me[Ne],
-               ye = ee["padding-" + qe];
-             Pe[qe] = Le(ye)
-           }
-           return Pe
+           const mE = EE.getItem(DE);
+           return "string" !== typeof mE ? null : mE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L675-L684` → after: `L898-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L898-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L898-L1000) · [Before (L675-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L675-L684)

```diff
-         ye = qe.left + qe.right,
-         Ye = qe.top + qe.bottom,
-         te = Le(Me.width),
-         le = Le(Me.height);
-       if ("border-box" === Me.boxSizing && (Math.round(te + ye) !== Pe && (te -= me(Me, "left", "right") + ye), Math.round(le + Ye) !== Ne && (le -= me(Me, "top", "bottom") + Ye)), ! function(ee) {
-           return ee === xe(ee).document.documentElement
-         }(ee)) {
-         var se = Math.round(te + ye) - Pe,
-           Qe = Math.round(le + Ye) - Ne;
-         1 !== Math.abs(se) && (te -= se), 1 !== Math.abs(Qe) && (le -= Qe)
+         IE = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).getItem(qE)
+         }(mE);
+       let cE;
+       return cE = null !== XE && null !== CE && (0, pE.d)(mE, UE) && function(EE, mE, XE) {
+           const OE = (0, uE.Ab)(EE),
+             pE = (0, uE.Ab)(mE),
+             lE = (0, uE.ub)(EE),
+             UE = (0, uE.ub)(mE);
+           return !(OE !== pE || !XE) || OE === pE && lE === UE
+         }(CE, EE, IE) ? XE : (0, OE.f)(), (0, pE.g)(mE, UE, cE), mE.setItem(DE, EE),
+         function() {
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).removeItem(qE)
+         }(mE), cE
+     }
+   },
+ ... (87 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L688-L692` → after: `L1003-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1003-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L1003-L1008) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L688-L692)

```diff
-     var ue = "undefined" !== typeof SVGGraphicsElement ? function(ee) {
-       return ee instanceof xe(ee).SVGGraphicsElement
-     } : function(ee) {
-       return ee instanceof xe(ee).SVGElement && "function" === typeof ee.getBBox
-     };
+   },
+   41720: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => OE
+     });
+     var uE = XE(1663);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L695-L698` → after: `L1011-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1011-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L1011-L1023) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L695-L698)

```diff
-       return qe ? ue(ee) ? function(ee) {
-         var Pe = ee.getBBox();
-         return Xe(0, 0, Pe.width, Pe.height)
-       }(ee) : he(ee) : Re
+       const mE = Math.round(performance.now());
+       if ("finish" === EE.step) {
+         const {
+           tookMs: XE,
+           ...OE
+         } = EE;
+         (0, uE.logClientMeasurement)("wasm_load_ahead", {
+           ms: mE,
+           took: Math.round(XE)
+         }, OE)
+       } else(0, uE.logClientMeasurement)("wasm_load_ahead", {
+         ms: mE
+       }, EE)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L701-L707` → after: `L1036-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1036-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/161.js#L1036-L1061) · [Before (L701-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/161.js#L701-L707)

```diff
-     function Xe(ee, Pe, Ne, Me) {
-       return {
-         x: ee,
-         y: Pe,
-         width: Ne,
-         height: Me
-       }
+     function OE(EE) {
+       return `${uE}${EE}`
+     }
+ 
+     function pE(EE) {
+       return EE.slice(uE.length)
+     }
+ 
+     function lE(EE) {
+       return EE.startsWith(OE("game-server-"))
+     }
+ 
+     function UE(EE) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(EE)
+     }
+     const DE = "ipv6_unsupported"
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L5-L14` → after: `L4-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L65) · [Before (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L5-L14)

```diff
-   41225: (ee, Pe) => {
-     var Ne = "anchor",
-       Me = [9875],
-       qe = "f13d",
-       ye = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Pe.d = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [576, 512, Me, qe, ye]
-     }, Pe.g = Pe.d
+   9602: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE,
+       d: () => OE,
+       f: () => pE
+     });
+     var uE = XE(1168);
+     class OE extends Error {
+       constructor(EE) {
+         super("The game server didn't answer in time"), this.leg = EE, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const pE = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16-L18` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L67-L71) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L16-L18)

```diff
-   10578: (ee, Pe) => {
-     Object.defineProperty(Pe, "__esModule", {
-       value: !0
+   41090: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => uE,
+       f: () => OE,
+       h: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L20-L28` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L73-L78) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L20-L28)

```diff
-     var Ne = "bolt",
-       Me = [9889, "zap"],
-       qe = "f0e7",
-       ye = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Pe.definition = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [448, 512, Me, qe, ye]
-     }, Pe.faBolt = Pe.definition, Pe.prefix = "fas", Pe.iconName = Ne, Pe.width = 448, Pe.height = 512, Pe.ligatures = Me, Pe.unicode = qe, Pe.svgPathData = ye, Pe.aliases = Me
+     const uE = 1024,
+       OE = 1024 * uE;
+ 
+     function pE(EE) {
+       return (EE / OE).toFixed(1)
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L30-L39` → after: `L80-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L80-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L80-L134) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L30-L39)

```diff
-   10673: (ee, Pe) => {
-     var Ne = "circle",
-       Me = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       qe = "f111",
-       ye = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Pe.d = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [512, 512, Me, qe, ye]
-     }, Pe.h = Pe.d
+   41332: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => pE,
+       g: () => DE,
+       i: () => UE,
+       l: () => lE,
+       p: () => qE,
+       r: () => CE
+     });
+     var uE = XE(939);
+     const OE = 32 * XE(41090).f,
+       pE = 6144,
+       lE = 4608,
+       UE = 512,
+       DE = function() {
+         const EE = cE(uE.f.maxChunkHorizAddDistance + 1, uE.f.maxChunkVertAddDistance + 1);
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L41-L120` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L136-L142) · [Before (L41-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L41-L120)

```diff
-   41232: (ee, Pe) => {
-     var Ne = "cloud",
-       Me = [9729],
-       qe = "f0c2",
-       ye = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     Pe.d = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [576, 512, Me, qe, ye]
-     }, Pe.e = Pe.d
-   },
-   41238: (ee, Pe) => {
-     var Ne = "club",
-       Me = [9827],
-       qe = "f327",
-       ye = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (64 more removed lines; see GitHub link above)
+   41340: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => zE,
+       h: () => bE,
+       j: () => JE,
+       k: () => hE,
+       r: () => LE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L122-L216` → after: `L144-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L144-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L144-L193) · [Before (L122-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L122-L216)

```diff
-     var Ne = "plus",
-       Me = [10133, 61543, "add"],
-       qe = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     Pe.definition = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [448, 512, Me, "2b", qe]
-     }, Pe.faPlus = Pe.definition, Pe.prefix = "fas", Pe.iconName = Ne, Pe.width = 448, Pe.height = 512, Pe.ligatures = Me, Pe.unicode = "2b", Pe.svgPathData = qe, Pe.aliases = Me
-   },
-   11607: (ee, Pe) => {
-     var Ne = "snowflake",
-       Me = [10052, 10054],
-       qe = "f2dc",
-       ye = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     Pe.c = {
-       prefix: "fas",
- ... (79 more removed lines; see GitHub link above)
+     var uE = XE(41090),
+       OE = XE(41332);
+     const pE = 64 * uE.e,
+       lE = 40 * uE.f,
+       UE = 36 * uE.f,
+       DE = 20 * uE.f,
+       qE = 2 * uE.f,
+       CE = 5 * uE.f,
+       IE = 3 * uE.f;
+ 
+     function cE(EE) {
+       return "footprint" !== EE && "gcPressure" !== EE
+     }
+ 
+     function LE(EE) {
+       return cE(EE) ? "wasm memory was refused" : "gcPressure" === EE ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+ ... (34 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L218-L307` → after: `L195-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L195-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L195-L352) · [Before (L218-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L218-L307)

```diff
-     var Me = (Pe = ee.exports = Ne).code = Pe.codes = {
-         backspace: 8,
-         tab: 9,
-         enter: 13,
-         shift: 16,
-         ctrl: 17,
-         alt: 18,
-         "pause/break": 19,
-         "caps lock": 20,
-         esc: 27,
-         space: 32,
-         "page up": 33,
-         "page down": 34,
-         end: 35,
-         home: 36,
-         left: 37,
- ... (74 more removed lines; see GitHub link above)
+     class zE {
+       constructor(EE, mE, XE) {
+         let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jE;
+         this.memory = EE, this.readPeakStoredChunks = mE, this.onError = XE, this.clock = uE, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(EE, mE, XE) {
+         this.shedding = {
+           shed: EE,
+           AI: mE,
+           readDistanceInUse: XE
+         }
+       }
+       setShedUntilBallast() {
+ ... (142 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L310-L482` → after: `L355-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L355-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/162.js#L355-L417) · [Before (L310-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/162.js#L310-L482)

```diff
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
-         elementType: ee,
-         instanceOf: Pe,
-         node: ee,
- ... (157 more removed lines; see GitHub link above)
+       checkFootprint() {
+         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       }
+       checkGcPressure(EE) {
+         const mE = this.gcPressure;
+         if (null === mE) return;
+         if (null !== mE.nextAt || "undefined" !== typeof document && document.hidden || (mE.nextAt = EE + 6e4), null === mE.nextAt || EE < mE.nextAt) return;
+         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
+         const XE = mE.highEpisode();
+         null !== XE && XE !== mE.shedEpisode && (mE.shedEpisode = XE, mE.nextAt = EE + 3e4, this.shedFor("gcPressure"))
+       }
+       step() {
+         this.reserveStep(qE, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       }
+       reserveStep(EE, mE) {
+         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(EE)), mE)
+ ... (47 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 164];
+ export const ids = [163];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L7)

```diff
-   8096: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Ye,
-       g: () => ye
+   42596: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       getShaderKitDownloads: () => CE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L9-L16` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L20) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L9-L16)

```diff
-     var Me = Ne(1541),
-       qe = Ne(2006);
-     async function ye(ee, Pe) {
-       try {
-         return await qe.c.getGame(ee, Pe, !0)
-       } catch (Ne) {
-         if ((0, qe.e)(Ne)) throw Ne;
-         return console.error("Failed to get game, asking again", Ne), await qe.c.getGame(ee, Pe, !0)
+     var uE = XE(9608);
+     const OE = "low high ultra".split(" ");
+ 
+     function pE(EE, mE) {
+       var XE, uE;
+       const OE = null !== (XE = null === (uE = /^\/\/ ?(.*)$/m.exec(mE)) || void 0 === uE ? void 0 : uE[1]) && void 0 !== XE ? XE : "";
+       return {
+         name: EE,
+         fileName: EE,
+         detail: /^[^.]*\.?/.exec(OE)[0],
+         blob: () => new Blob([mE], {
+           type: "text/plain"
+         })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L44` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L25-L26) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L44)

```diff
-       return ee.code !== Me.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.fN ? null : void 0 !== ee.debugResult.error ? (0, ye.h)(ee.debugResult.error) ? "unreachable" : null : ee.message === Me.o || ee.message === Me.k ? "noServer" : null
+       const mE = OE.indexOf(EE.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === mE ? OE.length : mE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L48-L60` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L30) · [Before (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L48-L60)

```diff
-       return qe.e.errorWithCode(ee, Me.m.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Pe && Number.isFinite(Pe) ? {
-           retryAfterMs: Pe
-         } : {}
-       })
-     }
- 
-     function se(ee) {
-       return qe.e.errorWithCode(String(ee), Me.m.REQUEST_TO_MATCHMAKING, {
-         error: ee,
-         severity: "medium"
-       })
+       return EE.name.localeCompare(mE.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L65-L104` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L34-L36) · [Before (L65-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L65-L104)

```diff
-       Qe.add(ee)
-     }
-     class Re {
-       constructor(ee, Pe) {
-         this.joinSignal = ee, this.onWaiting = Pe, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Qe.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const Ne = function(ee, Pe) {
-             let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const Me = Math.min(Math.max(ee * 2 ** Pe, 2e3), 15e3);
-             return Math.round(Me * (.75 + .5 * Ne()))
-           }(ee, null === Pe ? this.restartWaits : this.transientWaits),
-           Me = performance.now();
-         let qe;
- ... (24 more removed lines; see GitHub link above)
+       const mE = new Map,
+         XE = [];
+       for (const [uE, lE] of EE) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L106-L125` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L38-L41) · [Before (L106-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L106-L125)

```diff
-         if (!Me.result.isError()) return Ne.placed(), Me;
-         const ee = Me.result.asError(),
-           {
-             retryAfterMs: se,
-             ...Qe
-           } = ee.debugResult,
-           xe = void 0 === se ? te(ee) : null;
-         if (void 0 === se && null === xe) return Me;
-         const Re = await Ne.waitToAskAgain(null !== se && void 0 !== se ? se : Ye, null === xe ? null : null !== (le = Me.askedAt) && void 0 !== le ? le : Me.at);
-         if ("left" === Re) return null;
-         if ("over" === Re) {
-           if (null !== xe && !ye) return Me;
-           return {
-             result: qe.e.errorWithCode(ee.message, ee.code, {
-               ...Qe,
-               serverWaitEnded: !0
- ... (4 more removed lines; see GitHub link above)
+         const EE = uE.indexOf("/");
+         if (-1 === EE) {
+           uE.endsWith(".wgsl") && XE.push(pE(uE, lE));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L127` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L43-L45) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L127)

```diff
-         ye ||= null !== xe, Me = await Pe("unreachable" === xe)
+         const UE = uE.slice(0, EE),
+           DE = null !== (OE = mE.get(UE)) && void 0 !== OE ? OE : new Map;
+         DE.set(uE.slice(EE + 1), lE), mE.set(UE, DE)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L129-L137` → after: `L47-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L47-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L47-L72) · [Before (L129-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L129-L137)

```diff
-     }
-   },
-   44108: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       gamePackSource: () => qe
-     });
-     var Me = Ne(8096);
- 
-     function qe(ee) {
+       const DE = [...mE].map((EE => {
+           let [mE, XE] = EE;
+           return function(EE, mE) {
+             var XE;
+             const OE = mE.get("pack.json");
+             return {
+               name: OE && null !== (XE = JSON.parse(OE).name) && void 0 !== XE ? XE : EE,
+               fileName: `${EE}.zip`,
+               detail: [...mE.keys()].join(", "),
+               blob: () => {
+                 const XE = (0, uE.e)([...mE].map((mE => {
+                   let [XE, uE] = mE;
+                   return {
+                     name: `${EE}/${XE}`,
+                     text: uE
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L139-L140` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L74-L76) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L139-L140)

```diff
-         packKey: async Pe => (await (0, Me.g)(ee, Pe)).customTexturePackKey,
-         fetchPack: Me.c
+         packs: DE.filter((EE => !qE(EE))).sort(((EE, mE) => CE(mE) - CE(EE) || UE(EE, mE))),
+         presets: DE.filter(qE).sort(((EE, mE) => lE(EE) - lE(mE) || UE(EE, mE))),
+         apiFiles: XE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L143-L161` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L79) · [Before (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L143-L161)

```diff
-   },
-   56013: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       fetchGuestContext: () => me,
-       guestJoinTarget: () => Fe,
-       guestJoinWithPack: () => ue,
-       guestPackForGame: () => he,
-       invalidateGuestTrafficCode: () => Ve
-     });
-     var Me = Ne(1583),
-       qe = Ne(1541),
-       ye = Ne(2006),
-       Ye = Ne(99),
-       te = Ne(41756),
-       le = Ne(13025),
-       se = Ne(1464),
- ... (3 more removed lines; see GitHub link above)
+     const qE = XE(42601);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L164` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L82) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L164)

```diff
-       if (Ye.featureFlags.useTurnstile) throw new Qe.TurnstilePageError
+       return DE(new Map(qE.keys().filter((EE => EE.startsWith("./"))).sort().map((EE => [EE.slice(2), qE(EE)]))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L167-L170` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L97-L100) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L167-L170)

```diff
-     function me() {
-       return (0, se.fetchAnonymousUserContext)(!0, {
-         canPrompt: !1
-       }).catch((ee => (console.warn("the guest context didn't load", ee), null)))
+     function OE(EE) {
+       let mE = 4294967295;
+       for (const XE of EE) mE = uE[255 & (mE ^ XE)] ^ mE >>> 8;
+       return (4294967295 ^ mE) >>> 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L172-L178` → after: `L102-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L102-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L102-L121) · [Before (L172-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L172-L178)

```diff
-     async function he(ee, Pe, Ne, Me) {
-       try {
-         const qe = await Ne;
-         if (null === qe) return void console.warn(`the texture pack step for ${ee} has no guest context: the pack in play stays`);
-         await Pe.packForGame(ee, (0, xe.gamePackSource)(qe), Me)
-       } catch (qe) {
-         console.warn(`the texture pack step for ${ee} failed: the pack in play stays`, qe)
+ 
+     function pE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const XE = new TextEncoder,
+         uE = {
+           time: (pE = mE).getHours() << 11 | pE.getMinutes() << 5 | Math.floor(pE.getSeconds() / 2),
+           date: Math.max(1980, pE.getFullYear()) - 1980 << 9 | pE.getMonth() + 1 << 5 | pE.getDate()
+         };
+       var pE;
+       const lE = [],
+         UE = [];
+       let DE = 0;
+       for (const LE of EE) {
+         const EE = XE.encode(LE.name),
+           mE = XE.encode(LE.text),
+           pE = OE(mE),
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L181-L200` → after: `L131-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L131-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L131-L185) · [Before (L181-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L181-L200)

```diff
-     async function ue(ee, Pe, Ne, Me) {
-       Le();
-       const qe = me();
-       return await Ne(((Pe, Ne) => he(ee, Pe, qe, Ne))), Fe(ee, Pe, Me(), await qe)
-     }
-     let He = null,
-       Xe = null;
-     async function de() {
-       if ((null === He || He.hasExpired()) && (Xe ??= (0, se.fetchAnonymousUserContext)(!0, {
-           canPrompt: !1
-         }).then((ee => {
-           He = ee
-         })).finally((() => {
-           Xe = null
-         })), await Xe), null === He) throw new Error("no guest context to post as");
-       return He.getMetricsCookies()
- ... (4 more removed lines; see GitHub link above)
+   },
+   42601: (EE, mE, XE) => {
+     var uE = {
+       "./bloxd-api.wgsl": 7789,
+       "./clouds/clouds.wgsl": 42607,
+       "./clouds/pack.json": 42612,
+       "./clouds/pack.wgsl": 42616,
+       "./crack/pack.json": 42621,
+       "./crack/pack.wgsl": 42624,
+       "./default/pack.json": 42627,
+       "./default/pack.wgsl": 7799,
+       "./dissolve/pack.json": 42631,
+       "./dissolve/pack.wgsl": 42639,
+       "./invert/pack.json": 42642,
+       "./invert/pack.wgsl": 42651,
+       "./preset_high/clouds.wgsl": 42654,
+ ... (39 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L202-L246` → after: `L187-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/163.js#L187-L191) · [Before (L202-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/163.js#L202-L246)

```diff
-     async function Fe(ee, Pe, Ne) {
-       let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       Le();
-       const Qe = null !== Ye && void 0 !== Ye ? Ye : await (0, se.fetchAnonymousUserContext)(!0, {
-         canPrompt: !1
-       });
-       if (He = Qe, Qe.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
-       const xe = await async function(ee, Pe, Ne) {
-         const qe = async qe => {
-           const Ye = performance.now();
-           let se;
-           try {
-             const Ye = await ye.c.matchmakePlayer(ee, Pe, Ne, (0, te.c)(), qe);
-             se = "gameServerHost" in Ye ? Me.e.value(Ye) : (0, le.i)(Ye.failReason)
-           } catch (xe) {
-             se = (0, le.m)(xe)
- ... (29 more removed lines; see GitHub link above)
+ 
+     function pE(EE) {
+       if (!XE.o(uE, EE)) {
+         var mE = new Error("Cannot find module '" + EE + "'");
+         throw mE.code = "MODULE_NOT_FOUND", mE
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8096: (ee, Pe, Ne) => {
+   13094: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L7)

```diff
-       c: () => Ye,
-       g: () => ye
+       c: () => TE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L9-L16` → after: `L8-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L8-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L8-L672) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L9-L16)

```diff
-     var Me = Ne(1541),
-       qe = Ne(2006);
-     async function ye(ee, Pe) {
-       try {
-         return await qe.c.getGame(ee, Pe, !0)
-       } catch (Ne) {
-         if ((0, qe.e)(Ne)) throw Ne;
-         return console.error("Failed to get game, asking again", Ne), await qe.c.getGame(ee, Pe, !0)
+     var uE = XE(1607),
+       OE = XE(1383),
+       pE = XE(1392),
+       lE = XE.n(pE),
+       UE = XE(86),
+       DE = XE(2032),
+       qE = XE(4976),
+       CE = XE(1530),
+       IE = XE(4019),
+       cE = XE(2001),
+       LE = XE(4915),
+       ME = XE(4623),
+       eE = XE(5044),
+       AE = XE(1441),
+       PE = XE(1412);
+     const oE = 15e3,
+ ... (649 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L19-L22` → after: `L675-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L675-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L675-L681) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L19-L22)

```diff
-     async function Ye(ee) {
-       const Pe = await fetch(`${Me.clientSideServerUrls.s3Url}/${ee}`, {
-         headers: {
-           Accept: "application/json"
+ 
+     function Wm(EE) {
+       var mE, XE, uE;
+       return null !== (mE = null !== (XE = (0, Rm.l)() ? function(EE) {
+         for (const [mE, XE] of Object.entries(Bm)) {
+           const uE = [mE, ...XE.map((EE => (0, mm.xb)(mE, EE)))];
+           if (uE.includes(EE)) return uE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L25-L27` → after: `L789-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L789-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L789-L1430) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L25-L27)

```diff
-       if (404 === Pe.status || 403 === Pe.status) return null;
-       if (!Pe.ok) throw new Error(`Failed to download the texture pack (${Pe.status})`);
-       return await Pe.json()
+       var jm;
+       jm = em.gameNameWithVariation, (0, PE.useEffect)((() => {
+         if (!Sm.d.has(jm)) return im.e.setViewingGame(jm), () => {
+           im.e.setViewingGame(null)
+         }
+       }), [jm]);
+       const [sm, Rm] = (0, PE.useState)(""), Bm = PE.useRef(null), [Nm, Fm] = (0, PE.useState)(), Gm = (0, Em.k)(Jm.gameNameWithVariation), Vm = (0, PE.useMemo)((() => Gm ? null : function(EE, mE, XE) {
+         var uE, OE;
+         const pE = qm.c[EE];
+         return (0, fm.H)(pE) ? null : {
+           listedVariations: Wm(EE),
+           backgroundImage: (0, lE.h)(EE, (0, lE.c)(pE)),
+           badges: (0, IE.filterBadges)(pE.badges),
+           category: pE.type,
+           title: XE(pE.title),
+           variationTitle: pE.variationTitle ? XE(pE.variationTitle) : null,
+ ... (626 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L30-L32` → after: `L1433-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L1433-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L1433-L1435) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L30-L32)

```diff
-   44108: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       gamePackSource: () => qe
+   9618: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => JE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L34` → after: `L1437-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L1437-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L1437-L1448) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L34)

```diff
-     var Me = Ne(8096);
+     var uE = XE(86),
+       OE = XE(1991),
+       pE = XE(2032),
+       lE = XE(2978),
+       UE = XE(1441),
+       DE = XE(2001),
+       qE = XE(1865),
+       CE = XE(1897),
+       IE = XE(1392),
+       cE = XE.n(IE),
+       LE = XE(9613),
+       ME = XE(1412);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L38-L39` → after: `L1625-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L1625-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/164.js#L1625-L1677) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/164.js#L38-L39)

```diff
-         packKey: async Pe => (await (0, Me.g)(ee, Pe)).customTexturePackKey,
-         fetchPack: Me.c
+         statusText: mE => EE(pE[mE]),
+         rowText: XE => {
+           const pE = (EE, XE) => (0, uE.O)((0, OE.q)(mE.code, EE), 0, XE),
+             lE = (mE, XE) => null === XE ? mE : EE("studio:approvalWithMinDays", {
+               value: mE,
+               days: XE
+             });
+           switch (XE.kind) {
+             case "ownerAccountAge": {
+               const mE = XE.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: EE("studio:approvalAccountAgeLabel"),
+                 value: lE(EE(mE, {
+                   age: pE(mE, XE.accountAgeMs)
+                 }), XE.minAccountAgeDays)
+               }
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8117: (ee, Pe, Ne) => {
+   38548: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L7` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L13) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L7)

```diff
-       c: () => Qe,
-       e: () => se
+       e: () => DE,
+       h: () => eE,
+       i: () => CE,
+       m: () => UE,
+       p: () => IE,
+       q: () => ME,
+       t: () => lE,
+       x: () => LE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L9-L14` → after: `L15-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L15-L33) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L9-L14)

```diff
-     var Me = Ne(64),
-       qe = Ne(1974),
-       ye = Ne(1535),
-       Ye = Ne(99),
-       te = Ne(6143),
-       le = Ne(1411);
+     var uE = XE(2391);
+     let OE = !1;
+     const pE = [];
+ 
+     function lE(EE) {
+       if (EE !== OE) {
+         OE = EE;
+         for (const EE of pE) EE()
+       }
+     }
+ 
+     function UE(EE) {
+       pE.push(EE)
+     }
+ 
+     function DE() {
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L17` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L36) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L17)

```diff
-       return !(0, Ye.isMobile)()
+       for (const EE of qE) EE()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L21-L52` → after: `L40-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L40-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L40-L56) · [Before (L21-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L21-L52)

```diff
-       let {
-         disabled: Pe,
-         openFolderPicker: Ne,
-         onFiles: Ye
-       } = ee;
-       const {
-         t: Qe
-       } = (0, ye.D)(), xe = (0, Me.useRef)(null);
-       return (0, le.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, le.jsx)("input", {
-           ref: xe,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (16 more removed lines; see GitHub link above)
+       return qE.add(EE), () => {
+         qE.delete(EE)
+       }
+     }
+     let cE = null;
+ 
+     function LE(EE) {
+       cE = EE
+     }
+ 
+     function ME() {
+       null !== cE ? cE() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function eE() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L55` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L59) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L55)

```diff
-   10203: (ee, Pe, Ne) => {
+   12572: (EE, mE, XE) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L57` → after: `L61-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L61-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L61-L72) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L57)

```diff
-       d: () => te,
+       c: () => lE,
+       g: () => pE
+     });
+     var uE = XE(2614);
+     const OE = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       pE = EE => "string" === typeof EE.icon && "" !== EE.icon && "string" === typeof EE.keycode && OE.test(EE.keycode),
+       lE = EE => "Space" === EE ? "_" : uE.h[EE]
+   },
+   41715: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => pE,
+       f: () => lE,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L60-L70` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L75-L80) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L60-L70)

```diff
-     var Me = Ne(1874),
-       qe = Ne(8114),
-       ye = Ne(1411);
-     const Ye = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
+     let uE = !1;
+     const OE = [];
+ 
+     function pE() {
+       return uE
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L73-L103` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L83-L86) · [Before (L73-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L73-L103)

```diff
-       let {
-         diagnostics: Pe,
-         more: Ne = 0,
-         t: Me
-       } = ee;
-       return (0, ye.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [Pe.map(((ee, Pe) => {
-           const Ne = (0, qe.f)(ee),
-             te = function(ee, Pe) {
-               const Ne = (0, qe.b)(null !== ee && void 0 !== ee ? ee : []);
-               if (0 === Ne.length) return null;
-               return Ne.map((ee => ee.map((ee => Pe(Ye[ee]))).join(", "))).join("; ")
-             }(ee.variants, Me);
-           return (0, ye.jsxs)("li", {
-             children: [Ne && (0, ye.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       if (uE === EE) return !1;
+       uE = EE;
+       for (const mE of OE) mE();
+       return !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L107-L123` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L90) · [Before (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L107-L123)

```diff
-       let {
-         className: Pe,
-         label: Ne,
-         diagnostics: qe,
-         t: Ye
-       } = ee;
-       return 0 === qe.length ? null : (0, ye.jsxs)(ye.Fragment, {
-         children: [(0, ye.jsxs)("div", {
-           className: Pe,
-           children: [(0, ye.jsx)(Me.b, {
-             name: "triangle-exclamation"
-           }), " ", Ye(Ne)]
-         }), (0, ye.jsx)(te, {
-           diagnostics: qe,
-           t: Ye
-         })]
- ... (1 more removed lines; see GitHub link above)
+       OE.push(EE)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L126` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L93) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L126)

```diff
-   10210: (ee, Pe, Ne) => {
+   42438: (EE, mE, XE) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L128-L129` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L95) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L128-L129)

```diff
-       c: () => he,
-       g: () => ue
+       e: () => uE
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L131-L142` → after: `L97-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L97-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L97-L137) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L131-L142)

```diff
-     var Me = Ne(64),
-       qe = Ne(1373),
-       ye = Ne.n(qe),
-       Ye = Ne(8062),
-       te = Ne(1982),
-       le = Ne(1874),
-       se = Ne(1535),
-       Qe = Ne(10212),
-       xe = Ne(6202),
-       Re = Ne(8114),
-       Le = Ne(8117),
-       me = Ne(1411);
+     class uE {
+       constructor(EE) {
+         this.events = EE, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(EE, mE) {
+         if (null === EE) return this.recent.length = 0, void this.endEpisode(mE);
+         if (this.sampleSum += EE, this.sampleCount++, this.recent.push(EE), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, EE), this.episode.sum += EE, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const XE = function(EE) {
+           let mE = 0;
+           for (const XE of EE) mE += XE;
+           return mE / EE.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? XE : Math.min(this.minWindowAvg, XE), null === this.episode && XE < 20 ? (this.episode = {
+           startedAtMs: mE - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * XE,
+ ... (25 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L145-L200` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L140) · [Before (L145-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L145-L200)

```diff
-       let {
-         busy: Pe,
-         disabled: Ne,
-         onFiles: Me,
-         footer: qe
-       } = ee;
-       const {
-         t: Qe
-       } = (0, se.D)(), {
-         getRootProps: xe,
-         getInputProps: Re,
-         isDragActive: he,
-         open: ue
-       } = (0, Ye.e)({
-         onDrop: Me,
-         noClick: !0,
- ... (40 more removed lines; see GitHub link above)
+       return EE < 15 ? "<15" : EE < 30 ? "15-30" : EE < 50 ? "30-50" : "50+"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L204-L222` → after: `L144-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L144-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L144-L165) · [Before (L204-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L204-L222)

```diff
-       const {
-         t: Pe
-       } = (0, se.D)(), [Ne, qe] = (0, Me.useState)(!1), [ye, Ye] = (0, Me.useState)(null), te = (0, Me.useRef)(!1);
-       return {
-         loading: Ne,
-         error: ye,
-         setError: Ye,
-         onFiles: async function(Ne) {
-           if (!te.current) {
-             te.current = !0, qe(!0), Ye(null);
-             try {
-               await ee(await (0, Qe.e)(Ne))
-             } catch (Me) {
-               Me instanceof xe.d ? Ye((0, Re.i)(Pe, Me.translationKey, Me.params)) : (console.error("Failed to load the shader pack", Me), Ye(Pe("shaderPack:unexpectedError")))
-             } finally {
-               te.current = !1, qe(!1)
- ... (3 more removed lines; see GitHub link above)
+       return Math.round(10 * EE) / 10
+     }
+   },
+   42403: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE
+     });
+     var uE = XE(1700);
+ 
+     function OE(EE) {
+       if ("error" === EE.type) {
+         const {
+           error: mE,
+           filename: XE
+         } = EE;
+         return mE instanceof Error && (XE.startsWith(window.location.origin) || XE.startsWith("wasm://"))
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L226` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L170) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L226)

```diff
-   8114: (ee, Pe, Ne) => {
+   42411: (EE, mE, XE) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L228-L230` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L172) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L228-L230)

```diff
-       b: () => te,
-       f: () => Ye,
-       i: () => ye
+       c: () => RE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L232-L233` → after: `L174-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L174-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L174-L394) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L232-L233)

```diff
-     var Me = Ne(5808);
-     const qe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];
+     var uE = XE(25),
+       OE = XE(2656),
+       pE = XE(41715),
+       lE = XE(33),
+       UE = XE(2200),
+       DE = XE(42420),
+       qE = XE(38548),
+       CE = XE(12572),
+       IE = XE(2288),
+       cE = XE(41791),
+       LE = XE(3359),
+       ME = XE(42423),
+       eE = XE(2605),
+       AE = XE(51),
+       PE = XE(42353),
+       oE = XE(9635),
+ ... (205 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L236-L239` → after: `L397-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L397-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L397-L431) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L236-L239)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Me = {};
-       for (const qe in Ne) Me[qe] = `\0${qe}\0`;
-       return ee(Pe, Me).replace(/\0(\w+)\0/g, ((ee, Pe) => Ne[Pe]))
+       return EE.push(mE), () => {
+         const XE = EE.indexOf(mE); - 1 !== XE && EE.splice(XE, 1)
+       }
+     }
+     const QE = "replayInput",
+       SE = new Set([...eE.C, ...eE.k].filter((EE => "replayViewerOpen" !== EE && "toggleFreeCam" !== EE)));
+     let iE = null;
+ 
+     function sE() {
+       var EE;
+       return (null !== (EE = OE.d.get("customButtons")) && void 0 !== EE ? EE : []).filter(CE.g).map((EE => EE.keycode))
+     }
+ 
+     function RE() {
+       return null === iE && "0" !== String(AE.f.getItem(QE)) && (iE = new hE({
+         isInPlay: () => "inGame" === uE.e.get("gameState") && !(0, UE.v)() && !(0, pE.e)() && ! function() {
+ ... (19 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L243` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L449) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L243)

```diff
-       return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
+       return EE instanceof Element && EE.hasAttribute(pE)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L247-L250` → after: `L454-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L454-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L454-L462) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L247-L250)

```diff
-       const Pe = new Map(ee.map((ee => [le(ee).join("."), ee])));
-       if (0 === Pe.size) return [];
-       const Ne = Qe([...Pe.values()]);
-       return 0 === Ne[0].length ? [] : Ne
+       DE = EE
+     }
+ 
+     function CE() {
+       const EE = document.createElement("div"),
+         {
+           style: mE
+         } = EE;
+       return mE.position = "absolute", mE.left = "0", mE.right = "0", mE.pointerEvents = "none", EE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L254` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L466-L467) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L254)

```diff
-       return qe.map((Pe => Pe(ee)))
+       const mE = CE();
+       return mE.style[EE] = "0", mE.style.height = 100 * uE.b + "%", mE.style.background = "#000000", mE.style.pointerEvents = "auto", cE(mE), mE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L259-L267` → after: `L471-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L471-L477) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L259-L267)

```diff
-       const Pe = qe.map((Pe => new Set(ee.map(Pe)))),
-         Ne = Pe.reduce(((ee, Pe) => ee * Pe.size), 1),
-         Me = Pe.every(((ee, Pe) => 1 === ee.size || ee.size === se[Pe]));
-       if (Ne === ee.length && Me) return [qe.filter(((ee, Ne) => 1 === Pe[Ne].size)).map((Pe => Pe(ee[0])))];
-       let ye = null;
-       for (let Ye = 0; Ye < qe.length; Ye++) {
-         if (1 === Pe[Ye].size) continue;
-         const Ne = xe(ee, qe[Ye]).flatMap(Qe);
-         (null === ye || Ne.length < ye.length) && (ye = Ne)
+       EE.setAttribute(pE, "");
+       const mE = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       EE.addEventListener("mousedown", ME), EE.addEventListener("contextmenu", LE);
+       for (const XE of mE) EE.addEventListener(XE, LE);
+       return () => {
+         EE.removeAttribute(pE), EE.removeEventListener("mousedown", ME), EE.removeEventListener("contextmenu", LE);
+         for (const XE of mE) EE.removeEventListener(XE, LE)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L272-L274` → after: `L481-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L481-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L481-L504) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L272-L274)

```diff
-     function xe(ee, Pe) {
-       const Ne = new Map;
-       for (const qe of ee) {
+     function LE(EE) {
+       EE.preventDefault(), EE.stopPropagation()
+     }
+ 
+     function ME(EE) {
+       LE(EE);
+       const mE = document.activeElement;
+       mE instanceof HTMLElement && mE !== document.body && mE.blur()
+     }
+     class eE {
+       constructor(EE) {
+         this.getContainer = EE, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(EE, mE) {
+         var XE;
+         if (!this.elements && mE <= 0) return;
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L276-L277` → after: `L506-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L506-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L506-L547) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L276-L277)

```diff
-         const ee = Pe(qe);
-         Ne.set(ee, [...null !== (Me = Ne.get(ee)) && void 0 !== Me ? Me : [], qe])
+         const XE = null === (mE = this.markedHost) || void 0 === mE ? void 0 : mE.parentElement;
+         if (XE)
+           for (const uE of XE.querySelectorAll("[data-camera-keeper-host]")) uE.style.setProperty("--camera-fade-alpha", String(EE))
+       }
+       setLetterbox(EE, mE) {
+         if (EE === this.letterbox) return;
+         if (!this.elements && !EE) return;
+         const {
+           top: XE,
+           bottom: uE
+         } = this.getElements();
+         this.letterbox = EE;
+         const OE = !mE || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         XE.style.transition = OE, uE.style.transition = OE, XE.style.transform = EE ? "translateY(0)" : "translateY(-100%)", uE.style.transform = EE ? "translateY(0)" : "translateY(100%)"
+       }
+       clear() {
+ ... (26 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L282` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L551) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L282)

```diff
-   10263: (ee, Pe, Ne) => {
+   41793: (EE, mE, XE) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L286-L293` → after: `L556-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L556-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L556-L570) · [Before (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L286-L293)

```diff
-     var Me = Ne(64),
-       qe = Ne(7942),
-       ye = Ne(1535),
-       Ye = Ne(7938),
-       te = Ne(1411);
-     const le = "\ue000",
-       se = "\ue001",
-       Qe = new RegExp(`([${le}${se}])`);
+     const uE = .12,
+       OE = 1 - 2 * uE
+   },
+   42420: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE,
+       e: () => UE,
+       h: () => DE
+     });
+     const uE = new Map,
+       OE = [];
+ 
+     function pE() {
+       for (const EE of OE) EE()
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L296-L306` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L573-L581) · [Before (L296-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L296-L306)

```diff
-       let {
-         href: Pe,
-         text: Ne
-       } = ee;
-       return (0, te.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: Pe,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: Ne
-       })
+       var mE;
+       return uE.set(EE, (null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : 0) + 1), pE(), () => {
+         const mE = uE.get(EE) - 1;
+         0 === mE ? uE.delete(EE) : uE.set(EE, mE), pE()
+       }
+     }
+ 
+     function UE() {
+       return [...uE.keys()]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L310-L330` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L585) · [Before (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L310-L330)

```diff
-       let {
-         className: Pe
-       } = ee;
-       const {
-         t: Ne
-       } = (0, ye.D)(), Re = Ne("shaderPackListing:bloxdhubHelp", {
-         site: le,
-         docs: se
-       }).split(Qe);
-       return (0, te.jsx)("p", {
-         className: Pe,
-         children: Re.map(((ee, Pe) => ee === le ? (0, te.jsx)(xe, {
-           href: qe.j,
-           text: qe.e
-         }, Pe) : ee === se ? (0, te.jsx)(xe, {
-           href: Ye.b,
- ... (5 more removed lines; see GitHub link above)
+       OE.push(EE)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L333-L335` → after: `L588-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L588-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L588-L598) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L333-L335)

```diff
-   10195: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       ShaderPackPublishForm: () => Ve
+   42423: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => eE,
+       c: () => AE,
+       e: () => PE,
+       f: () => CE,
+       i: () => ME,
+       m: () => cE,
+       n: () => qE,
+       p: () => LE,
+       r: () => IE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L337-L353` → after: `L600-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L600-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L600-L608) · [Before (L337-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L337-L353)

```diff
-     var Me = Ne(64),
-       qe = Ne(7942),
-       ye = Ne(420),
-       Ye = Ne(5816),
-       te = Ne(1874),
-       le = Ne(1974),
-       se = Ne(2327),
-       Qe = Ne(1458),
-       xe = Ne(10203),
-       Re = Ne(10210),
-       Le = Ne(2006),
-       me = Ne(1535),
-       he = Ne(10217),
-       ue = Ne(10244),
-       He = Ne(7938),
-       Xe = Ne(10263),
- ... (1 more removed lines; see GitHub link above)
+     var uE = XE(41090);
+     const OE = {
+       memoryBytes: () => 0,
+       busy: () => !1
+     };
+     let pE = null,
+       lE = null,
+       UE = null,
+       DE = OE;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L356-L494` → after: `L611-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L611-L615) · [Before (L356-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L356-L494)

```diff
-       var Pe, Ne, xe;
-       let {
-         existing: Ve,
-         onPublished: Se
-       } = ee;
-       const {
-         t: Ze
-       } = (0, me.D)(), {
-         userContext: je,
-         isUserContextUpdating: Ke
-       } = (0, Qe.d)(), [ze, We] = (0, Me.useState)(null), [ke, De] = (0, Me.useState)(0), [Je, ve] = (0, Me.useState)(null !== (Pe = null === Ve || void 0 === Ve ? void 0 : Ve.name) && void 0 !== Pe ? Pe : ""), pe = (0, Me.useRef)(Je), Ae = (0, Me.useRef)(""), ne = ee => {
-         pe.current = ee, ve(ee)
-       }, [Ue, we] = (0, Me.useState)(null !== (Ne = null === Ve || void 0 === Ve ? void 0 : Ve.description) && void 0 !== Ne ? Ne : ""), Ee = (0, Me.useRef)(Ue), Te = (0, Me.useRef)(""), oe = ee => {
-         Ee.current = ee, we(ee)
-       }, [ge, Ge] = (0, Me.useState)(!1), {
-         loading: re,
- ... (123 more removed lines; see GitHub link above)
+       pE = EE
+     }
+ 
+     function CE() {
+       return pE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L498-L533` → after: `L619-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L619-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L619-L643) · [Before (L498-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L498-L533)

```diff
-       var Pe;
-       let {
-         picked: Ne
-       } = ee;
-       const {
-         t: Me
-       } = (0, me.D)(), {
-         validation: qe
-       } = Ne;
-       if (null === qe) return (0, de.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: Me("shaderPackListing:publishUnchecked")
-       });
-       if (!qe.ok) {
-         const {
-           forWarnings: ee,
- ... (20 more removed lines; see GitHub link above)
+       lE = EE, DE = null === EE ? OE : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE
+     }
+ 
+     function cE() {
+       return lE
+     }
+ 
+     function LE(EE) {
+       UE = EE
+     }
+ 
+     function ME() {
+       return UE
+     }
+ 
+     function eE() {
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L535-L552` → after: `L645-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L645-L649) · [Before (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L535-L552)

```diff
-       return (0, de.jsxs)(de.Fragment, {
-         children: [(0, de.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, de.jsx)(te.b, {
-             name: "circle-check"
-           }), " ", Me("shaderPackListing:publishReady")]
-         }), (0, de.jsx)(xe.h, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:offInStrict",
-           diagnostics: qe.offInStrict,
-           t: Me
-         }), (0, de.jsx)(xe.h, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:notEveryBrowser",
-           diagnostics: null !== (Pe = qe.warnings) && void 0 !== Pe ? Pe : [],
-           t: Me
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function PE() {
+       var EE, mE;
+       return AE(null !== (EE = null === (mE = lE) || void 0 === mE ? void 0 : mE.recorder.current) && void 0 !== EE ? EE : null, DE.busy(), DE.memoryBytes())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L555` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L652) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L555)

```diff
-   10244: (ee, Pe, Ne) => {
+   41090: (EE, mE, XE) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L558-L559` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L655-L656) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L558-L559)

```diff
-       h: () => Le,
-       l: () => xe
+       f: () => OE,
+       h: () => pE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L561-L567` → after: `L658-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L658-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L658-L701) · [Before (L561-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L561-L567)

```diff
-     var Me = Ne(5773),
-       qe = Ne(10251),
-       ye = Ne(10258),
-       Ye = Ne(5842),
-       te = Ne(806);
-     const le = 100,
-       se = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const uE = 1024,
+       OE = 1024 * uE;
+ 
+     function pE(EE) {
+       return (EE / OE).toFixed(1)
+     }
+   },
+   9625: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => uE,
+       g: () => pE,
+       j: () => OE,
+       n: () => lE,
+       q: () => DE,
+       r: () => UE
+     });
+ ... (28 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L571-L581` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L705) · [Before (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L571-L581)

```diff
-       const Ne = null !== (Pe = ee.warnings) && void 0 !== Pe ? Pe : [],
-         Me = ee.errors.length > 0 && 0 === ee.moreErrors && ee.errors.every((ee => null !== ee.file && se.some((Pe => ee.message.includes(Pe))) && Ne.some((Pe => Pe.file === ee.file && Pe.line === ee.line))));
-       return Me ? {
-         forWarnings: Me,
-         errors: Ne,
-         warnings: []
-       } : {
-         forWarnings: Me,
-         errors: ee.errors,
-         warnings: Ne
-       }
+       return null !== (mE = OE.get(EE)) && void 0 !== mE ? mE : 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L584-L649` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L709-L710) · [Before (L584-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L584-L649)

```diff
-     function xe(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
-       return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
-     }
-     async function Re(ee, Pe, Ne, qe) {
-       if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
-       const ye = await
-       function(ee) {
-         return (0, te.c)(ee, "validate the shader pack")
-       }(qe);
-       if (!ye) return null;
-       if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
-       const Ye = await async function(ee) {
-         try {
-           return await ee.requestDevice()
-         } catch (Pe) {
- ... (50 more removed lines; see GitHub link above)
+     function UE(EE) {
+       return /^Key[A-Z]$/.test(EE) ? "letter" : /^(Digit|Numpad)\d$/.test(EE) ? "digit" : lE.has(EE) ? "symbol" : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L652-L660` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/165.js#L714-L715) · [Before (L652-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/165.js#L652-L660)

```diff
-     function me(ee, Pe, Ne) {
-       return {
-         headerVersion: (0, ye.pageShaderPackValidationVersion)(ee),
-         ok: 0 === Pe.length,
-         errors: Pe.slice(0, le),
-         moreErrors: Math.max(0, Pe.length - le),
-         offInStrict: Ne.offInStrict,
-         warnings: Ne.warnings
-       }
+     function qE(EE) {
+       return 1 << DE.indexOf(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (145 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L3)

```diff
- export const ids = [166];
+ export const ids = [166, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L5)

```diff
-   9528: (ee, Pe, Ne) => {
+   38571: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L7-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L6) · [Before (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L7-L13)

```diff
-       Graph: () => oe,
-       debug: () => DN,
-       default: () => vN,
-       graphlib: () => ye,
-       layout: () => LN,
-       util: () => JN,
-       version: () => yP
+       EverythingMenu: () => ge
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L15-L246` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L34) · [Before (L15-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L15-L246)

```diff
-     var Me = Object.defineProperty,
-       qe = (ee, Pe, Ne) => ((ee, Pe, Ne) => Pe in ee ? Me(ee, Pe, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Ne
-       }) : ee[Pe] = Ne)(ee, "symbol" != typeof Pe ? Pe + "" : Pe, Ne),
-       ye = {};
-     ((ee, Pe) => {
-       for (var Ne in Pe) Me(ee, Ne, {
-         get: Pe[Ne],
-         enumerable: !0
-       })
-     })(ye, {
-       Graph: () => oe,
-       alg: () => He
- ... (216 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(1441),
+       lE = XE(1222),
+       UE = XE(4247),
+       DE = XE(129),
+       qE = XE(1530),
+       CE = XE(2630),
+       IE = XE(6951),
+       cE = XE(1922),
+       LE = XE(25),
+       ME = XE(1394),
+       eE = XE(1401),
+       AE = XE(1979),
+       PE = XE(452),
+       oE = XE(756),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L248-L249` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L36-L37) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L248-L249)

```diff
-     function Qe(ee, Pe) {
-       void 0 !== ee[Pe] && !--ee[Pe] && delete ee[Pe]
+     function QE(EE) {
+       return zE.has(EE) ? CE.gameBridge.lookup("DH", null) : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L252-L259` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L40-L43) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L252-L259)

```diff
-     function xe(ee, Pe, Ne, Me) {
-       let qe = "" + Pe,
-         ye = "" + Ne;
-       if (!ee && qe > ye) {
-         let ee = qe;
-         qe = ye, ye = ee
-       }
-       return qe + "\x01" + ye + "\x01" + (void 0 === Me ? "\0" : Me)
+     function SE(EE) {
+       if (!(0, oE.H)(LE.e.get("clientEscMenuOptions")[EE])) return LE.e.get("clientEscMenuOptions")[EE];
+       const mE = QE(EE);
+       return null !== mE ? mE[zE.get(EE)] : hE.f.getItem(EE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L262-L263` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L46-L47) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L262-L263)

```diff
-     function Re(ee, Pe) {
-       return xe(ee, Pe.v, Pe.w, Pe.name)
+     function iE(EE, mE, XE) {
+       return null !== XE && EE >= mE && XE > EE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L267-L274` → after: `L51-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L51-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L51-L59) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L267-L274)

```diff
-       let Pe = {
-           options: {
-             directed: ee.isDirected(),
-             multigraph: ee.isMultigraph(),
-             compound: ee.isCompound()
-           },
-           nodes: me(ee),
-           edges: he(ee)
+       let mE, XE = null;
+       const uE = {
+         own(uE) {
+           const OE = function(EE, mE) {
+             if ((0, oE.H)(hE.f.getItem(EE))) return null;
+             const XE = "vertical" === zE.get(EE) ? 1 : 0;
+             return (0, yE.e)((0, IE.g)()[XE], mE[XE], (0, TE.d)(mE)[XE])
+           }(EE, uE);
+           return void 0 !== mE && OE === mE || (XE = OE), XE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L276-L277` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L61-L66) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L276-L277)

```diff
-         Ne = ee.graph();
-       return void 0 !== Ne && (Pe.value = structuredClone(Ne)), Pe
+         toSave(EE, XE, OE) {
+           const pE = uE.own(OE);
+           return mE = iE(EE, XE, pE) ? pE : EE, mE
+         }
+       };
+       return uE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L280-L288` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L69-L73) · [Before (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L280-L288)

```diff
-     function me(ee) {
-       return ee.nodes().map((Pe => {
-         let Ne = ee.node(Pe),
-           Me = ee.parent(Pe),
-           qe = {
-             v: Pe
-           };
-         return void 0 !== Ne && (qe.value = Ne), void 0 !== Me && (qe.parent = Me), qe
-       }))
+     function RE(EE, mE, XE) {
+       return uE => {
+         const OE = mE.own(XE);
+         return iE(uE, EE, OE) ? `\u2066${`${OE}\xa0\u2192\xa0${uE}`}\u2069` : String(uE)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L291-L299` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L76-L86) · [Before (L291-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L291-L299)

```diff
-     function he(ee) {
-       return ee.edges().map((Pe => {
-         let Ne = ee.edge(Pe),
-           Me = {
-             v: Pe.v,
-             w: Pe.w
-           };
-         return void 0 !== Pe.name && (Me.name = Pe.name), void 0 !== Ne && (Me.value = Ne), Me
-       }))
+     function BE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
+       if ("useTouchControls" === EE) return void(0, jE.c)(mE);
+       EE in LE.e.get("clientEscMenuOptions") && LE.e.setClientEscMenuOptions({
+         [EE]: mE
+       });
+       const uE = QE(EE);
+       null !== uE && CE.gameBridge.send("setChunkAddDistance", {
+         ...uE,
+         [zE.get(EE)]: mE
+       }), hE.f.setItem(EE, XE)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L303-L378` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L94) · [Before (L303-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L303-L378)

```diff
-       let Pe = new le(ee.options);
-       return void 0 !== ee.value && Pe.setGraph(ee.value), ee.nodes.forEach((ee => {
-         Pe.setNode(ee.v, ee.value), ee.parent && Pe.setParent(ee.v, ee.parent)
-       })), ee.edges.forEach((ee => {
-         Pe.setEdge({
-           v: ee.v,
-           w: ee.w,
-           name: ee.name
-         }, ee.value)
-       })), Pe
-     }
-     te({}, {
-       read: () => ue,
-       write: () => Le
-     });
-     var He = {};
- ... (60 more removed lines; see GitHub link above)
+       return Object.keys(EE).some((EE => EE.startsWith("__reactFiber$")))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L382-L491` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L99-L100) · [Before (L382-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L382-L491)

```diff
-       let Pe, Ne = {},
-         Me = [];
- 
-       function qe(Me) {
-         var ye, Ye;
-         Me in Ne || (Ne[Me] = !0, Pe.push(Me), null == (ye = ee.successors(Me)) || ye.forEach(qe), null == (Ye = ee.predecessors(Me)) || Ye.forEach(qe))
-       }
-       return ee.nodes().forEach((function(ee) {
-         Pe = [], qe(ee), Pe.length && Me.push(Pe)
-       })), Me
-     }
-     var Fe = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (94 more removed lines; see GitHub link above)
+       var mE;
+       return (null !== (mE = EE.textContent) && void 0 !== mE ? mE : "").replace(/\s+/g, " ").trim()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L494-L497` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L103-L112) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L494-L497)

```diff
-     function je(ee, Pe, Ne) {
-       return ee.nodes().reduce((function(Me, qe) {
-         return Me[qe] = Ze(ee, qe, Pe, Ne), Me
-       }), {})
+     function wE(EE) {
+       for (const mE of function(EE) {
+           const mE = new Set;
+           for (const XE of EE.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) mE.add(XE);
+           for (const XE of [EE, ...EE.querySelectorAll(NE)])
+             for (const EE of XE.children) mE.add(EE);
+           return [...mE]
+         }(EE))
+         if (!xE(mE) || !mE.matches(NE) && gE.test(FE(mE))) return mE;
+       return null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L501-L534` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L116) · [Before (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L501-L534)

```diff
-       let Pe = 0,
-         Ne = [],
-         Me = {},
-         qe = [];
- 
-       function ye(Ye) {
-         var te;
-         let le = Me[Ye] = {
-           onStack: !0,
-           lowlink: Pe,
-           index: Pe++
-         };
-         if (Ne.push(Ye), null == (te = ee.successors(Ye)) || te.forEach((function(ee) {
-             if (ee in Me) {
-               let Pe = Me[ee];
-               null != Pe && Pe.onStack && (le.lowlink = Math.min(le.lowlink, Pe.index))
- ... (18 more removed lines; see GitHub link above)
+       return EE.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L538` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L121-L127) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L538)

```diff
-       return Ke(ee).filter((function(Pe) {
+       const mE = document.createTreeWalker(EE, NodeFilter.SHOW_TEXT, {
+         acceptNode: EE => {
+           var mE, XE;
+           return vE.has(null !== (mE = null === (XE = EE.parentElement) || void 0 === XE ? void 0 : XE.tagName.toUpperCase()) && void 0 !== mE ? mE : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
+         }
+       });
+       for (let pE = mE.nextNode(); null !== pE; pE = mE.nextNode()) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L540-L542` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L129-L135) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L540-L542)

```diff
-         let Me = Pe[0];
-         return !!Me && (Pe.length > 1 || 1 === Pe.length && (null != (Ne = ee.outEdges(Me, Me)) ? Ne : []).length > 0)
-       }))
+         const EE = (null !== (XE = pE.textContent) && void 0 !== XE ? XE : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         if ("" !== EE) {
+           var uE, OE;
+           return (null !== (uE = null === (OE = EE.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === OE ? void 0 : OE[0]) && void 0 !== uE ? uE : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         }
+       }
+       return ""
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L546-L586` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L138-L140) · [Before (L546-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L546-L586)

```diff
-     function ke(ee, Pe, Ne) {
-       return function(ee, Pe, Ne) {
-         let Me = {},
-           qe = ee.nodes();
-         return qe.forEach((function(ee) {
-           let ye = {};
-           Me[ee] = ye, ye[ee] = {
-             distance: 0,
-             predecessor: ""
-           }, qe.forEach((function(Pe) {
-             ee !== Pe && (ye[Pe] = {
-               distance: Number.POSITIVE_INFINITY,
-               predecessor: ""
-             })
-           })), Ne(ee).forEach((function(Ne) {
-             let Me = Ne.v === ee ? Ne.w : Ne.v,
- ... (25 more removed lines; see GitHub link above)
+     function VE(EE, mE) {
+       const XE = GE(mE).slice(0, 40) || "blank";
+       return `${(GE(EE.toLowerCase())||"none").slice(0,Math.max(23,fE.lb-1-XE.length))}:${XE}`.slice(0, fE.lb)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L588-L592` → after: `L142-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L142-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L142-L169) · [Before (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L588-L592)

```diff
-     var De = class extends Error {
-       constructor(ee) {
-         super(ee), this.name = "CycleException"
-       }
-     };
+     const YE = ["bug", "feedback"],
+       kE = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
+       rE = ["idea", "balance", "like", "dislike", "other"],
+       ZE = {
+         bug: kE,
+         feedback: rE
+       },
+       dE = ["minor", "moderate", "urgent"];
+     const aE = ["image/png", "image/jpeg", "image/webp"],
+       tE = [...aE, "video/mp4", "video/webm"];
+     const Em = {
+         stringLength: 200,
+         userAgentLength: 500,
+         routeLength: 300,
+         deviceLines: 12,
+         deviceLineLength: 200,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L595-L603` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L172-L173) · [Before (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L595-L603)

```diff
-       let Pe = {},
-         Ne = {},
-         Me = [];
-       if (ee.sinks().forEach((function qe(ye) {
-           var Ye;
-           if (ye in Ne) throw new De;
-           ye in Pe || (Ne[ye] = !0, Pe[ye] = !0, null == (Ye = ee.predecessors(ye)) || Ye.forEach(qe), delete Ne[ye], Me.push(ye))
-         })), Object.keys(Pe).length !== ee.nodeCount()) throw new De;
-       return Me
+       var mE;
+       return (new TextEncoder).encode(null !== (mE = JSON.stringify(EE)) && void 0 !== mE ? mE : "").length
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L607-L611` → after: `L177-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L177-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L177-L191) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L607-L611)

```diff
-       try {
-         Je(ee)
-       } catch (Pe) {
-         if (Pe instanceof De) return !1;
-         throw Pe
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           var EE, mE;
+           const XE = null !== (EE = null === (mE = lm.userContextManager.peekCurrentUserContext()) || void 0 === mE ? void 0 : mE.getMetricsCookies()) && void 0 !== EE ? EE : null;
+           return Um - (null === XE ? 4096 : qm(XE) + 512)
+         }(),
+         XE = EE;
+       for (const uE of Dm) {
+         if (qm(XE) <= mE) break;
+         const EE = {
+           ...XE.context
+         };
+         delete EE[uE], XE = {
+           ...XE,
+           context: EE
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L613` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L193) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L613)

```diff
-       return !0
+       return XE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L616-L626` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L209-L211) · [Before (L616-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L616-L626)

```diff
-     function pe(ee, Pe, Ne, Me, qe) {
-       Array.isArray(Pe) || (Pe = [Pe]);
-       let ye = Pe => {
-           var Ne;
-           return null != (Ne = ee.isDirected() ? ee.successors(Pe) : ee.neighbors(Pe)) ? Ne : []
-         },
-         Ye = {};
-       return Pe.forEach((function(Pe) {
-         if (!ee.hasNode(Pe)) throw new Error("Graph does not have node: " + Pe);
-         qe = Ae(ee, Pe, "post" === Ne, Ye, ye, Me, qe)
-       })), qe
+     function hm(EE, mE) {
+       const XE = 10 ** mE;
+       return Math.round(EE * XE) / XE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L629-L632` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L214-L215) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L629-L632)

```diff
-     function Ae(ee, Pe, Ne, Me, qe, ye, Ye) {
-       return Pe in Me || (Me[Pe] = !0, Ne || (Ye = ye(Ye, Pe)), qe(Pe).forEach((function(Pe) {
-         Ye = Ae(ee, Pe, Ne, Me, qe, ye, Ye)
-       })), Ne && (Ye = ye(Ye, Pe))), Ye
+     function jm(EE, mE) {
+       return `${hm(EE,1)}x${hm(mE,1)}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L635-L638` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L218-L219) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L635-L638)

```diff
-     function ne(ee, Pe, Ne) {
-       return pe(ee, Pe, Ne, (function(ee, Pe) {
-         return ee.push(Pe), ee
-       }), [])
+     function zm(EE, mE, XE, uE) {
+       return `${jm(EE,mE)}+${hm(XE,1)}+${hm(uE,1)}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L641-L642` → after: `L222-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L222-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L222-L235) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L641-L642)

```diff
-     function Ue(ee, Pe) {
-       return ne(ee, Pe, "post")
+     function Qm() {
+       var EE, mE;
+       const XE = [`inner ${jm(window.innerWidth,window.innerHeight)}`, `screen ${jm(window.screen.width,window.screen.height)}`],
+         uE = window.visualViewport;
+       uE && XE.push(`visual ${zm(uE.width,uE.height,uE.offsetLeft,uE.offsetTop)}@${hm(uE.scale,2)}`), XE.push(`dpr ${hm(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Hm.s)() ? "yes" : "no"));
+       const OE = null === (EE = window.screen.orientation) || void 0 === EE ? void 0 : EE.type;
+       OE && XE.push(`orientation ${OE}`);
+       const pE = null !== (mE = document.getElementById("wasm-game-canvas")) && void 0 !== mE ? mE : document.getElementById("noa-canvas");
+       if (pE) {
+         const EE = pE.getBoundingClientRect(),
+           mE = "hidden" === getComputedStyle(pE).visibility ? " hidden" : "";
+         XE.push(`canvas ${zm(EE.width,EE.height,EE.left,EE.top)}${mE}`)
+       } else XE.push("canvas none");
+       return XE.join(" ")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L644-L646` → after: `L237-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L237-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L237-L309) · [Before (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L644-L646)

```diff
- 
-     function we(ee, Pe) {
-       return ne(ee, Pe, "pre")
+     let Sm = null;
+     var im = XE(2458);
+     async function sm(EE) {
+       const mE = Em,
+         uE = (0, om.d)(),
+         OE = {
+           build: "" === uE ? String(Im.d) : `${Im.d}+${uE}`,
+           client: Am.m.client,
+           site: JE.siteUsed,
+           userAgent: navigator.userAgent.slice(0, mE.userAgentLength),
+           language: Jm.c.get().getCurrentLanguageCode()
+         },
+         pE = (0, ym.peekVisitSessionId)();
+       null !== pE && (OE.visitSessionId = pE);
+       const lE = (0, Lm.b)().route.slice(0, mE.routeLength);
+       "" !== lE && (OE.route = lE), OE.viewport = function() {
+ ... (57 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L649` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L320) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L649)

```diff
-     function Ee(ee, Pe) {
+     function Fm() {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L651-L653` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L322-L323) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L651-L653)

```diff
-       let Me, qe = new le,
-         ye = {},
-         Ye = new Fe;
+       return !0 === (null !== (EE = fm) && void 0 !== EE ? EE : Km) && !gm
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L655-L676` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L325-L329) · [Before (L655-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L655-L676)

```diff
-       function te(ee) {
-         let Ne = ee.v === Me ? ee.w : ee.v,
-           qe = Ye.priority(Ne);
-         if (void 0 !== qe) {
-           let te = Pe(ee);
-           te < qe && (ye[Ne] = Me, Ye.decrease(Ne, te))
-         }
-       }
-       if (0 === ee.nodeCount()) return qe;
-       ee.nodes().forEach((function(ee) {
-         Ye.add(ee, Number.POSITIVE_INFINITY), qe.setNode(ee)
-       }));
-       let se = ee.nodes()[0];
-       void 0 !== se && Ye.decrease(se, 0);
-       let Qe = !1;
-       for (; Ye.size() > 0;) {
- ... (6 more removed lines; see GitHub link above)
+     function wm() {
+       for (const mE of [...Nm]) try {
+         mE()
+       } catch (EE) {
+         console.warn("A player report listener threw", EE)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L681-L702` → after: `L333-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L333-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L333-L336) · [Before (L681-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L681-L702)

```diff
-     function Te(ee, Pe, Ne, Me) {
-       return function(ee, Pe, Ne, Me) {
-         if (void 0 === Ne) return Ze(ee, Pe, Ne, Me);
-         let qe = !1,
-           ye = ee.nodes();
-         for (let Ye = 0; Ye < ye.length; Ye++) {
-           let te = ye[Ye];
-           if (void 0 === te) continue;
-           let le = Me(te);
-           for (let ee = 0; ee < le.length; ee++) {
-             let Pe = le[ee];
-             if (!Pe) continue;
-             let Me = Pe.v === te ? Pe.v : Pe.w;
-             Ne({
-               v: Me,
-               w: Me === Pe.v ? Pe.w : Pe.v
- ... (6 more removed lines; see GitHub link above)
+     function Gm() {
+       return null !== Wm || null !== fm || performance.now() < xm || (Wm = (0, Bm.j)(Rm.L).catch((EE => (console.warn("The player reports flag couldn't be read", EE), null))).then((EE => {
+         Wm = null;
+         const mE = Fm();
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L704-L705` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L338-L339) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L704-L705)

```diff
-         return null != (Ne = ee.outEdges(Pe)) ? Ne : []
-       })
+         null === EE || EE.II ? (xm = performance.now() + 6e4, Km = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.on) && void 0 !== XE ? XE : null) : fm = EE.on, Fm() !== mE && wm()
+       }))), Fm()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L709-L712` → after: `L342-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L342-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L342-L361) · [Before (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L709-L712)

```diff
-     function ge(ee, Pe, Ne, Me) {
-       let qe = Me;
-       for (; ee.hasNode(qe);) qe = be(Me);
-       return Ne.dummy = Pe, ee.setNode(qe, Ne), qe
+     function nm(EE) {
+       const {
+         maxAttachments: mE,
+         contentTypes: XE
+       } = function(EE) {
+         return EE ? {
+           maxAttachments: 2,
+           contentTypes: aE
+         } : {
+           maxAttachments: 5,
+           contentTypes: tE
+         }
+       }(EE);
+       return {
+         maxFiles: mE,
+         contentTypes: XE,
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L715-L723` → after: `L364-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L364-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L364-L369) · [Before (L715-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L715-L723)

```diff
-     function Ge(ee) {
-       let Pe = new oe({
-         multigraph: ee.isMultigraph()
-       }).setGraph(ee.graph());
-       return ee.nodes().forEach((Ne => {
-         ee.children(Ne).length || Pe.setNode(Ne, ee.node(Ne))
-       })), ee.edges().forEach((Ne => {
-         Pe.setEdge(Ne, ee.edge(Ne))
-       })), Pe
+     function Vm() {
+       return nm(function() {
+         var EE;
+         const mE = null === (EE = lm.userContextManager.peekCurrentUserContext()) || void 0 === EE ? void 0 : EE.signedInAccountId();
+         return void 0 === mE || null === mE
+       }())
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L727-L736` → after: `L373-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L373-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L373-L391) · [Before (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L727-L736)

```diff
-       let Ne, Me, qe = ee.x,
-         ye = ee.y,
-         Ye = Pe.x - qe,
-         te = Pe.y - ye,
-         le = ee.width / 2,
-         se = ee.height / 2;
-       if (!Ye && !te) throw new Error("Not possible to find intersection inside of the rectangle");
-       return Math.abs(te) * le > Math.abs(Ye) * se ? (te < 0 && (se = -se), Ne = se * Ye / te, Me = se) : (Ye < 0 && (le = -le), Ne = le, Me = le * te / Ye), {
-         x: qe + Ne,
-         y: ye + Me
+       let {
+         kind: XE,
+         category: uE,
+         severity: OE,
+         text: pE,
+         files: lE
+       } = EE;
+       if (!(XE in ZE)) return "invalid";
+       if (!ZE[XE].includes(uE)) return "badCategory";
+       if (! function(EE, mE) {
+           return void 0 === mE || null === mE ? "bug" !== EE : dE.includes(mE)
+         }(XE, OE)) return "badSeverity";
+       if (pE.length < mE.minTextLength) return "textTooShort";
+       if (pE.length > mE.maxTextLength) return "textTooLong";
+       if (lE.length > mE.maxFiles) return "tooManyAttachments";
+       for (const UE of lE) {
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L739-L746` → after: `L395-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L395-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L395-L416) · [Before (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L739-L746)

```diff
- 
-     function Be(ee) {
-       let Pe = eP(ie(ee) + 1).map((() => []));
-       return ee.nodes().forEach((Ne => {
-         let Me = ee.node(Ne),
-           qe = Me.rank;
-         void 0 !== qe && (Pe[qe] || (Pe[qe] = []), Pe[qe][Me.order] = Ne)
-       })), Pe
+     async function km(EE, mE) {
+       const XE = new Set,
+         uE = new Set;
+       return await Promise.all(EE.map((async EE => {
+         const OE = mE[EE.index];
+         void 0 === OE || uE.has(EE.index) || (uE.add(EE.index), await async function(EE, mE) {
+           try {
+             const XE = await fetch(EE.uploadUrl, {
+                 method: "PUT",
+                 headers: EE.headers,
+                 body: mE,
+                 credentials: "omit",
+                 referrerPolicy: "no-referrer",
+                 signal: (0, Om.y)(Xm.u + (0, Xm.y)(mE.size))
+               }),
+               uE = XE.ok || 412 === XE.status;
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L749-L752` → after: `L419-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L419-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L419-L422) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L749-L752)

```diff
-     function Ce(ee, Pe, Ne, Me) {
-       let qe = {
-         width: 0,
-         height: 0
+     function rm(EE) {
+       if (!(EE instanceof um.d)) return {
+         ok: !1,
+         reason: "failed"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L754-L769` → after: `L424-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L424-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L424-L453) · [Before (L754-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L754-L769)

```diff
-       return arguments.length >= 4 && (qe.rank = Ne, qe.order = Me), ge(ee, "border", qe, Pe)
-     }
-     var fe = 65535;
- 
-     function Ie(ee, Pe) {
-       if (Pe.length > fe) {
-         let Ne = function(ee) {
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe,
-             Ne = [];
-           for (let Me = 0; Me < ee.length; Me += Pe) {
-             let qe = ee.slice(Me, Me + Pe);
-             Ne.push(qe)
-           }
-           return Ne
-         }(Pe);
-         return ee(...Ne.map((Pe => ee(...Pe))))
+       if (435 === EE.httpCode) {
+         const mE = EE.responseBody,
+           XE = function(EE) {
+             return "string" === typeof EE && mm.includes(EE)
+           }(null === mE || void 0 === mE ? void 0 : mE.reason) ? mE.reason : "invalid";
+         return "disabled" === XE ? (function() {
+           const EE = Fm();
+           gm = !0, EE && wm()
+         }(), {
+           ok: !1,
+           reason: XE
+         }) : "rateLimited" === XE ? {
+           ok: !1,
+           reason: XE
+         } : {
+           ok: !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L775-L779` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L458-L460) · [Before (L775-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L775-L779)

```diff
-       let Pe = ee.nodes().map((Pe => {
-         let Ne = ee.node(Pe).rank;
-         return void 0 === Ne ? Number.MIN_VALUE : Ne
-       }));
-       return Ie(Math.max, Pe)
+       return (0, lm.postJsonWithMetricsCookiesAndJsonResponse)(`${pm.clientSideServerUrls.indexUrl}/index/player-report/submit`, EE, {
+         retries: 0
+       })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L781-L783` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L462) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L781-L783)

```diff
- 
-     function Oe(ee, Pe) {
-       let Ne = Date.now();
+     async function dm(EE) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L785-L787` → after: `L464-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L464-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L464-L519) · [Before (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L785-L787)

```diff
-         return Pe()
-       } finally {
-         console.log(ee + " time: " + (Date.now() - Ne) + "ms")
+         if (!1 === fm || gm) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const XE = {
+             ...EE,
+             text: EE.text.trim(),
+             files: [...EE.files]
+           },
+           uE = Ym(XE, Vm());
+         if (null !== uE) return {
+           ok: !1,
+           reason: "refused",
+           refusal: uE
+         };
+         const OE = XE.files.map((EE => ({
+ ... (40 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L791-L792` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L523-L533) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L791-L792)

```diff
-     function ce(ee, Pe) {
-       return Pe()
+     function am() {
+       const [EE, mE] = (0, uE.useState)(Gm);
+       return (0, uE.useEffect)((() => {
+         const EE = () => {
+           mE(Gm())
+         };
+         return EE(), XE = EE, Nm.add(XE), () => {
+           Nm.delete(XE)
+         };
+         var XE
+       }), []), EE
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L794` → after: `L535-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L535-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L535-L544) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L794)

```diff
-     var ae = 0;
+     var tm = XE(38587),
+       EX = XE(38592),
+       mX = XE(1991),
+       XX = XE(1897),
+       uX = XE(2001),
+       OX = XE(2306),
+       pX = XE(10156),
+       lX = XE(38621),
+       UX = XE(4464),
+       DX = XE(1412);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L797-L798` → after: `L547-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L547-L552) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L797-L798)

```diff
-       return ee + "" + ++ae
-     }
+       let {
+         setApplySettingsCallback: mE
+       } = EE;
+       const {
+         clientEscMenuOptions: XE
+       } = (0, LE.m)(["clientEscMenuOptions"]), [OE, pE] = (0, uE.useState)(!1), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(6400), [CE, IE] = (0, uE.useState)(3600), [cE, ME] = (0, uE.useState)(!1), [eE, AE] = (0, uE.useState)(!1);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L800-L821` → after: `L554-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L554-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L554-L684) · [Before (L800-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L800-L821)

```diff
-     function eP(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == Pe && (Pe = ee, ee = 0);
-       let Me = ee => ee < Pe;
-       Ne < 0 && (Me = ee => Pe < ee);
-       let qe = [];
-       for (let ye = ee; Me(ye); ye += Ne) qe.push(ye);
-       return qe
-     }
- 
-     function PP(ee, Pe) {
-       let Ne = {};
-       for (let Me of Pe) void 0 !== ee[Me] && (Ne[Me] = ee[Me]);
-       return Ne
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+       function PE(EE) {
+         const mE = "screenshot" === EE ? UE : pE;
+         mE(!0);
+         const XE = cE ? "normals" : eE ? "depth" : null;
+         lX.devTools.downloadScene(EE, {
+           width: DE,
+           height: CE,
+           colouring: XE
+         }).catch((EE => {
+           console.error("Couldn't download the scene", EE)
+         })).finally((() => {
+           mE(!1)
+         }))
+       }
+       return (0, DX.jsxs)("div", {
+         className: "DeveloperToolsCategory",
+ ... (115 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L823` → after: `L686-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L686-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L686-L694) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L823)

```diff
-     var MP = "\0";
+     var CX = XE(3951),
+       IX = XE(5683),
+       cX = XE(38382),
+       LX = XE(4887),
+       MX = XE(4904),
+       eX = XE(1595),
+       AX = XE(780);
+     var PX = XE(2050),
+       oX = XE(38355);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L825-L842` → after: `L696-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L696-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L696-L735) · [Before (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L825-L842)

```diff
-     function qP(ee, Pe, Ne) {
-       var Me, qe, ye, Ye, te, le;
-       if (!(ee && Pe && Ne && "edge" === Pe.dummy && "edge" === Ne.dummy && Pe.edgeObj && Ne.edgeObj && ee[Pe.edgeObj.v] && ee[Ne.edgeObj.v] && ee[Pe.edgeObj.w] && ee[Ne.edgeObj.w])) return 0;
-       let se = !0;
-       Pe.edgeObj.w === Ne.edgeObj.w && (se = !1);
-       let Qe = se ? null != (qe = null == (Me = ee[Pe.edgeObj.v]) ? void 0 : Me.rank) ? qe : NaN : null != (Ye = null == (ye = ee[Pe.edgeObj.w]) ? void 0 : ye.rank) ? Ye : NaN,
-         xe = Object.entries(ee).find((ee => {
-           var Ne, Me;
-           return (null == (Ne = ee[1].edgeObj) ? void 0 : Ne.v) === Pe.edgeObj.v && (null == (Me = ee[1].edgeObj) ? void 0 : Me.w) === Pe.edgeObj.w && ee[1].rank === Qe
-         })),
-         Re = Object.entries(ee).find((ee => {
-           var Pe, Me;
-           return (null == (Pe = ee[1].edgeObj) ? void 0 : Pe.v) === Ne.edgeObj.v && (null == (Me = ee[1].edgeObj) ? void 0 : Me.w) === Ne.edgeObj.w && ee[1].rank === Qe
-         }));
-       if (!xe || !Re) return 0;
-       let Le = null != (te = xe[1].order) ? te : NaN,
- ... (2 more removed lines; see GitHub link above)
+     function JX() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         userContext: mE
+       } = (0, pE.d)(), XE = (0, PX.useNavigatePreserveSearch)();
+       return (0, DX.jsxs)("div", {
+         className: "AccountSettingsInGameNameRow",
+         children: [(0, DX.jsx)("div", {
+           className: "AccountSettingsInGameName",
+           children: (0, eX.e)(mE.getPlayerName(), !DE.featureFlags.canSeeRealPlayerNames)
+         }), (0, DX.jsxs)(mX.V, {
+           className: "AccountSettingsEditName",
+           title: EE("playerProfile:changeName"),
+           onClick: () => {
+             (0, DE.isMobile)() && DE.featureFlags.canChangeName && function() {
+ ... (24 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L844` → after: `L737-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L737-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L737-L751) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L844)

```diff
-     var yP = "3.1.1";
+     var TX = XE(4485),
+       yX = XE(2823),
+       bX = XE(2930),
+       HX = XE(38364),
+       hX = XE(2032),
+       jX = XE(460),
+       zX = XE(728),
+       QX = XE(4155),
+       SX = XE(2752),
+       iX = XE(6792),
+       sX = XE(1565),
+       RX = XE(4705),
+       BX = XE(1850),
+       fX = XE(4636),
+       KX = XE(5117);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L847` → after: `L754-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L754-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L754-L767) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L847)

```diff
-       ee._prev._next = ee._next, ee._next._prev = ee._prev, delete ee._next, delete ee._prev
+       let {
+         preview: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, qE.F)(), uE = (0, KX.k)(mE, "store:retiredRankRefundText"), OE = mE.premiumCurrency.toLocaleString();
+       return (0, DX.jsx)(DX.Fragment, {
+         children: XE("store:retiredRankRefundText", {
+           time: uE,
+           amount: OE,
+           superFriendLimit: (0, sX.b)([zX.r.rank]),
+           friendLimit: (0, sX.b)([])
+         })
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L851-L929` → after: `L771-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L771-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L771-L776) · [Before (L851-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L851-L929)

```diff
-       if ("_next" !== ee && "_prev" !== ee) return Pe
-     }
-     var lP = class {
-         constructor() {
-           qe(this, "_sentinel");
-           let ee = {};
-           ee._next = ee._prev = ee, this._sentinel = ee
-         }
-         dequeue() {
-           let ee = this._sentinel,
-             Pe = ee._prev;
-           if (Pe !== ee) return YP(Pe), Pe
-         }
-         enqueue(ee) {
-           let Pe = this._sentinel;
-           ee._prev && ee._next && YP(ee), ee._next = Pe._next, Pe._next._prev = ee, Pe._next = ee, ee._prev = Pe
- ... (63 more removed lines; see GitHub link above)
+       BX.NotificationProvider.showAlertPopup({
+         title: EE,
+         textOpts: mE,
+         confirmText: "general:ok",
+         unlockPointerKey: "retiredRankRefund"
+       })
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L932-L947` → after: `L779-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L779-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L779-L781) · [Before (L932-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L932-L947)

```diff
-     function xP(ee, Pe, Ne, Me, qe) {
-       let ye = [],
-         Ye = qe ? ye : void 0;
-       return (ee.inEdges(Me.v) || []).forEach((Me => {
-         let Ye = ee.edge(Me),
-           te = ee.node(Me.v);
-         qe && ye.push({
-           v: Me.v,
-           w: Me.w
-         }), te.out -= Ye, RP(Pe, Ne, te)
-       })), (ee.outEdges(Me.v) || []).forEach((Me => {
-         let qe = ee.edge(Me),
-           ye = Me.w,
-           Ye = ee.node(ye);
-         Ye.in -= qe, RP(Pe, Ne, Ye)
-       })), ee.removeNode(Me.v), Ye
+     function xX(EE, mE, XE) {
+       const uE = mE instanceof um.d ? mE.errorMessageForUser : null;
+       null === uE && console.error(`Retired rank refund: ${EE} failed:`, mE), WX(null !== uE && void 0 !== uE ? uE : XE)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L950-L952` → after: `L784-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L784-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L784-L828) · [Before (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L950-L952)

```diff
-     function RP(ee, Pe, Ne) {
-       var Me, qe, ye;
-       Ne.out ? Ne.in ? null == (ye = ee[Ne.out - Ne.in + Pe]) || ye.enqueue(Ne) : null == (qe = ee[ee.length - 1]) || qe.enqueue(Ne) : null == (Me = ee[0]) || Me.enqueue(Ne)
+     function NX(EE) {
+       let {
+         className: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, qE.F)(), [OE, pE] = (0, uE.useState)(!1);
+       return (0, DX.jsx)(mX.j, {
+         className: mE,
+         loading: OE,
+         analyticsClick: {
+           id: "store.retired_rank_refund"
+         },
+         onClick: () => {
+           pE(!0), async function() {
+             let EE;
+ ... (29 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L955` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L840) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L955)

```diff
-     function LP(ee, Pe) {
+     function ZX(EE) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L957-L965` → after: `L842-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L842-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L842-L861) · [Before (L957-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L957-L965)

```diff
-       ("greedy" === ee.graph().acyclicer ? QP(ee, (Ne = ee, ee => Ne.edge(ee).weight)) : function(ee, Pe) {
-         let Ne = [],
-           Me = {},
-           qe = {};
- 
-         function ye(Pe) {
-           Object.hasOwn(qe, Pe) || (qe[Pe] = !0, Me[Pe] = !0, ee.outEdges(Pe).forEach((ee => {
-             Object.hasOwn(Me, ee.w) ? Ne.push(ee) : ye(ee.w)
-           })), delete Me[Pe])
+       let {
+         className: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)(), OE = function() {
+         const {
+           userContext: EE
+         } = (0, pE.d)(), {
+           superRankInfo: mE
+         } = EE, XE = (0, jX.fc)(mE) ? mE.tier : null, uE = null === XE ? null : (0, zX.k)(XE), OE = null === uE ? null : {
+           entitlementId: uE,
+           placementId: (0, QX.l)(zX.f.id).placementId,
+           renewalPlacementIdOf: EE => (0, VX.e)({
+             productId: EE
+           }) ? YX.u : null
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L967-L992` → after: `L863-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L863-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L863-L873) · [Before (L967-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L967-L992)

```diff
- 
-         function Ye(ye) {
-           var te;
-           Object.hasOwn(qe, ye) || (qe[ye] = !0, Me[ye] = !0, null == (te = ee.outEdges(ye)) || te.forEach((qe => {
-             var te, le;
-             Object.hasOwn(Me, qe.w) || (null == (te = Pe.node(ye)) ? void 0 : te.rank) > (null == (le = Pe.node(qe.w)) ? void 0 : le.rank) && function(ee, Pe, Ne) {
-               let Me = new Set;
- 
-               function qe(Pe) {
-                 var ye;
-                 if (ee.sources().includes(Pe)) return !0;
-                 Me.add(Pe);
-                 for (let Ye of null != (ye = ee.inEdges(Pe)) ? ye : [])
-                   if ((Ye.v !== Ne.v || Ye.w !== Ne.w) && !Me.has(Ye.v) && qe(Ye.v)) return !0;
-                 return !1
-               }
- ... (10 more removed lines; see GitHub link above)
+       }(), lE = null === OE.tierId ? "" : uE((0, QX.l)(OE.tierId).nameKey), UE = null === (mE = OE.subscription) || void 0 === mE ? void 0 : mE.info, DE = void 0 !== UE && (0, VX.e)({
+         productId: (0, kX.e)(UE)
+       });
+       return (0, DX.jsx)(rX.e, {
+         management: OE,
+         name: lE,
+         weeklyName: DE ? uE("store:weeklyPlan", {
+           rank: lE
+         }) : null,
+         className: XE
+       })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L996-L1017` → after: `L887-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L887-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L887-L917) · [Before (L996-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L996-L1017)

```diff
-       ee.graph().dummyChains = [], ee.edges().forEach((Pe => function(ee, Pe) {
-         let Ne, Me, qe, ye = Pe.v,
-           Ye = ee.node(ye).rank,
-           te = Pe.w,
-           le = ee.node(te).rank,
-           se = Pe.name,
-           Qe = ee.edge(Pe),
-           xe = Qe.labelRank;
-         if (le === Ye + 1) return;
-         for (ee.removeEdge(Pe), qe = 0, ++Ye; Ye < le; ++qe, ++Ye) Qe.points = [], Me = {
-           width: 0,
-           height: 0,
-           edgeLabel: Qe,
-           edgeObj: Pe,
-           rank: Ye
-         }, Ne = ge(ee, "edge", Me, "_d"), Ye === xe && (Me.width = Qe.width, Me.height = Qe.height, Me.dummy = "edge-label", Me.labelpos = Qe.labelpos), ee.setEdge(ye, Ne, {
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: mE,
+         selectedLanguage: XE
+       } = (0, qE.F)(), {
+         userContext: OE
+       } = (0, pE.d)(), {
+         superRankInfo: lE
+       } = OE, UE = (0, Eu.usePurchasesAllowed)(), DE = EE && ((0, jX.fc)(lE) || OE.ranksMayChange) && UE, {
+         accountId: CE,
+         data: IE
+       } = (0, Xu.h)(Ou.d, DE);
+       if ((0, uE.useEffect)((() => {
+           if (DE) return Ou.d.watchAccount(), Ou.d.refreshOnPush(uu.e, "billing")
+         }), [DE]), !DE || !(0, jX.fc)(lE) || null === IE || CE !== OE.whamm) return null;
+       const cE = (0, zX.k)(lE.tier),
+         LE = null === cE ? null : (0, lu.e)(IE, cE, Date.now());
+ ... (15 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1021-L1030` → after: `L925-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L925-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L925-L958) · [Before (L1021-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1021-L1030)

```diff
-       let Pe = {};
-       ee.sources().forEach((function Ne(Me) {
-         let qe = ee.node(Me);
-         if (Object.hasOwn(Pe, Me)) return qe.rank;
-         Pe[Me] = !0;
-         let ye = ee.outEdges(Me),
-           Ye = ye ? ye.map((Pe => null == Pe ? Number.POSITIVE_INFINITY : Ne(Pe.w) - ee.edge(Pe).minlen)) : [],
-           te = Ie(Math.min, Ye);
-         return te === Number.POSITIVE_INFINITY && (te = 0), qe.rank = te
-       }))
+       let {
+         subscribable: mE,
+         days: XE,
+         price: OE,
+         buying: pE,
+         onBuyDays: lE
+       } = EE;
+       const {
+         t: UE
+       } = (0, qE.F)(), [DE, CE] = (0, uE.useState)(Eu.subscriptionsSold), IE = (0, Du.h)(mE && DE), cE = mE && DE && !IE;
+       return (0, DX.jsxs)(DX.Fragment, {
+         children: [mE && (0, DX.jsx)("div", {
+           className: "AccountSettingsHyperRankSubscribe",
+           children: (0, DX.jsx)(qu.d, {
+             onOfferedChange: CE,
+             source: "accountSettings"
+ ... (18 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1033-L1034` → after: `L965-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L965-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L965-L997) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1033-L1034)

```diff
-     function uP(ee, Pe) {
-       return ee.node(Pe.w).rank - ee.node(Pe.v).rank - ee.edge(Pe).minlen
+     function Pu() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         data: mE,
+         failed: XE
+       } = (0, Xu.h)(eu.i, !0);
+       return 0 === (null === mE || void 0 === mE ? void 0 : mE.length) || null === mE && !XE ? null : (0, DX.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, DX.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: EE("paymentHistory:title")
+         }), null === mE && XE && (0, DX.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+           children: EE("paymentHistory:loadFailed")
+         }), null !== mE && (0, DX.jsx)("ul", {
+ ... (17 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1036-L1046` → after: `L999-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L999-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L999-L1007) · [Before (L1036-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1036-L1046)

```diff
-     var HP = function(ee) {
-       let Pe = new oe({
-           directed: !1
-         }),
-         Ne = ee.nodes();
-       if (0 === Ne.length) throw new Error("Graph must have at least one node");
-       let Me, qe, ye = Ne[0],
-         Ye = ee.nodeCount();
-       for (Pe.setNode(ye, {}); XP(Pe, ee) < Ye && (Me = dP(Pe, ee), Me);) qe = Pe.hasNode(Me.v) ? uP(ee, Me) : -uP(ee, Me), VP(Pe, ee, qe);
-       return Pe
-     };
+     var ou = XE(2739),
+       Ju = XE(9945),
+       Tu = XE(9950),
+       yu = XE(9977),
+       bu = XE(3162),
+       Hu = XE(9963),
+       hu = XE(4998),
+       ju = XE(4216),
+       zu = XE(9968);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1048-L1056` → after: `L1009-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1009-L1010) · [Before (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1048-L1056)

```diff
-     function XP(ee, Pe) {
-       return ee.nodes().forEach((function Ne(Me) {
-         let qe = Pe.nodeEdges(Me);
-         qe && qe.forEach((qe => {
-           let ye = qe.v,
-             Ye = Me === ye ? qe.w : ye;
-           !ee.hasNode(Ye) && !uP(Pe, qe) && (ee.setNode(Ye, {}), ee.setEdge(Me, Ye, {}), Ne(Ye))
-         }))
-       })), ee.nodeCount()
+     function Qu() {
+       return ou.e ? (0, DX.jsx)(Su, {}) : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1059-L1063` → after: `L1013-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1013-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1013-L1081) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1059-L1063)

```diff
-     function dP(ee, Pe) {
-       return Pe.edges().reduce(((Ne, Me) => {
-         let qe = Number.POSITIVE_INFINITY;
-         return ee.hasNode(Me.v) !== ee.hasNode(Me.w) && (qe = uP(Pe, Me)), qe < Ne[0] ? [qe, Me] : Ne
-       }), [Number.POSITIVE_INFINITY, null])[1]
+     function Su() {
+       var EE;
+       const {
+         t: mE
+       } = (0, qE.F)(), {
+         data: XE,
+         failed: uE
+       } = (0, Ju.j)(), OE = (0, kX.f)(Tu.m, !0), pE = null !== (EE = null === XE || void 0 === XE ? void 0 : XE.active) && void 0 !== EE ? EE : [], lE = null !== XE && (XE.ownedCores > 0 || pE.length > 0) || null !== OE.subscription && (null !== XE || uE), UE = null !== XE && OE. … [truncated]
+       return lE || null !== DE ? (0, DX.jsxs)("div", {
+         className: "SettingBox AccountSettingsMemberCores",
+         children: [(0, DX.jsxs)("div", {
+           className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
+           children: [(0, DX.jsx)(ju.d, {}), mE("memberCores:planName"), null !== XE && XE.ownedCores > 0 && (0, DX.jsxs)("div", {
+             className: "AccountSettingsMemberCoresFree",
+             children: ["(", mE("memberCores:freeCount", {
+               free: String(XE.freeCores),
+ ... (53 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1066-L1067` → after: `L1087-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1087-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1087-L1101) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1066-L1067)

```diff
-     function VP(ee, Pe, Ne) {
-       ee.nodes().forEach((ee => Pe.node(ee).rank += Ne))
+     function Bu() {
+       BX.NotificationProvider.showCustomPopup({
+         body: EE => (0, DX.jsx)(Ru.d, {
+           initialCode: null,
+           onSpend: () => {
+             EE(), (0, aX.i)({
+               mode: "self",
+               source: "giftCardRedeem"
+             })
+           }
+         }),
+         middleScreenPopupClassName: "GiftCardRedeemPopup",
+         ignoreBackgroundPress: !0,
+         unlockPointerKey: "GiftCardRedeemPopup"
+       })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1074-L1090` → after: `L1104-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1104-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1104-L1117) · [Before (L1074-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1074-L1090)

```diff
-     function jP(ee) {
-       ee = function(ee) {
-         let Pe = (new oe).setGraph(ee.graph());
-         return ee.nodes().forEach((Ne => Pe.setNode(Ne, ee.node(Ne)))), ee.edges().forEach((Ne => {
-           let Me = Pe.edge(Ne.v, Ne.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             qe = ee.edge(Ne);
-           Pe.setEdge(Ne.v, Ne.w, {
-             weight: Me.weight + qe.weight,
-             minlen: Math.max(Me.minlen, qe.minlen)
-           })
-         })), Pe
-       }(ee), hP(ee);
-       let Pe, Ne, Me = HP(ee);
- ... (1 more removed lines; see GitHub link above)
+     function fu() {
+       const {
+         t: EE
+       } = (0, qE.F)();
+       return (0, su.d)() ? (0, DX.jsxs)("div", {
+         className: "SettingBox",
+         children: [(0, DX.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: EE("giftCardRedeem:settingsLabel")
+         }), (0, DX.jsx)(iu.e, {
+           onClick: Bu,
+           children: EE("giftCardRedeem:link")
+         })]
+       }) : null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1093-L1099` → after: `L1141-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1141-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1141-L1175) · [Before (L1093-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1093-L1099)

```diff
-     function KP(ee, Pe) {
-       let Ne = SP(ee, ee.nodes());
-       Ne = Ne.slice(0, Ne.length - 1), Ne.forEach((Ne => function(ee, Pe, Ne) {
-         let Me = ee.node(Ne).parent,
-           qe = ee.edge(Ne, Me);
-         qe.cutvalue = zP(ee, Pe, Ne)
-       }(ee, Pe, Ne)))
+     function vu(EE) {
+       let {
+         warnings: mE,
+         subscriptions: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)();
+       return (0, DX.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [mE.map((EE => (0, DX.jsx)("div", {
+           className: "DeleteAccountSubtitleWarning",
+           children: uE(EE)
+         }, EE))), null === XE && (0, DX.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: uE("auth:deleteAccountSubscriptionsLoadFailed")
+ ... (19 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1102-L1122` → after: `L1178-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1178-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1178-L1198) · [Before (L1102-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1102-L1122)

```diff
-     function zP(ee, Pe, Ne) {
-       let Me = ee.node(Ne).parent,
-         qe = !0,
-         ye = Pe.edge(Ne, Me),
-         Ye = 0;
-       ye || (qe = !1, ye = Pe.edge(Me, Ne)), Ye = ye.weight;
-       let te = Pe.nodeEdges(Ne);
-       return te && te.forEach((ye => {
-         let te = ye.v === Ne,
-           le = te ? ye.w : ye.v;
-         if (le !== Me) {
-           let Me = te === qe,
-             se = Pe.edge(ye).weight;
-           if (Ye += Me ? se : -se, function(ee, Pe, Ne) {
-               return ee.hasEdge(Pe, Ne)
-             }(ee, Ne, le)) {
- ... (5 more removed lines; see GitHub link above)
+     function nu(EE) {
+       let {
+         deletion: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, qE.F)(), OE = EE => null === EE ? "" : (0, qE.e)(uE.code, mE.message, EE, {
+         dateStyle: "medium"
+       });
+       return (0, DX.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [XE(mE.message, {
+           date: OE(mE.erasesAt),
+           until: OE(mE.keptUntil),
+           reviewDate: OE(mE.reviewAt)
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1125-L1126` → after: `L1202-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1202-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1202-L1282) · [Before (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1125-L1126)

```diff
-     function WP(ee, Pe) {
-       arguments.length < 2 && (Pe = ee.nodes()[0]), kP(ee, {}, 1, Pe)
+     function Yu() {
+       const {
+         userContext: EE,
+         isUserContextUpdating: mE
+       } = (0, pE.d)(), {
+         t: XE
+       } = (0, qE.F)(), [OE, lE] = (0, uE.useState)(!1), [UE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), ME = (0, Fu.c)(), eE = mE || OE, AE = OE || mE && (null === IE || void 0 === IE ? void 0 : IE.account) === EE.whamm;
+       return (0, DX.jsxs)("div", {
+         className: "AccountSettingsDeleteAccount",
+         children: [(0, DX.jsxs)(iu.e, {
+           onClick: async function() {
+             if (!OE) {
+               lE(!0);
+               try {
+                 const mE = await async function() {
+                   const [mE, uE] = await Promise.all([(0, pu.c)(), ru(EE)]);
+ ... (65 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1129-L1136` → after: `L1285-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1285-L1287) · [Before (L1129-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1129-L1136)

```diff
-     function kP(ee, Pe, Ne, Me, qe) {
-       let ye = Ne,
-         Ye = ee.node(Me);
-       Pe[Me] = !0;
-       let te = ee.neighbors(Me);
-       return te && te.forEach((qe => {
-         Object.hasOwn(Pe, qe) || (Ne = kP(ee, Pe, Ne, qe, Me))
-       })), Ye.low = ye, Ye.lim = Ne++, qe ? Ye.parent = qe : delete Ye.parent, Ne
+     function ku(EE, mE) {
+       const XE = EE ? ["auth:deleteAccountPromptWarning"] : [mE ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
+       return (0, JE.isDiscordClient)() ? [...XE, "auth:discordActivityKickWarning"] : XE
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1138-L1140` → after: `L1289-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1289-L1299) · [Before (L1138-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1138-L1140)

```diff
- 
-     function DP(ee) {
-       return ee.edges().find((Pe => ee.edge(Pe).cutvalue < 0))
+     async function ru(EE) {
+       try {
+         const {
+           accountCreatedAt: mE
+         } = await (0, xu.j)(hX.b.getPlayerProfile(EE, {
+           lowerCaseName: EE.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== mE && Date.now() - mE >= 7 * jX.f
+       } catch (mE) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", mE), !0
+       }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1143-L1151` → after: `L1305-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1305-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1305-L1333) · [Before (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1143-L1151)

```diff
-     function JP(ee, Pe, Ne) {
-       let Me = Ne.v,
-         qe = Ne.w;
-       Pe.hasEdge(Me, qe) || (Me = Ne.w, qe = Ne.v);
-       let ye = ee.node(Me),
-         Ye = ee.node(qe),
-         te = ye,
-         le = !1;
-       return ye.lim > Ye.lim && (te = Ye, le = !0), Pe.edges().filter((Pe => le === pP(ee, ee.node(Pe.v), te) && le !== pP(ee, ee.node(Pe.w), te))).reduce(((ee, Ne) => uP(Pe, Ne) < uP(Pe, ee) ? Ne : ee))
+     function tu() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         blockNonFriends: mE
+       } = (0, LE.m)(["blockNonFriends"]), {
+         userContext: XE
+       } = (0, pE.d)(), [OE, lE] = (0, uE.useState)(!1), [UE, DE] = (0, uE.useState)(!1);
+       return (0, DX.jsx)(pX.d, {
+         label: EE("settingsMenu:blockNonFriends"),
+         circleInfoText: EE("settingsMenu:blockNonFriendsInfo"),
+         note: UE ? EE("settingsMenu:blockNonFriendsFailed") : void 0,
+         checked: mE,
+         disabled: OE,
+         onClick: EE => {
+           (0, KE.reportAnalyticsClick)({
+ ... (13 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1154-L1168` → after: `L1336-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1336-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1336-L1387) · [Before (L1154-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1154-L1168)

```diff
-     function vP(ee, Pe, Ne, Me) {
-       let qe = Ne.v,
-         ye = Ne.w;
-       ee.removeEdge(qe, ye), ee.setEdge(Me.v, Me.w, {}), WP(ee), KP(ee, Pe),
-         function(ee, Pe) {
-           let Ne = ee.nodes().find((Pe => !ee.node(Pe).parent));
-           if (!Ne) return;
-           let Me = FP(ee, [Ne]);
-           Me = Me.slice(1), Me.forEach((Ne => {
-             let Me = ee.node(Ne).parent,
-               qe = Pe.edge(Ne, Me),
-               ye = !1;
-             qe || (qe = Pe.edge(Me, Ne), ye = !0), Pe.node(Ne).rank = Pe.node(Me).rank + (ye ? qe.minlen : -qe.minlen)
-           }))
-         }(ee, Pe)
+     function EO() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         data: mE,
+         failed: XE
+       } = (0, Xu.h)(Zu.c, !0), uE = null === mE ? null : (0, Zu.f)(mE);
+       return (0, DX.jsxs)(DX.Fragment, {
+         children: [(0, DX.jsx)(tu, {}), (0, DX.jsxs)("div", {
+           className: "SettingBox BlockedAndIgnoredPlayers",
+           children: [(0, DX.jsx)("div", {
+             className: "AccountSettingsLabel",
+             children: EE("settingsMenu:blockedAndIgnoredPlayers")
+           }), null === uE && !XE && (0, DX.jsx)(uX.b, {}), null === uE && XE && (0, DX.jsxs)("div", {
+             className: "BlockedAndIgnoredPlayersError",
+             children: [EE("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, DX.jsx)(mX.f, {
+ ... (36 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1171-L1172` → after: `L1643-L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1643-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1643-L1652) · [Before (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1171-L1172)

```diff
-     function pP(ee, Pe, Ne) {
-       return Ne.low <= Pe.lim && Pe.lim <= Ne.lim
+     function DO() {
+       const {
+         t: EE
+       } = (0, qE.F)();
+       return (0, pO.k)("localPlayerAlive") ? (0, DX.jsx)(lO.c, {
+         icon: "camera-alt",
+         title: EE("screenshotMode:title"),
+         sub: EE("screenshotMode:entrySub"),
+         onClick: UO.f
+       }) : null
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1174-L1193` → after: `L1654-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1654-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1654-L1656) · [Before (L1174-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1174-L1193)

```diff
-     jP.initLowLimValues = WP, jP.initCutValues = KP, jP.calcCutValue = zP, jP.leaveEdge = DP, jP.enterEdge = JP, jP.exchangeEdges = vP;
-     var AP = function(ee) {
-       let Pe = ee.graph().ranker;
-       if ("function" == typeof Pe) return Pe(ee);
-       switch (Pe) {
-         case "network-simplex":
-         default:
-           UP(ee);
-           break;
-         case "tight-tree":
-           ! function(ee) {
-             hP(ee), HP(ee)
-           }(ee);
-           break;
-         case "longest-path":
-           nP(ee);
- ... (4 more removed lines; see GitHub link above)
+     var qO = XE(38705),
+       CO = XE(38714);
+     const IO = [.8, .9, 1, 1.1, 1.25];
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1195-L1196` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1658-L1659) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1195-L1196)

```diff
-     function UP(ee) {
-       ZP(ee)
+     function cO(EE, mE) {
+       if (null !== EE && "site" !== EE) return mE("disableChat" === EE ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1198-L1201` → after: `L1661-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1661-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1661-L1674) · [Before (L1198-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1198-L1201)

```diff
-     var wP = function(ee) {
-       let Pe = function(ee) {
-           let Pe = {},
-             Ne = 0;
+     const LO = (0, uE.memo)((function(EE) {
+       let {
+         inGame: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: OE,
+         showDebugOverlay: pE,
+         isTouchScreen: lE
+       } = (0, LE.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), CE = (0, UE.l)("hideCoordinates"), IE = (0, OO.h)(), cE = (0, CO.f)(OE, lE);
+       let ME = "settingsMenu:showCoordinates",
+         eE = "settingsMenu:showChunkCoordinates";
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1203-L1207` → after: `L1676-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1676-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1676-L1716) · [Before (L1203-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1203-L1207)

```diff
-           function Me(qe) {
-             let ye = Ne;
-             ee.children(qe).forEach(Me), Pe[qe] = {
-               low: ye,
-               lim: Ne++
+       function AE(EE) {
+         const mE = new Intl.DisplayNames([EE], {
+           type: "language"
+         }).of(EE);
+         return mE.charAt(0).toUpperCase() + mE.slice(1)
+       }
+       return CE && (ME = "settingsMenu:showCoordinatesHidden", eE = "settingsMenu:showChunkCoordinatesHidden"), (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [mE && DE.featureFlags.canUseInviteLinks && (0, DX.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, DX.jsx)("div", {
+             className: "SettingsMenuInviteHeader",
+             children: XE("settingsMenu:inviteLink")
+           }), (0, DX.jsx)(XO.d, {})]
+         }), (0, DX.jsxs)("div", {
+           className: "SettingBox",
+ ... (25 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1210-L1232` → after: `L1740-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1740-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1740-L1766) · [Before (L1210-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1210-L1232)

```diff
-           return ee.children(MP).forEach(Me), Pe
-         }(ee),
-         Ne = ee.graph();
-       if (!Array.isArray(Ne.dummyChains)) return;
-       Ne.dummyChains.forEach((Ne => {
-         let Me = ee.node(Ne),
-           qe = Me.edgeObj,
-           ye = function(ee, Pe, Ne, Me) {
-             let qe, ye = [],
-               Ye = [],
-               te = Math.min(Pe[Ne].low, Pe[Me].low),
-               le = Math.max(Pe[Ne].lim, Pe[Me].lim);
-             qe = Ne;
-             do {
-               qe = ee.parent(qe), ye.push(qe)
-             } while (qe && (Pe[qe].low > te || le > Pe[qe].lim));
- ... (7 more removed lines; see GitHub link above)
+         }), (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, DX.jsx)(pX.d, {
+             label: XE(ME),
+             checked: OE.showCoordinates,
+             onClick: EE => {
+               LE.e.setClientEscMenuOptions({
+                 showCoordinates: EE
+               })
+             },
+             disabled: CE
+           }), (0, DX.jsx)(pX.d, {
+             label: XE(eE),
+             checked: OE.showChunkCoordinates,
+             onClick: EE => {
+               LE.e.setClientEscMenuOptions({
+ ... (11 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1234-L1253` → after: `L1768-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1768-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1768-L1852) · [Before (L1234-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1234-L1253)

```diff
-           }(ee, Pe, qe.v, qe.w),
-           Ye = ye.path,
-           te = ye.lca,
-           le = 0,
-           se = Ye[le],
-           Qe = !0;
-         for (; Ne !== qe.w;) {
-           if (Me = ee.node(Ne), Qe) {
-             for (;
-               (se = Ye[le]) !== te && ee.node(se).maxRank < Me.rank;) le++;
-             se === te && (Qe = !1)
-           }
-           if (!Qe) {
-             for (; le < Ye.length - 1 && ee.node(Ye[le + 1]).minRank <= Me.rank;) le++;
-             se = Ye[le]
-           }
- ... (4 more removed lines; see GitHub link above)
+           }), OE.experimentalNewHud && (0, DX.jsx)(pX.f, {
+             label: XE("hudInfo:position"),
+             options: PE.Pb.filter((EE => (0, CO.c)(EE, lE))).map((EE => ({
+               value: EE,
+               label: XE(`hudInfo:${EE}`)
+             }))),
+             value: cE,
+             onChange: EE => {
+               !async function(EE) {
+                 if ("topRight" === EE) {
+                   const EE = BX.NotificationProvider.showPromptPopup({
+                     title: "hudInfo:topRightPopupTitle",
+                     subtitle: "hudInfo:topRightNote",
+                     confirmText: "hudInfo:topRightPopupConfirm",
+                     confirmTooltip: "",
+                     cancelText: "general:cancel",
+ ... (69 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1256-L1318` → after: `L1855-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1855-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1855-L1912) · [Before (L1256-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1256-L1318)

```diff
-       let Pe = ge(ee, "root", {}, "_root"),
-         Ne = function(ee) {
-           let Pe = {};
- 
-           function Ne(Me, qe) {
-             let ye = ee.children(Me);
-             ye && ye.length && ye.forEach((ee => Ne(ee, qe + 1))), Pe[Me] = qe
-           }
-           return ee.children(MP).forEach((ee => Ne(ee, 1))), Pe
-         }(ee),
-         Me = Object.values(Ne),
-         qe = Ie(Math.max, Me) - 1,
-         ye = 2 * qe + 1;
-       ee.graph().nestingRoot = Pe, ee.edges().forEach((Pe => ee.edge(Pe).minlen *= ye));
-       let Ye = function(ee) {
-         return ee.edges().reduce(((Pe, Ne) => Pe + ee.edge(Ne).weight), 0)
- ... (47 more removed lines; see GitHub link above)
+       return `${Math.round(100*EE)}%`
+     }
+     const eO = (0, uE.memo)((function() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         soundVolume: mE,
+         musicVolume: XE,
+         clientEscMenuOptions: uE
+       } = (0, LE.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
+       return (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [(0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, DX.jsx)(pX.j, {
+             name: EE("settingsMenu:musicVolume"),
+ ... (42 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1321-L1331` → after: `L1915-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1915-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1915-L1969) · [Before (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1321-L1331)

```diff
-     function gP(ee, Pe, Ne, Me, qe, ye) {
-       let Ye = {
-           width: 0,
-           height: 0,
-           rank: ye,
-           borderType: Pe
-         },
-         te = qe[Pe][ye - 1],
-         le = ge(ee, "border", Ye, Ne);
-       qe[Pe][ye] = le, ee.setParent(le, Me), te && ee.setEdge(te, le, {
-         weight: 1
+     function TO() {
+       const {
+         t: EE
+       } = (0, qE.F)(), mE = (0, Fu.c)(), {
+         mobilePushNotificationsCanAsk: XE
+       } = (0, LE.m)(["mobilePushNotificationsCanAsk"]), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(!1), ME = (0, uE.useCallback)((() => {
+         (0, PO.d)().then((EE => {
+           mE.current && (pE(EE), UE(!1))
+         })).catch((EE => {
+           console.error("Failed to load push notification targets:", EE), mE.current && UE(!0)
+         }))
+       }), [mE]), eE = (0, uE.useCallback)((() => {
+         (0, oO.g)().then((EE => {
+           mE.current && CE((() => EE))
+         }))
+       }), [mE]);
+ ... (39 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1336-L1350` → after: `L1980-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1980-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1980-L1991) · [Before (L1336-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1336-L1350)

```diff
-       var Pe;
-       let Ne = null == (Pe = ee.graph().rankdir) ? void 0 : Pe.toLowerCase();
-       ("bt" === Ne || "rl" === Ne) && function(ee) {
-         ee.nodes().forEach((Pe => CP(ee.node(Pe)))), ee.edges().forEach((Pe => {
-           var Ne;
-           let Me = ee.edge(Pe);
-           null == (Ne = Me.points) || Ne.forEach(CP), Object.hasOwn(Me, "y") && CP(Me)
-         }))
-       }(ee), ("lr" === Ne || "rl" === Ne) && (function(ee) {
-         ee.nodes().forEach((Pe => fP(ee.node(Pe)))), ee.edges().forEach((Pe => {
-           var Ne;
-           let Me = ee.edge(Pe);
-           null == (Ne = Me.points) || Ne.forEach(fP), Object.hasOwn(Me, "x") && fP(Me)
-         }))
-       }(ee), rP(ee))
+       return async function(EE) {
+         if (EE.remindersOn || (0, LE.h)(LE.e.get("gameState"))) return null;
+         const mE = await hO();
+         if (null !== hE.f.getItem(mE)) return null;
+         const [XE, uE] = await Promise.all([(0, oO.g)().catch((EE => (console.error("Couldn't tell whether this device can take push notifications:", EE), null))), zO()]);
+         if (null === XE && !uE) return null;
+         if (null !== XE && ((0, bO.e)() || (0, oO.h)())) return null;
+         return {
+           askedKey: mE,
+           requester: XE
+         }
+       }(EE).catch((EE => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", EE), null)))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1353-L1354` → after: `L1994-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L1994-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L1994-L1995) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1353-L1354)

```diff
-     function rP(ee) {
-       ee.nodes().forEach((Pe => BP(ee.node(Pe)))), ee.edges().forEach((Pe => BP(ee.edge(Pe))))
+     function zO() {
+       return (0, PO.d)().then((EE => EE.app + EE.browser + EE.msnPlay > 0), (EE => (console.error("Couldn't tell where push notifications reach this account:", EE), !0)))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1358-L1359` → after: `L2033-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2033-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2033-L2070) · [Before (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1358-L1359)

```diff
-       let Pe = ee.width;
-       ee.width = ee.height, ee.height = Pe
+       let {
+         setting: mE,
+         value: XE
+       } = EE;
+       const {
+         t: OE
+       } = (0, qE.F)(), pE = (0, Fu.c)(), [lE, UE] = (0, uE.useState)(null), [DE, CE] = (0, uE.useState)(!1), [IE, cE] = (0, uE.useState)(null);
+       return (0, uE.useEffect)((() => {
+         "remindersOn" === mE && (0, oO.g)().then((EE => {
+           pE.current && cE((() => EE))
+         }), (EE => {
+           console.error("Couldn't tell whether this device can take push notifications:", EE)
+         }))
+       }), [mE, pE]), (0, DX.jsx)(pX.d, {
+         className: Iu()({
+           DailyDropSettingFailed: DE
+ ... (22 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1362-L1363` → after: `L2131-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2131-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2131-L2166) · [Before (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1362-L1363)

```diff
-     function CP(ee) {
-       ee.y = -ee.y
+     function GO() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: mE
+       } = (0, LE.m)(["clientEscMenuOptions"]), XE = (0, wO.q)(NO.l), OE = (0, uE.useRef)({
+         landscape: !1,
+         portrait: !1
+       });
+       OE.current.landscape ||= (0, FO.b)(), OE.current.portrait ||= (0, FO.c)();
+       const pE = function(EE, mE, XE) {
+         return EE ? mE ? ["portrait", "landscape"] : ["portrait"] : XE ? ["landscape", "portrait"] : ["landscape"]
+       }(XE, OE.current.landscape, OE.current.portrait);
+       return (0, DX.jsx)(DX.Fragment, {
+         children: pE.map((XE => {
+           const uE = function(EE) {
+ ... (20 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1366-L1368` → after: `L2172-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2172-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2172-L2201) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1366-L1368)

```diff
-     function fP(ee) {
-       let Pe = ee.x;
-       ee.x = ee.y, ee.y = Pe
+     function YO() {
+       var EE;
+       const {
+         t: mE
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: XE
+       } = (0, LE.m)(["clientEscMenuOptions"]), [OE, pE] = (0, uE.useState)(!1), [lE, UE] = (0, uE.useState)(!1), DE = () => {
+         pE((0, VO.u)()), UE((0, nO.e)("pixelScale"))
+       };
+       (0, uE.useEffect)((() => (DE(), (0, VO.B)(DE))), []), (0, AE.c)("appManagerUpdated|clientEscMenuOptions", DE);
+       const CE = XE.pixelSmoothing && (lE || OE) ? (0, DX.jsx)(kO, {
+         on: !lE
+       }) : null;
+       return (0, DX.jsx)(pX.j, {
+         name: mE("settingsMenu:pixelScale"),
+         min: 1,
+ ... (14 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1372-L1388` → after: `L2205-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2205-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2205-L2221) · [Before (L1372-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1372-L1388)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         Ne = {},
-         Me = ee.nodes().filter((Pe => !ee.children(Pe).length)),
-         qe = Me.map((Pe => ee.node(Pe).rank)),
-         ye = eP(Ie(Math.max, qe) + 1).map((() => []));
-       return Me.sort(((Pe, Ne) => ee.node(Pe).rank - ee.node(Ne).rank)).forEach((function Me(qe) {
-         if (Ne[qe]) return;
-         Ne[qe] = !0;
-         let Ye = ee.node(qe);
-         ye[Ye.rank].push(qe);
-         let te = ee.successors(qe);
-         te && [...te].sort(((Ne, Me) => function(Ne, Me) {
-           let qe = ee.node(Ne),
-             ye = ee.node(Me);
-           return qP(Pe, qe, ye)
-         }(Ne, Me))).forEach(Me)
- ... (1 more removed lines; see GitHub link above)
+       let {
+         on: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, qE.F)();
+       return (0, DX.jsx)(mX.V, {
+         ariaLabel: XE("settingsMenu:pixelScaleAutoLabel"),
+         active: mE,
+         pressed: mE,
+         onClick: () => {
+           mE ? (0, nO.h)("pixelScale") : ((0, nO.b)("pixelScale"), LE.e.setClientEscMenuOptions({
+             pixelScale: (0, DE.getDeviceDefaultPixelScale)()
+           })), (0, VO.g)()
+         },
+         children: XE("settingsMenu:pixelScaleAuto")
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1391-L1394` → after: `L2227-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2227-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2227-L2458) · [Before (L1391-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1391-L1394)

```diff
-     function iP(ee, Pe) {
-       let Ne = 0;
-       for (let Me = 1; Me < Pe.length; ++Me) Ne += OP(ee, Pe[Me - 1], Pe[Me]);
-       return Ne
+     function aO(EE) {
+       var mE, OE, pE;
+       let {
+         minChunkAddDist: lE,
+         getValue: CE,
+         onChange: IE,
+         setApplySettingsCallback: cE
+       } = EE;
+       const {
+         t: ME
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: eE
+       } = (0, LE.m)(["clientEscMenuOptions", "showDistantNametags"]), [, JE] = (0, uE.useReducer)((EE => EE + 1), 0);
+       (0, AE.c)("updatedChunkLoadDist", JE);
+       const yE = (0, uE.useRef)(eE.antiAliasing),
+         bE = (0, uE.useRef)(eE.useWebGpu),
+ ... (216 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1397-L1420` → after: `L2491-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2491-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2491-L2492) · [Before (L1397-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1397-L1420)

```diff
-     function OP(ee, Pe, Ne) {
-       let Me = function(ee, Pe) {
-           return ee.reduce(((ee, Ne, Me) => (ee[Ne] = Pe[Me], ee)), {})
-         }(Ne, Ne.map(((ee, Pe) => Pe))),
-         qe = Pe.flatMap((Pe => {
-           let Ne = ee.outEdges(Pe);
-           return Ne ? Ne.map((Pe => ({
-             pos: Me[Pe.w],
-             weight: ee.edge(Pe).weight
-           }))).sort(((ee, Pe) => ee.pos - Pe.pos)) : []
-         })),
-         ye = 1;
-       for (; ye < Ne.length;) ye <<= 1;
-       let Ye = 2 * ye - 1;
-       ye -= 1;
-       let te = new Array(Ye).fill(0),
- ... (8 more removed lines; see GitHub link above)
+     function qp(EE) {
+       return `${EE} px`
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1423-L1450` → after: `L2495-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2495-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2495-L2497) · [Before (L1423-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1423-L1450)

```diff
-     function cP(ee, Pe) {
-       let Ne = {};
-       return ee.forEach(((ee, Pe) => {
-           let Me = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [ee.v],
-             i: Pe
-           };
-           void 0 !== ee.barycenter && (Me.barycenter = ee.barycenter, Me.weight = ee.weight), Ne[ee.v] = Me
-         })), Pe.edges().forEach((ee => {
-           let Pe = Ne[ee.v],
-             Me = Ne[ee.w];
-           void 0 !== Pe && void 0 !== Me && (Me.indegree++, Pe.out.push(Me))
-         })),
- ... (12 more removed lines; see GitHub link above)
+     function Cp(EE) {
+       return `${EE}%`
+     }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1452-L1455` → after: `L2499-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2499-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2499-L2536) · [Before (L1452-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1452-L1455)

```diff
-           function Me(Pe) {
-             return Ne => {
-               Ne.in.push(Pe), 0 === --Ne.indegree && ee.push(Ne)
-             }
+     function Ip(EE) {
+       let {
+         settings: mE,
+         onChange: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)(), OE = (EE, uE) => {
+         XE((0, Op.q)(mE, EE, uE))
+       }, pE = function(EE, XE) {
+         let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qp;
+         const {
+           min: pE,
+           max: lE,
+           step: UE
+         } = Op.b[EE];
+ ... (22 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1457-L1459` → after: `L2538-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2538-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2538-L2565) · [Before (L1457-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1457-L1459)

```diff
-           for (; ee.length;) {
-             let qe = ee.pop();
-             Pe.push(qe), qe.in.reverse().forEach(Ne(qe)), qe.out.forEach(Me(qe))
+         })),
+         customLabel: uE("crosshairSettings:customColor"),
+         onChange: EE => {
+           const mE = (0, Op.l)(EE);
+           null !== mE && OE(XE, mE)
+         }
+       }), UE = ["lines", "dot", "circle"].filter((EE => mE[EE])), DE = (EE, XE, uE) => (0, DX.jsx)(pX.d, {
+         label: XE,
+         checked: mE[EE],
+         disabled: 1 === UE.length && UE[0] === EE,
+         circleInfoText: uE,
+         onClick: mE => {
+           OE(EE, mE)
+         }
+       }, EE), CE = "shapes" === mE.style;
+       return (0, DX.jsxs)(DX.Fragment, {
+ ... (12 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1461-L1509` → after: `L2567-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2567-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2567-L2580) · [Before (L1461-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1461-L1509)

```diff
-           return Pe.filter((ee => !ee.merged)).map((ee => PP(ee, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(Ne).filter((ee => !ee.indegree)))
-     }
- 
-     function aP(ee, Pe, Ne, Me, qe) {
-       let ye = {},
-         Ye = null,
-         te = null,
-         le = qe;
-       "boolean" == typeof Pe ? (le = Pe, ye = {}) : Pe && (ye = Pe, Ye = null != Ne ? Ne : null, te = null != Me ? Me : null);
-       let se = function(ee, Pe) {
-           let Ne = {
-             lhs: [],
-             rhs: []
-           };
-           return ee.forEach((ee => {
- ... (33 more removed lines; see GitHub link above)
+         }), lE(uE("crosshairSettings:color"), "color", Up), pE("opacity", uE("crosshairSettings:opacity"), Cp), !CE && pE("size", uE("crosshairSettings:size"), Cp), CE && (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [DE("lines", uE("crosshairSettings:lines")), mE.lines && pE("lineLength", uE("crosshairSettings:lineLength")), mE.lines && pE("lineThickness", uE("crosshairSettings:lineThickness")), mE.lines && pE("gap", uE("crosshairSettings:gap")), mE.lines && DE("tStyle",  … [truncated]
+         }), CE && (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [DE("dot", uE("crosshairSettings:dot")), mE.dot && pE("dotSize", uE("crosshairSettings:dotSize"))]
+         }), CE && (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [DE("circle", uE("crosshairSettings:circle")), mE.circle && pE("circleRadius", uE("crosshairSettings:circleRadius")), mE.circle && pE("circleThickness", uE("crosshairSettings:circleThickness"))]
+         }), (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [pE("outline", uE("crosshairSettings:outline"), (EE => EE > 0 ? qp(EE) : uE("crosshairSettings:off"))), mE.outline > 0 && lE(uE("crosshairSettings:outlineColor"), "outlineColor", Dp)]
+         }), DE("growOnClick", uE("crosshairSettings:growOnClick")), CE && DE("forGuns", uE("crosshairSettings:forGuns"), uE("crosshairSettings:forGunsInfo"))]
+       })
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1512-L1515` → after: `L2590-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2590-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2590-L2596) · [Before (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1512-L1515)

```diff
-     function bP(ee, Pe, Ne) {
-       let Me;
-       for (; Pe.length && (Me = Pe[Pe.length - 1]).i <= Ne;) Pe.pop(), ee.push(Me.vs), Ne++;
-       return Ne
+     function Jp(EE) {
+       return {
+         backgroundImage: `url(${EE})`,
+         backgroundSize: `${op} ${op}`,
+         backgroundRepeat: "repeat",
+         imageRendering: "pixelated"
+       }
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1518-L1538` → after: `L2599-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2599-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2599-L2615) · [Before (L1518-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1518-L1538)

```diff
-     function eN(ee, Pe, Ne, Me, qe) {
-       var ye, Ye, te, le, se, Qe, xe, Re, Le, me, he;
-       let ue = null,
-         He = qe;
-       "boolean" == typeof Me ? (He = Me, ue = null) : void 0 !== Me && (ue = Me);
-       let Xe = ee.children(Pe),
-         de = ee.node(Pe),
-         Ve = de ? de.borderLeft : void 0,
-         Fe = de ? de.borderRight : void 0,
-         Se = {};
-       Ve && (Xe = Xe.filter((ee => ee !== Ve && ee !== Fe)));
-       let Ze = function(ee) {
-         return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Pe => {
-           let Ne = ee.inEdges(Pe);
-           if (!Ne || !Ne.length) return {
-             v: Pe
- ... (5 more removed lines; see GitHub link above)
+     function Tp(EE) {
+       return {
+         ...(() => {
+           switch (EE) {
+             case "sky":
+               return {
+                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+               };
+             case "grass":
+               return Jp(Lp);
+             case "stone":
+               return Jp(Mp);
+             case "sand":
+               return Jp(ep);
+             case "snow":
+               return Jp(Ap);
+ ... (1 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1540-L1541` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2617) · [Before (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1540-L1541)

```diff
-                 sum: Pe.sum + Me.weight * qe.order,
-                 weight: Pe.weight + Me.weight
+                 backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1553-L1608` → after: `L2620-L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2620-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2620-L2622) · [Before (L1553-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1553-L1608)

```diff
-         }))
-       }(ee, Xe);
-       Ze.forEach((Pe => {
-         if (ee.children(Pe.v).length) {
-           let {
-             result: Me
-           } = eN(ee, Pe.v, Ne, ue, He);
-           Se[Pe.v] = Me, Object.hasOwn(Me, "barycenter") && function(ee, Pe) {
-             void 0 !== ee.barycenter ? (ee.barycenter = (ee.barycenter * ee.weight + Pe.barycenter * Pe.weight) / (ee.weight + Pe.weight), ee.weight += Pe.weight) : (ee.barycenter = Pe.barycenter, ee.weight = Pe.weight)
-           }(Pe, Me)
-         }
-       }));
-       let je = cP(Ze, Ne);
-       ! function(ee, Pe) {
-         ee.forEach((ee => {
-           ee.vs = ee.vs.flatMap((ee => Pe[ee] ? Pe[ee].vs : ee))
- ... (40 more removed lines; see GitHub link above)
+         })(),
+         backgroundPosition: "center"
+       }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1611-L1641` → after: `L2625-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2625-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2625-L2632) · [Before (L1611-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1611-L1641)

```diff
-     function PN(ee, Pe, Ne, Me) {
-       Me || (Me = ee.nodes());
-       let qe = function(ee) {
-           let Pe;
-           for (; ee.hasNode(Pe = be("_root")););
-           return Pe
-         }(ee),
-         ye = new oe({
-           compound: !0
-         }).setGraph({
-           root: qe
-         }).setDefaultNodeLabel((Pe => ee.node(Pe)));
-       return Me.forEach((Me => {
-         let Ye = ee.node(Me),
-           te = ee.parent(Me);
-         if (Ye.rank === Pe || Ye.minRank <= Pe && Pe <= Ye.maxRank) {
- ... (15 more removed lines; see GitHub link above)
+     function yp(EE) {
+       return Object.freeze({
+         ...Op.c,
+         style: "shapes",
+         outline: 1,
+         lines: !1,
+         ...EE
+       })
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1645-L1660` → after: `L2705-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2705-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2705-L2726) · [Before (L1645-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1645-L1660)

```diff
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof Pe.customOrder) return void Pe.customOrder(ee, NN);
-       let Me = ie(ee),
-         qe = MN(ee, eP(1, Me + 1), "inEdges"),
-         ye = MN(ee, eP(Me - 1, -1, -1), "outEdges"),
-         Ye = IP(ee, Ne);
-       if (yN(ee, Ye), Pe.disableOptimalOrderHeuristic) return;
-       let te, le = Number.POSITIVE_INFINITY,
-         se = Pe.constraints || [];
-       for (let Qe = 0, xe = 0; xe < 4; ++Qe, ++xe) {
-         qN(Qe % 2 ? qe : ye, Qe % 4 >= 2, se, Ne), Ye = Be(ee);
-         let Pe = iP(ee, Ye);
-         Pe < le ? (xe = 0, te = Object.assign({}, Ye), le = Pe) : Pe === le && (te = structuredClone(Ye))
-       }
-       yN(ee, te)
+       let {
+         label: mE,
+         selected: XE,
+         onClick: uE,
+         className: OE,
+         style: pE,
+         children: lE
+       } = EE;
+       return (0, DX.jsx)("button", {
+         type: "button",
+         role: "radio",
+         "aria-checked": XE,
+         title: mE,
+         "aria-label": mE,
+         "data-pad-focusable": !0,
+         className: Iu()("CrosshairBackdropSwatch", OE, {
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1663-L1675` → after: `L2729-L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2729-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2729-L2758) · [Before (L1663-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1663-L1675)

```diff
-     function MN(ee, Pe, Ne) {
-       let Me = new Map,
-         qe = (ee, Pe) => {
-           Me.has(ee) || Me.set(ee, []), Me.get(ee).push(Pe)
-         };
-       for (let ye of ee.nodes()) {
-         let Pe = ee.node(ye);
-         if ("number" == typeof Pe.rank && qe(Pe.rank, ye), "number" == typeof Pe.minRank && "number" == typeof Pe.maxRank)
-           for (let ee = Pe.minRank; ee <= Pe.maxRank; ee++) ee !== Pe.rank && qe(ee, ye)
-       }
-       return Pe.map((function(Pe) {
-         return PN(ee, Pe, Ne, Me.get(Pe) || [])
-       }))
+     function zp(EE) {
+       let {
+         backdrop: mE,
+         onChange: XE,
+         game: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, qE.F)();
+       return (0, DX.jsxs)("div", {
+         className: "CrosshairBackdrops",
+         role: "radiogroup",
+         "aria-label": OE("crosshairSettings:background"),
+         children: [uE && (0, DX.jsx)(jp, {
+           label: OE("crosshairSettings:bg_game"),
+           selected: uE.selected,
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1678-L1699` → after: `L2761-L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2761-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2761-L2811) · [Before (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1678-L1699)

```diff
-     function qN(ee, Pe, Ne, Me) {
-       let qe = !0,
-         ye = new oe;
-       ee.forEach((function(ee) {
-         Ne.forEach((ee => ye.setEdge(ee.left, ee.right)));
-         let Ye = ee.graph().root,
-           {
-             result: te,
-             usedBias: le
-           } = eN(ee, Ye, ye, Me, qe);
-         Pe && le && (qe = !qe), te.vs.forEach(((Pe, Ne) => ee.node(Pe).order = Ne)),
-           function(ee, Pe, Ne) {
-             let Me, qe = {};
-             Ne.forEach((Ne => {
-               let ye, Ye, te = ee.parent(Ne);
-               for (; te;) {
- ... (6 more removed lines; see GitHub link above)
+     function Qp(EE) {
+       let {
+         settings: mE,
+         touch: XE,
+         backdrop: uE,
+         onChange: OE
+       } = EE;
+       const {
+         t: pE
+       } = (0, qE.F)(), lE = function(EE) {
+         var mE;
+         return null !== (mE = bp.find((mE => (0, Op.m)(mE.settings, EE, Hp)))) && void 0 !== mE ? mE : null
+       }(mE);
+       return (0, DX.jsx)("div", {
+         className: "CrosshairPresets",
+         role: "radiogroup",
+ ... (35 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1703-L1709` → after: `L2816-L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2816-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2816-L2850) · [Before (L1703-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1703-L1709)

```diff
-       Object.values(Pe).forEach((Pe => Pe.forEach(((Pe, Ne) => ee.node(Pe).order = Ne))))
-     }
- 
-     function YN(ee, Pe, Ne) {
-       if (Pe > Ne) {
-         let ee = Pe;
-         Pe = Ne, Ne = ee
+       const [XE, OE] = (0, uE.useState)(!1), pE = () => {
+         OE(!1)
+       }, [lE, UE] = (0, uE.useState)(!1), DE = (0, uE.useRef)({
+         growOnClick: EE.growOnClick,
+         forGuns: EE.forGuns
+       });
+       (0, uE.useEffect)((() => {
+         const mE = DE.current;
+         DE.current = {
+           growOnClick: EE.growOnClick,
+           forGuns: EE.forGuns
+         }, (EE.growOnClick && !mE.growOnClick || EE.forGuns && !mE.forGuns) && UE(!0)
+       }), [EE.growOnClick, EE.forGuns]), (0, uE.useEffect)((() => {
+         if (!lE) return;
+         const EE = setTimeout((() => {
+           UE(!1)
+ ... (19 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1715-L1721` → after: `L2854-L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2854-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2854-L2880) · [Before (L1715-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1715-L1721)

```diff
-     function tN(ee, Pe, Ne) {
-       if (Pe > Ne) {
-         let ee = Pe;
-         Pe = Ne, Ne = ee
-       }
-       let Me = ee[Pe];
-       return void 0 !== Me && Object.hasOwn(Me, Ne)
+     function sp(EE) {
+       let {
+         settings: mE,
+         touch: XE,
+         backdrop: uE,
+         className: OE,
+         children: pE,
+         label: lE
+       } = EE;
+       const UE = ip(mE, ".CrosshairStageControls");
+       return (0, DX.jsxs)(Lu.e, {
+         level: 2,
+         className: Iu()("CrosshairStage", OE),
+         style: Tp(uE),
+         ...UE.handlers,
+         children: [(0, DX.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1724-L1747` → after: `L2884-L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2884-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2884-L2962) · [Before (L1724-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1724-L1747)

```diff
-     function lN(ee, Pe, Ne, Me) {
-       let qe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         ye = {},
-         Ye = function(ee, Pe, Ne, Me) {
-           let qe = new oe,
-             ye = ee.graph(),
-             Ye = function(ee, Pe, Ne) {
-               return (Me, qe, ye) => {
-                 let Ye, te = Me.node(qe),
-                   le = Me.node(ye),
-                   se = 0;
-                 if (se += te.width / 2, Object.hasOwn(te, "labelpos")) switch (te.labelpos.toLowerCase()) {
-                   case "l":
-                     Ye = -te.width / 2;
-                     break;
-                   case "r":
- ... (8 more removed lines; see GitHub link above)
+     function Bp(EE) {
+       let {
+         settings: mE,
+         touch: XE,
+         backdrop: pE,
+         onBackdrop: lE,
+         inGame: UE,
+         onChange: DE,
+         onClose: CE
+       } = EE;
+       const {
+         t: IE
+       } = (0, qE.F)(), cE = (0, uE.useRef)(null);
+       (0, cp.q)("popup", cE, CE),
+       function(EE) {
+         const mE = (0, uE.useRef)(EE);
+ ... (63 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1749-L1762` → after: `L2964-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2964-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L2964-L3018) · [Before (L1749-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1749-L1762)

```diff
-                 return Ye && (se += Ne ? Ye : -Ye), se
-               }
-             }(ye.nodesep, ye.edgesep, Me);
-           return Pe.forEach((Pe => {
-             let Me;
-             Pe.forEach((Pe => {
-               let ye = Ne[Pe];
-               if (void 0 !== ye) {
-                 if (qe.setNode(ye), void 0 !== Me) {
-                   let te = Ne[Me];
-                   if (void 0 !== te) {
-                     let Ne = qe.edge(te, ye);
-                     qe.setEdge(te, ye, Math.max(Ye(ee, Pe, Me), Ne || 0))
-                   }
+               } : void 0
+             }), (0, DX.jsx)(mX.V, {
+               className: "CrosshairPanelToggle",
+               ariaLabel: IE(JE ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
+               onClick: () => {
+                 TE(!JE)
+               },
+               children: (0, DX.jsx)(XX.d, {
+                 name: JE ? "caret-up" : "pen"
+               })
+             }), (0, DX.jsx)(mX.f, {
+               className: "CrosshairFullScreenDone",
+               onClick: CE,
+               padDefaultFocus: !0,
+               children: IE("crosshairSettings:done")
+             })]
+ ... (39 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1764-L1769` → after: `L3020-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3020-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3020-L3056) · [Before (L1764-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1764-L1769)

```diff
-                 Me = Pe
-               }
-             }))
-           })), qe
-         }(ee, Pe, Ne, qe),
-         te = qe ? "borderLeft" : "borderRight";
+               })
+             },
+             children: [(0, DX.jsx)(XX.d, {
+               name: lE ? "check" : "copy"
+             }), " ", OE(lE ? "general:copied" : "crosshairSettings:copy")]
+           }), (0, DX.jsx)(OX.e, {
+             className: "CrosshairPaste",
+             domRef: IE,
+             ariaLabel: OE("crosshairSettings:paste"),
+             placeholderText: OE("crosshairSettings:paste"),
+             onValueChange: EE => {
+               const mE = (0, Kp.h)(EE);
+               eE(!mE && EE.trim().length >= Kp.d), mE && (XE(mE), IE.current.value = "", LE())
+             }
+           })]
+         }), DE && (0, DX.jsx)("input", {
+ ... (21 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1771-L1779` → after: `L3058-L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3058-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3058-L3118) · [Before (L1771-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1771-L1779)

```diff
-       function le(ee, Pe) {
-         let Ne = Ye.nodes().slice(),
-           Me = {},
-           qe = Ne.pop();
-         for (; qe;) {
-           if (Me[qe]) ee(qe);
-           else {
-             Me[qe] = !0, Ne.push(qe);
-             for (let ee of Pe(qe)) Ne.push(ee)
+     function Np() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         isTouchScreen: mE,
+         gameState: XE,
+         clientEscMenuOptions: OE
+       } = (0, LE.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), pE = (0, Wp.k)(), [lE, UE] = (0, uE.useState)(xp), DE = EE => {
+         xp = EE, UE(EE)
+       }, [CE, IE] = (0, uE.useState)(!1);
+       return (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner CrosshairCategory",
+         children: [(0, DX.jsx)("div", {
+           className: "CrosshairPreviewSticky",
+           children: (0, DX.jsx)(sp, {
+             className: "CrosshairPreviewStage",
+ ... (45 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1781-L1782` → after: `L3120-L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3120-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3120-L3152) · [Before (L1781-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1781-L1782)

```diff
-           qe = Ne.pop()
-         }
+         })]
+       })
+     }
+     var Fp = XE(12757),
+       wp = XE(8077),
+       Gp = XE(38798),
+       vp = XE(6635),
+       np = XE(2603),
+       Vp = XE(38801),
+       Yp = XE(12875),
+       kp = XE(1151);
+     const rp = (0, uE.memo)((function() {
+       const {
+         clientEscMenuOptions: EE
+       } = (0, LE.m)(["clientEscMenuOptions"]), {
+         recording: mE,
+ ... (17 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1784-L1810` → after: `L3154-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3154-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3154-L3295) · [Before (L1784-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1784-L1810)

```diff
-       return le((function(ee) {
-         let Pe = Ye.inEdges(ee);
-         ye[ee] = Pe ? Pe.reduce(((ee, Pe) => {
-           var Ne;
-           let Me = null != (Ne = ye[Pe.v]) ? Ne : 0,
-             qe = Ye.edge(Pe);
-           return Math.max(ee, Me + (void 0 !== qe ? qe : 0))
-         }), 0) : 0
-       }), (function(ee) {
-         return Ye.predecessors(ee) || []
-       })), le((function(Pe) {
-         let Ne = Ye.outEdges(Pe),
-           Me = Number.POSITIVE_INFINITY;
-         Ne && (Me = Ne.reduce(((ee, Pe) => {
-           let Ne = ye[Pe.w],
-             Me = Ye.edge(Pe);
- ... (11 more removed lines; see GitHub link above)
+       return (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner ReplayViewerCategory",
+         children: [(0, DX.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, DX.jsx)("div", {
+             className: "ReplayViewerCategoryRecordingRow",
+             children: mE ? (0, DX.jsxs)(DX.Fragment, {
+               children: [(0, DX.jsxs)(mX.P, {
+                 className: "ReplayViewerCategoryButton",
+                 onClick: oE,
+                 disabled: !eE,
+                 children: [(0, DX.jsx)("span", {
+                   children: "Stop Recording"
+                 }), (0, DX.jsx)(np.c, {
+                   noaAction: "recordGame"
+                 })]
+ ... (126 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1814-L1967` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3299) · [Before (L1814-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1814-L1967)

```diff
-       let Ne, Me = Be(ee),
-         qe = Object.assign(function(ee, Pe) {
-           let Ne = {};
-           return Pe.length && Pe.reduce((function(Pe, Me) {
-             let qe = 0,
-               ye = 0,
-               Ye = Pe.length,
-               te = Me[Me.length - 1];
-             return Me.forEach(((Pe, le) => {
-               let se = function(ee, Pe) {
-                   if (ee.node(Pe).dummy) {
-                     let Ne = ee.predecessors(Pe);
-                     if (Ne) return Ne.find((Pe => ee.node(Pe).dummy))
-                   }
-                 }(ee, Pe),
-                 Qe = se ? ee.node(se).order : Ye;
- ... (138 more removed lines; see GitHub link above)
+       return EE.kind === mE.kind && EE.categories.bug === mE.categories.bug && EE.categories.feedback === mE.categories.feedback && EE.severities.bug === mE.severities.bug && EE.severities.feedback === mE.severities.feedback && EE.text === mE.text && EE.game === mE.game
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1970-L1977` → after: `L3302-L3308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3302-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3302-L3308) · [Before (L1970-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1970-L1977)

```diff
-     function QN(ee, Pe, Ne) {
-       var Me;
-       if (!Ne) return !1;
-       let qe = null == (Me = Pe.node(ee)) ? void 0 : Me.edgeObj;
-       if (!qe || Pe.node(ee).edgeLabel.reversed) return !1;
-       let ye = Ne.indexOf(null == qe ? void 0 : qe.v),
-         Ye = Ne.indexOf(null == qe ? void 0 : qe.w);
-       return -1 !== ye && -1 !== Ye && ye === (Ye + 1) % Ne.length || ye === (Ye - 1) % Ne.length
+     function ul() {
+       const EE = ml();
+       return null !== EE && null !== tp && EE !== tp && pl(), {
+         opened: ap,
+         owner: null !== EE && void 0 !== EE ? EE : tp,
+         confirmedSends: El
+       }
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1981-L2001` → after: `L3312-L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3312-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3312-L3323) · [Before (L1981-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L1981-L2001)

```diff
-       (function(ee) {
-         let Pe = Be(ee),
-           Ne = ee.graph(),
-           Me = Ne.ranksep,
-           qe = Ne.rankalign,
-           ye = 0;
-         Pe.forEach((Pe => {
-           let Ne = Pe.reduce(((Pe, Ne) => {
-             var Me;
-             let qe = null != (Me = ee.node(Ne).height) ? Me : 0;
-             return Pe > qe ? Pe : qe
-           }), 0);
-           Pe.forEach((Pe => {
-             let Me = ee.node(Pe);
-             Me.y = "top" === qe ? ye + Me.height / 2 : "bottom" === qe ? ye + Ne - Me.height / 2 : ye + Ne / 2
-           })), ye += Ne + Me
- ... (5 more removed lines; see GitHub link above)
+       ap = function(EE) {
+         let {
+           categories: mE,
+           text: XE,
+           game: uE
+         } = EE;
+         return null === mE.bug && null === mE.feedback && "" === XE && "" === uE
+       }(EE) ? dp : EE, tp = null !== mE && void 0 !== mE ? mE : ml()
+     }
+ 
+     function pl() {
+       ap = dp, tp = null
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2003` → after: `L3325-L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3325-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3325-L3374) · [Before (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2003)

```diff
-     var RN = new WeakMap;
+     const ll = {
+         bug: "feedback:kindBug",
+         feedback: "feedback:kindFeedback"
+       },
+       Ul = {
+         performance: "feedback:bugPerformance",
+         connection: "feedback:bugConnection",
+         gameplay: "feedback:bugGameplay",
+         controls: "feedback:bugControls",
+         graphics: "feedback:bugGraphics",
+         ui: "feedback:bugUi",
+         audio: "feedback:bugAudio",
+         account: "feedback:bugAccount",
+         shop: "feedback:bugShop",
+         worlds: "feedback:bugWorlds",
+         social: "feedback:bugSocial",
+ ... (34 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2006` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3377) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2006)

```diff
-       return hN(ee, ce, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ee
+       return EE.contentTypes.some((EE => EE.startsWith("video/")))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2009-L2014` → after: `L3380-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3380-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3380-L3384) · [Before (L2009-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2009-L2014)

```diff
-     function mN(ee, Pe, Ne) {
-       let Me = Pe;
-       for (; void 0 !== Me;) {
-         let Pe = ee.parent(Me);
-         if (Pe === Ne) return Me;
-         Me = Pe
+     function el(EE) {
+       return {
+         min: String(EE.minTextLength),
+         max: String(EE.maxFiles),
+         size: String(Math.floor(EE.maxFileBytes / Ll))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2018` → after: `L3398-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3398-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3398-L3411) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2018)

```diff
-     function hN(ee, Pe, Ne) {
+     function Pl(EE, mE) {
+       return "attachmentTypeNotAllowed" !== EE || Ml(mE) ? Al[EE] : "feedback:fileTypeImages"
+     }
+     var ol = XE(6125);
+     const Jl = {
+       png: "image/png",
+       jpg: "image/jpeg",
+       jpeg: "image/jpeg",
+       webp: "image/webp",
+       mp4: "video/mp4",
+       webm: "video/webm"
+     };
+ 
+     function Tl(EE) {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2020-L2039` → after: `L3413-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3413-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3413-L3976) · [Before (L2020-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2020-L2039)

```diff
-       let qe = ee.nodes().filter((Pe => ee.children(Pe).length)),
-         ye = {};
-       qe.forEach((Me => {
-         let qe = ee.node(Me);
-         if (qe && qe.rankdir) {
-           let Ye = new oe({
-             multigraph: !0,
-             compound: !0
-           });
-           Ye.setGraph({
-             rankdir: qe.rankdir
-           });
-           let te = ee.children(Me);
-           te.forEach((Pe => {
-             let Ne = {
-               ...ee.node(Pe)
- ... (4 more removed lines; see GitHub link above)
+       const XE = null === (mE = /\.([a-z0-9]+)$/i.exec(EE.name)) || void 0 === mE ? void 0 : mE[1].toLowerCase(),
+         uE = "" === EE.type && void 0 !== XE ? Jl[XE] : void 0;
+       return void 0 === uE ? EE : new File([EE], EE.name, {
+         type: uE,
+         lastModified: EE.lastModified
+       })
+     }
+ 
+     function yl(EE, mE) {
+       return EE.contentTypes.some((EE => EE === mE))
+     }
+ 
+     function bl(EE) {
+       let {
+         files: mE,
+         onChange: XE,
+ ... (548 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2041-L2048` → after: `L3978-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L3978-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L3978-L3998) · [Before (L2041-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2041-L2048)

```diff
-           let le = new Set;
-           ee.edges().forEach((Pe => {
-             let Ne = mN(ee, Pe.v, Me),
-               qe = mN(ee, Pe.w, Me);
-             if (Ne && qe && Ne !== qe) {
-               let Me = `${Ne}\0${qe}`;
-               le.has(Me) || (le.add(Me), Ye.setEdge(Ne, qe, {
-                 ...ee.edge(Pe)
+         const lm = null !== iE && void 0 !== iE ? iE : QE;
+         (0, uE.useEffect)((() => {
+           if (mE && null !== lm) return function(EE) {
+             if (WE) return () => {};
+             let mE = null,
+               XE = null;
+             const uE = () => {
+                 var EE;
+                 null !== XE && (clearTimeout(XE), XE = null), null === (EE = mE) || void 0 === EE || EE.disconnect(), mE = null
+               },
+               OE = () => {
+                 const mE = wE(EE);
+                 null !== mE && (WE = !0, uE(), (0, KE.reportAnalyticsClick)({
+                   id: "settings.unknown_tab_seen",
+                   value: VE(window.location.hostname, nE(mE))
+                 }))
+ ... (5 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2051-L2069` → after: `L4029-L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4029-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4029-L4206) · [Before (L2051-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2051-L2069)

```diff
-           })), hN(Ye, Pe, Ne);
-           let se = zN(Ye);
-           uN(se, Pe, Ne, null), HN(Ye, se);
-           let Qe = 1 / 0,
-             xe = 1 / 0,
-             Re = -1 / 0,
-             Le = -1 / 0;
-           Ye.nodes().forEach((ee => {
-             if (ee === Me) return;
-             let Pe = Ye.node(ee);
-             Pe && "number" == typeof Pe.x && "number" == typeof Pe.y && "number" == typeof Pe.width && "number" == typeof Pe.height && (Qe = Math.min(Qe, Pe.x - Pe.width / 2), Re = Math.max(Re, Pe.x + Pe.width / 2), xe = Math.min(xe, Pe.y - Pe.height / 2), Le = Math.max(Le, Pe.y  … [truncated]
-           })), (!isFinite(Qe) || !isFinite(xe) || !isFinite(Re) || !isFinite(Le)) && (Qe = xe = 0, Re = Le = 0);
-           let me = Re - Qe,
-             he = Le - xe;
-           ye[Me] = {
-             minX: Qe,
- ... (3 more removed lines; see GitHub link above)
+           }), []),
+           Im = (0, uE.useCallback)((async EE => {
+             Nl.set(gE, EE);
+             const mE = ++FE.current;
+             EE !== mm && await Cm(), mE === FE.current && NE((mE => ({
+               tab: EE,
+               seq: mE.seq + 1
+             })))
+           }), [gE, mm, Cm]);
+         return (0, uE.useEffect)((() => {
+           if (null !== OE) {
+             if (LE.e.set({
+                 openSettingsCategory: null
+               }), ZE.current === OE) return ZE.current = null, void Nl.set(gE, OE);
+             Im(OE)
+           }
+ ... (162 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2071-L2074` → after: `L4208-L4241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4208-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4208-L4241) · [Before (L2071-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2071-L2074)

```diff
-             height: he,
-             offsetX: Qe,
-             offsetY: xe
-           }, qe._dagreClusterSubgraph = Ye
+             height: EE
+           },
+           alt: uE,
+           draggable: !1
+         })
+       }
+       var lE, UE, DE;
+       if ((0, lU.f)(uE)) return XE ? (0, DX.jsx)("div", {
+         className: "ShopBlock",
+         style: {
+           minWidth: `${XE.width}rem`,
+           height: "0",
+           minHeight: `${XE.height}rem`
+         },
+         children: (0, DX.jsx)(lU.e, {
+           itemName: uE,
+ ... (18 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2077-L2091` → after: `L4324-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4324-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4324-L4538) · [Before (L2077-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2077-L2091)

```diff
-       let Ye = [],
-         te = new Map;
-       qe.forEach((Pe => {
-         let Ne = ee.node(Pe);
-         Ne && Ne.rankdir && ye[Pe] && te.set(Pe, (ee.children(Pe) || []).filter((ee => ee !== Pe)))
-       }));
-       let le = new Set([...te.values()].flat()),
-         se = new Map;
-       te.forEach(((Pe, Ne) => {
-         le.has(Ne) || se.set(Ne, (Pe => {
-           let Ne = [],
-             Me = (ee.children(Pe) || []).filter((ee => ee !== Pe));
-           for (; Me.length > 0;) {
-             let Pe = Me.shift();
-             Ne.push(Pe), (ee.children(Pe) || []).filter((ee => ee !== Pe)).forEach((ee => Me.push(ee)))
+ 
+     function hU(EE) {
+       let {
+         enchant: mE
+       } = EE;
+       const XE = mE ? (0, uU.j)(mE.enchantments) : [];
+       return 0 === XE.length ? null : (0, DX.jsx)("small", {
+         className: "SmpEnchantments",
+         children: XE.map((EE => {
+           let [XE, uE] = EE;
+           return (0, DX.jsxs)("span", {
+             children: [(0, DX.jsx)(cU.c, {
+               text: [{
+                 icon: (0, uU.d)(XE, null === mE || void 0 === mE ? void 0 : mE.enchantmentData)
+               }]
+             }), (0, uU.g)(XE, uE)]
+ ... (199 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2093-L2100` → after: `L4540-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4540-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4540-L4628) · [Before (L2093-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2093-L2100)

```diff
-           return Ne
-         })(Ne))
-       }));
-       let Qe = new Set([...se.values()].flat()),
-         xe = ee => {
-           for (let [Pe, Ne] of se)
-             if (Ne.includes(ee)) return Pe;
-           return ee
+         }), ME(1)]
+       })
+     }
+ 
+     function KU(EE) {
+       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, EE))) - 1))
+     }
+     var gU = XE(38848),
+       WU = XE(787);
+     const xU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
+     WU.z, jX.oc.length;
+     new Map;
+     var NU = XE(6334);
+ 
+     function FU(EE, mE) {
+       var XE;
+ ... (73 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2103-L2106` → after: `L4631-L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4631-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4631-L4635) · [Before (L2103-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2103-L2106)

```diff
-       ee.edges().forEach((Pe => {
-         (Qe.has(Pe.v) || Qe.has(Pe.w)) && Re.push({
-           edge: Pe,
-           label: ee.edge(Pe)
+       for (const UE of EE) {
+         const EE = [uE(UE.lowerLabel), uE(UE.lowerName)].filter((EE => -1 !== EE));
+         EE.length && OE.push({
+           item: UE,
+           rank: Math.min(...EE)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2108-L2141` → after: `L4637-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4637-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4637-L4675) · [Before (L2108-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2108-L2141)

```diff
-       }));
-       let Le = new Map;
-       Qe.forEach((Pe => {
-         let Ne = ee.parent(Pe);
-         Le.set(Pe, "string" == typeof Ne ? Ne : void 0)
-       })), se.forEach(((Pe, Ne) => {
-         let Me = ee.node(Ne),
-           qe = [];
-         Pe.forEach((Pe => {
-           let Ne = ee.node(Pe);
-           Ne && (qe.push({
-             id: Pe,
-             node: Ne,
-             parent: Le.get(Pe)
-           }), ee.removeNode(Pe))
-         }));
- ... (18 more removed lines; see GitHub link above)
+       }
+       if (OE.length > 0) return OE.sort(((EE, mE) => EE.rank - mE.rank)).map((EE => EE.item));
+       const pE = [...XE],
+         lE = EE => {
+           let mE = 0;
+           for (const XE of pE) {
+             if (mE = EE.indexOf(XE, mE), -1 === mE) return !1;
+             mE++
+           }
+           return !0
+         };
+       return EE.filter((EE => lE(EE.lowerLabel) || lE(EE.lowerName)))
+     }
+ 
+     function ZU(EE, mE) {
+       var XE;
+ ... (23 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2143-L2162` → after: `L4677-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4677-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4677-L4695) · [Before (L2143-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2143-L2162)

```diff
-           edge: Ne,
-           label: Me
-         } = Pe, qe = xe(Ne.v), ye = xe(Ne.w);
-         if (qe !== ye && ee.hasNode(qe) && ee.hasNode(ye)) {
-           let Pe = `${qe}\0${ye}`;
-           me.has(Pe) || (me.add(Pe), ee.setEdge(qe, ye, {
-             ...Me,
-             width: 0,
-             height: 0
-           }))
-         }
-       }));
-       let he = zN(ee),
-         ue = uN(he, Pe, Ne, null != (Me = RN.get(ee)) ? Me : null);
-       RN.set(ee, ue), HN(ee, he), me.forEach((Pe => {
-         let Ne = Pe.indexOf("\0"),
- ... (4 more removed lines; see GitHub link above)
+           name: mE,
+           label: XE,
+           onPick: uE
+         } = EE;
+         return (0, DX.jsxs)(QU, {
+           className: "SmpCatalogueTile",
+           title: XE,
+           onClick: () => {
+             uE(mE)
+           },
+           children: [(0, DX.jsx)(HU, {
+             item: mE,
+             size: "big"
+           }), (0, DX.jsx)("span", {
+             children: XE
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2164-L2168` → after: `L4697-L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4697-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4697-L4699) · [Before (L2164-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2164-L2168)

```diff
-           clusterId: Ne,
-           subgraph: Me,
-           bounds: qe,
-           removedNodes: ye,
-           removedEdges: Ye
+           items: mE,
+           query: XE,
+           onPick: OE
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2170-L2176` → after: `L4701-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4701-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L4701-L5384) · [Before (L2170-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2170-L2176)

```diff
-         var te, le;
-         let se = ee.node(Ne),
-           Qe = null != (te = null == se ? void 0 : se.x) ? te : 0,
-           xe = null != (le = null == se ? void 0 : se.y) ? le : 0,
-           Re = (qe.minX + qe.maxX) / 2,
-           Le = (qe.oP + qe.gP) / 2;
-         ye.forEach((Pe => {
+         const {
+           t: pE
+         } = (0, qE.F)(), [lE, UE] = (0, uE.useState)(new Set), DE = (0, uE.useMemo)((() => function(EE) {
+           const mE = new Map;
+           for (const XE of EE) {
+             let EE = mE.get(XE.category);
+             EE || (EE = [], mE.set(XE.category, EE)), EE.push(XE)
+           }
+           return [...xU, "other"].filter((EE => mE.has(EE))).map((EE => ({
+             category: EE,
+             items: mE.get(EE)
+           })))
+         }(mE)), [mE]), CE = (0, uE.useMemo)((() => rU(mE, XE).slice(0, 60)), [mE, XE]);
+         return XE.trim() ? 0 === CE.length ? (0, DX.jsx)(iU, {
+           title: pE("smpShop:noItemsFound", {
+             query: XE.trim()
+ ... (668 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2178-L2180` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L5386) · [Before (L2178-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2178-L2180)

```diff
-             id: Ne,
-             node: Me,
-             parent: qe
+             item: XE
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2182-L2183` → after: `L5388-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5388-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L5388-L5453) · [Before (L2182-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2182-L2183)

```diff
-           ee.setNode(Ne, Me), void 0 !== qe && ee.setParent(Ne, qe)
-         })), Ye.forEach((Pe => {
+           return EE.has(XE)
+         }))
+       }), [XE.shopInfo, IE.catalogue]);
+       return (0, DX.jsx)(DD, {
+         browser: IE,
+         className: "SmpMarketTab",
+         recentLabel: mE("smpShop:recentlyListed"),
+         action: (0, DX.jsx)(mX.r, {
+           className: "SmpSellButton",
+           onClick: () => {
+             AE((EE => !EE))
+           },
+           children: mE("smpShop:sell")
+         }),
+         above: eE && (0, DX.jsxs)(DX.Fragment, {
+           children: [(0, DX.jsx)(AD, {
+ ... (50 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2185-L2186` → after: `L5455-L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5455-L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L5455-L5457) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2185-L2186)

```diff
-             edge: Ne,
-             label: Me
+             key: DE,
+             item: qE,
+             meta: CE
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2188-L2212` → after: `L5459-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5459-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L5459-L5917) · [Before (L2188-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2188-L2212)

```diff
-           ee.setEdge(Ne, Me)
-         })), Me.nodes().forEach((Pe => {
-           if (Pe === Ne) return;
-           let qe = Me.node(Pe),
-             ye = ee.node(Pe);
-           ye && qe && "number" == typeof qe.x && "number" == typeof qe.y && (ye.x = Qe + (qe.x - Re), ye.y = xe + (qe.y - Le))
-         })), delete se._dagreClusterSubgraph
-       })), qe.forEach((Pe => {
-         var Ne, Me;
-         let qe = ee.node(Pe),
-           Ye = ye[Pe];
-         if (qe && qe.rankdir && qe._dagreClusterSubgraph && Ye) {
-           let ye = qe._dagreClusterSubgraph,
-             te = null != (Ne = qe.x) ? Ne : 0,
-             le = null != (Me = qe.y) ? Me : 0,
-             se = (Ye.minX + Ye.maxX) / 2,
- ... (9 more removed lines; see GitHub link above)
+           const IE = null !== (mE = pE[DE]) && void 0 !== mE ? mE : 1;
+           return (0, DX.jsxs)(zU, {
+             className: "SmpRow",
+             children: [(0, DX.jsx)(HU, {
+               item: CE.item,
+               amount: CE.quantity,
+               tier: null !== (uE = null === (UE = qE.enchant) || void 0 === UE ? void 0 : UE.tier) && void 0 !== uE ? uE : null
+             }), (0, DX.jsxs)("div", {
+               className: "SmpRowText",
+               children: [(0, DX.jsx)("b", {
+                 children: (0, DX.jsx)(cU.c, {
+                   text: qE.customTitle
+                 })
+               }), (0, DX.jsx)(hU, {
+                 enchant: qE.enchant
+               })]
+ ... (443 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2214` → after: `L5919-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L5919-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L5919-L6084) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2214)

```diff
-           })), delete qe._dagreClusterSubgraph
+           }, EE.key)))
+         }) : DE ? (0, DX.jsx)(sU, {
+           entry: DE
+         }) : (0, DX.jsx)(SU, {
+           count: 3
+         })
+       })
+     }
+ 
+     function RD() {
+       var EE;
+       const {
+         t: mE
+       } = (0, qE.F)(), XE = ED(), uE = wU(null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, "myOrder");
+       return 0 === uE.length ? (0, DX.jsx)("div", {
+         className: "SmpScreen",
+ ... (150 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2220-L2282` → after: `L15620-L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15620-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15620-L15626) · [Before (L2220-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2220-L2282)

```diff
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var qe, ye;
-       let Ye = !1 !== (null == Ne ? void 0 : Ne.useDynamic),
-         te = Ye && null != (qe = null == Me ? void 0 : Me.graph) ? qe : null,
-         le = Ye && null != (ye = null == Me ? void 0 : Me.rawNodes) ? ye : null;
-       Pe("    makeSpaceForEdgeLabels", (() => function(ee) {
-         let Pe = ee.graph();
-         Pe.ranksep /= 2, ee.edges().forEach((Ne => {
-           var Me;
-           let qe = ee.edge(Ne);
-           qe.minlen *= 2, "c" !== (null != (Me = qe.labelpos) ? Me : "r").toLowerCase() && ("TB" === Pe.rankdir || "BT" === Pe.rankdir ? qe.width += qe.labeloffset : qe.height += qe.labeloffset)
-         }))
-       }(ee))), Pe("    removeSelfEdges", (() => function(ee) {
-         ee.edges().forEach((Pe => {
-           if (Pe.v === Pe.w) {
-             let Ne = ee.node(Pe.v);
- ... (47 more removed lines; see GitHub link above)
+       return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
+         level: (0, uE.v)(XE)
+       }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
+     }
+ 
+     function AE(EE) {
+       return EE.chest ? null : pE.map((mE => {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2284-L2334` → after: `L15628-L15642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15628-L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15628-L15642) · [Before (L2284-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2284-L2334)

```diff
-         ee.nodes().forEach((Ne => {
-           let Me = ee.node(Ne);
-           Me.borderTop && (Me.minRank = ee.node(Me.borderTop).rank, Me.maxRank = ee.node(Me.borderBottom).rank, Pe = Math.max(Pe, Me.maxRank))
-         })), ee.graph().maxRank = Pe
-       }(ee))), Pe("    removeEdgeLabelProxies", (() => function(ee) {
-         ee.nodes().forEach((Pe => {
-           let Ne = ee.node(Pe);
-           if ("edge-proxy" === Ne.dummy) {
-             let Me = Ne;
-             ee.edge(Me.e).labelRank = Ne.rank, ee.removeNode(Pe)
-           }
-         }))
-       }(ee))), Pe("    normalize.run", (() => mP(ee))), Pe("    parentDummyChains", (() => wP(ee))), Pe("    addBorderSegments", (() => oP(ee))), Pe("    order", (() => NN(ee, Ne, le))), Pe("    insertSelfEdges", (() => function(ee) {
-         Be(ee).forEach((Pe => {
-           let Ne = 0;
-           Pe.forEach(((Pe, Me) => {
- ... (35 more removed lines; see GitHub link above)
+         for (const OE of EE.player) {
+           var uE;
+           if ((null === OE || void 0 === OE ? void 0 : OE.name) === mE) XE += null !== (uE = OE.amount) && void 0 !== uE ? uE : 1
+         }
+         return XE
+       })).join(",")
+     }
+ 
+     function PE(EE) {
+       return EE.split(",").map(Number)
+     }
+ 
+     function oE(EE, mE) {
+       const XE = null === mE ? void 0 : PE(mE);
+       return Object.fromEntries(pE.map(((mE, uE) => {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2336-L2448` → after: `L15644-L15649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15644-L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15644-L15649) · [Before (L2336-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2336-L2448)

```diff
-         let Ne = null == (Pe = ee.graph().rankdir) ? void 0 : Pe.toLowerCase();
-         ("lr" === Ne || "rl" === Ne) && rP(ee)
-       }(ee))), Pe("    position", (() => xN(ee, Ne.corePath))), Pe("    positionSelfEdges", (() => function(ee) {
-         ee.nodes().forEach((Pe => {
-           let Ne = ee.node(Pe),
-             Me = ee => "number" == typeof ee && isFinite(ee);
-           if ("selfedge" === Ne.dummy) {
-             let qe = Ne,
-               ye = ee.node(qe.e.v),
-               Ye = Me(null == ye ? void 0 : ye.x) ? ye.x : 0,
-               te = Me(null == ye ? void 0 : ye.y) ? ye.y : 0,
-               le = Me(null == ye ? void 0 : ye.width) ? ye.width : 0,
-               se = Me(null == ye ? void 0 : ye.height) ? ye.height : 0,
-               Qe = Me(Ne.x) ? Ne.x : Ye,
-               xe = Me(Ne.y) ? Ne.y : te,
-               Re = le / 2,
- ... (97 more removed lines; see GitHub link above)
+         const pE = EE[mE],
+           lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.amount) && void 0 !== OE ? OE : 0,
+           UE = null === pE || void 0 === pE ? void 0 : pE.inventoryAmount;
+         return [mE, XE && void 0 !== UE ? Math.max(0, lE + XE[uE] - UE) : lE]
+       })))
+     }
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2450-L2493` → after: `L15651-L15710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15651-L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15651-L15710) · [Before (L2450-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2450-L2493)

```diff
-         function le(ee) {
-           let ye = ee.x,
-             Ye = ee.y,
-             te = ee.width,
-             le = ee.height;
-           Pe = Math.min(Pe, ye - te / 2), Ne = Math.max(Ne, ye + te / 2), Me = Math.min(Me, Ye - le / 2), qe = Math.max(qe, Ye + le / 2)
-         }
-         ee.nodes().forEach((Pe => le(ee.node(Pe)))), ee.edges().forEach((Pe => {
-           let Ne = ee.edge(Pe);
-           Object.hasOwn(Ne, "x") && le(Ne)
-         })), Pe -= Ye, Me -= te, ee.nodes().forEach((Ne => {
-           let qe = ee.node(Ne);
-           qe.x -= Pe, qe.y -= Me
-         })), ee.edges().forEach((Ne => {
-           let qe = ee.edge(Ne);
-           qe.points.forEach((ee => {
- ... (28 more removed lines; see GitHub link above)
+     function JE(EE, mE) {
+       const XE = PE(mE);
+       return pE.every(((mE, uE) => {
+         var OE;
+         return (null === (OE = EE[mE]) || void 0 === OE ? void 0 : OE.inventoryAmount) === XE[uE]
+       }))
+     }
+   },
+   38722: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       return EE && !mE
+     }
+     XE.d(mE, {
+       e: () => uE
+     })
+   },
+ ... (44 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2498-L2514` → after: `L15733-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15733-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15733-L15877) · [Before (L2498-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2498-L2514)

```diff
-       ee.nodes().forEach((Ne => {
-         let Me = ee.node(Ne),
-           qe = Pe.node(Ne);
-         Me && (Me.x = qe.x, Me.y = qe.y, Me.order = qe.order, Me.rank = qe.rank, Pe.children(Ne).length && (Me.width = qe.width, Me.height = qe.height))
-       })), ee.edges().forEach((Ne => {
-         let Me = ee.edge(Ne),
-           qe = Pe.edge(Ne);
-         Me.points = qe.points, Object.hasOwn(qe, "x") && (Me.x = qe.x, Me.y = qe.y)
-       })), ee.graph().width = Pe.graph().width, ee.graph().height = Pe.graph().height
-     }
-     var XN = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
-       dN = {
-         ranksep: 50,
-         edgesep: 20,
-         nodesep: 50,
-         rankdir: "TB",
- ... (1 more removed lines; see GitHub link above)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const uE = 1 === mE ? 1 : 10 ** (mE - 1),
+         pE = String(uE + Math.floor(XE() * (10 ** mE - uE)));
+       return `${EE.slice(0,OE.j-mE)}${pE}`
+     }
+     const PE = [1, 2, 3, 4];
+     async function oE(EE, mE) {
+       const XE = await eE(EE, mE);
+       if ("taken" !== XE.outcome) return XE;
+       for (const uE of PE) {
+         const XE = AE(mE, uE),
+           OE = await eE(EE, XE);
+         if ("taken" !== OE.outcome) return OE
+       }
+       return {
+         outcome: "taken"
+ ... (129 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2519-L2520` → after: `L15880-L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15880-L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15880-L15897) · [Before (L2519-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2519-L2520)

```diff
-         width: 0,
-         height: 0
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
+       }
+   },
+   9835: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+ ... (2 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2522-L2529` → after: `L15899-L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L15899-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L15899-L16040) · [Before (L2522-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2522-L2529)

```diff
-       ZN = ["minlen", "weight", "width", "height", "labeloffset"],
-       jN = {
-         minlen: 1,
-         weight: 1,
-         width: 0,
-         height: 0,
-         labeloffset: 10,
-         labelpos: "r"
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-sanguine-magmasteel": {
+         name: "Triune Flame",
+ ... (126 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2531` → after: `L16042-L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16042-L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16042-L16236) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2531)

```diff
-       KN = ["labelpos"];
+       "skyblock:forged:wood-wood-wood": {
+         name: "Lorenzo's Lesson",
+         lore: "Courage matters more than the blade. This one is mostly courage.",
+         damageMultiplier: 1.06,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       }
+     }
+   },
+   38871: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       e: () => lE
+     });
+     const uE = [{
+       threshold: 10n ** 180n,
+ ... (179 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2534-L2549` → after: `L16239-L16265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16239-L16265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16239-L16265) · [Before (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2534-L2549)

```diff
-       let Pe = new oe({
-           multigraph: !0,
-           compound: !0
-         }),
-         Ne = kN(ee.graph());
-       return Pe.setGraph(Object.assign({}, dN, WN(Ne, XN), PP(Ne, VN))), ee.nodes().forEach((Ne => {
-         let Me = WN(kN(ee.node(Ne)), FN);
-         Object.keys(SN).forEach((ee => {
-           void 0 === Me[ee] && (Me[ee] = SN[ee])
-         })), Pe.setNode(Ne, Me);
-         let qe = ee.parent(Ne);
-         void 0 !== qe && Pe.setParent(Ne, qe)
-       })), ee.edges().forEach((Ne => {
-         let Me = kN(ee.edge(Ne));
-         Pe.setEdge(Ne, Object.assign({}, jN, WN(Me, ZN), PP(Me, KN)))
-       })), Pe
+       let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof EE) {
+         if (!Number.isFinite(EE)) return "0";
+         if (Math.abs(EE) < 100) {
+           const mE = EE < 0 ? "-" : "",
+             XE = Math.abs(EE);
+           return XE >= 10 ? `${mE}${XE.toFixed(1).replace(/\.0$/,"")}` : `${mE}${XE.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         mE = BigInt(Math.floor(EE))
+       } else mE = EE;
+       const OE = mE < 0n ? -mE : mE,
+         pE = mE < 0n ? "-" : "",
+         lE = OE.toString();
+       if (lE.length <= XE) return `${pE}${lE}`;
+       const UE = 3 * Math.floor((lE.length - 1) / 3);
+       if (UE < 3) return `${pE}${lE}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2552-L2553` → after: `L16283-L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16283-L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16283-L16296) · [Before (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2552-L2553)

```diff
-     function WN(ee, Pe) {
-       return NP(PP(ee, Pe), Number)
+     function lE(EE) {
+       const mE = Math.abs(EE),
+         XE = EE < 0 ? "-" : "";
+       for (const {
+           threshold: uE,
+           suffix: OE
+         }
+         of pE)
+         if (mE >= uE) {
+           const EE = mE / uE;
+           if (EE >= 1e3) return `${XE}${mE.toExponential(2).replace("e+","e")}`;
+           let pE;
+           return pE = EE >= 100 ? Math.floor(EE).toString() : EE >= 10 ? EE.toFixed(1).replace(/\.0$/, "") : EE.toFixed(2).replace(/\.?0+$/, ""), `${XE}${pE}${OE}`
+         } return `${XE}${mE}`
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2557-L2561` → after: `L16306-L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16306-L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16306-L16327) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2557-L2561)

```diff
-       let Pe = {};
-       return ee && Object.entries(ee).forEach((ee => {
-         let [Ne, Me] = ee;
-         "string" == typeof Ne && (Ne = Ne.toLowerCase()), Pe[Ne] = Me
-       })), Pe
+       return [Math.max(uE.f.maxChunkHorizAddDistance, EE[0]), Math.max(uE.f.maxChunkVertAddDistance, EE[1])]
+     }
+   },
+   9682: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => AE,
+       f: () => PE,
+       h: () => ME,
+       k: () => IE,
+       l: () => cE
+     });
+     var uE = XE(9691),
+       OE = XE(9701),
+       pE = XE(9696),
+       lE = XE(170);
+     const UE = new Set(["Air", "Unloaded", "temp"]),
+ ... (6 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2565-L2581` → after: `L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16331) · [Before (L2565-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2565-L2581)

```diff
-       let Pe = Be(ee),
-         Ne = new oe({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return ee.nodes().forEach((Pe => {
-         Ne.setNode(Pe, {
-           label: Pe
-         }), Ne.setParent(Pe, "layer" + ee.node(Pe).rank)
-       })), ee.edges().forEach((ee => Ne.setEdge(ee.v, ee.w, {}, ee.name))), Pe.forEach(((ee, Pe) => {
-         let Me = "layer" + Pe;
-         Ne.setNode(Me, {
-           rank: "same"
-         }), ee.reduce(((ee, Pe) => (Ne.setEdge(ee, Pe, {
-           style: "invis"
-         }), Pe)))
- ... (1 more removed lines; see GitHub link above)
+       return qE.has(EE)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2583-L2586` → after: `L16333-L16361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16333-L16361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16333-L16361) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2583-L2586)

```diff
-     var JN = {
-         time: Oe,
-         notime: ce
-       },
+ 
+     function cE(EE) {
+       return CE(EE) || IE(EE)
+     }
+     const LE = ["SuperGem", "MemberCore"];
+ 
+     function ME(EE) {
+       return LE.includes(EE)
+     }
+     let eE = null;
+ 
+     function AE() {
+       return eE ??= Object.keys(OE.f).filter(CE).sort(((EE, mE) => Number(void 0 === OE.f[EE].type) - Number(void 0 === OE.f[mE].type))), eE
+     }
+ 
+     function PE(EE) {
+ ... (13 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2588-L2594` → after: `L16363-L16433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16363-L16433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16363-L16433) · [Before (L2588-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2588-L2594)

```diff
-         graphlib: ye,
-         version: yP,
-         layout: LN,
-         debug: DN,
-         util: {
-           time: Oe,
-           notime: ce
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+           translationKey: "enchantments:healthDescription"
+         },
+         "Health Regen": {
+ ... (55 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2597` → after: `L16544-L16607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16544-L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/166.js#L16544-L16607) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/166.js#L2597)

```diff
-   }
+     }
+   },
+   9691: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => uE,
+       f: () => OE
+     });
+     const uE = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       OE = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   9813: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => OE,
+       g: () => pE
+     });
+     var uE = XE(9741);
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L28` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L24) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L28)

```diff
-     9572: (ee, Pe, Ne) => {
-       Ne.d(Pe, {
-         e: () => ne,
-         g: () => se,
-         h: () => Re,
-         l: () => ze,
-         o: () => oe,
-         s: () => He,
-         t: () => xe,
-         u: () => le,
-         x: () => he,
-         y: () => Je
-       });
-       var Me = Ne(9540),
-         qe = Ne(9574);
-       const ye = {
- ... (9 more removed lines; see GitHub link above)
+   54377: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       onCreatorPurchaseGameMessage: () => Bm
+     });
+     var uE = XE(2630),
+       OE = XE(3406),
+       pE = XE(1850),
+       lE = XE(2018),
+       UE = XE(4904),
+       DE = XE(3223),
+       qE = XE(5605),
+       CE = (XE(4690), XE(1530)),
+       IE = XE(4636),
+       cE = XE(4216),
+       LE = XE(86),
+       ME = XE(1392),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L30-L46` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L26-L27) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L30-L46)

```diff
- 
-       function le(ee, Pe) {
-         const Ne = [];
-         let Me = 0,
-           qe = null,
-           ye = Pe;
-         for (let Ye = Pe; Ye < ee.length; Ye++) {
-           const Pe = ee[Ye];
-           if (null !== qe) "\\" === Pe ? Ye++ : Pe === qe && (qe = null);
-           else if ('"' === Pe || "'" === Pe || "`" === Pe) qe = Pe;
-           else if ("([{".includes(Pe)) Me++;
-           else if (")]}".includes(Pe)) {
-             if (0 === Me) return Ne.push(ee.slice(ye, Ye).trim()), Ne;
-             Me--
-           } else "," === Pe && 0 === Me && (Ne.push(ee.slice(ye, Ye).trim()), ye = Ye + 1)
-         }
- ... (1 more removed lines; see GitHub link above)
+       open() {
+         this.readyAt = this.now() + this.delayMs
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L48-L53` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L29-L30) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L48-L53)

```diff
- 
-       function se(ee, Pe) {
-         var Ne, Me, qe, ye;
-         const Ye = null !== (Ne = null !== (Me = null === (qe = /^\[\s*(.*?)\s*\]$/.exec(null !== ee && void 0 !== ee ? ee : "")) || void 0 === qe ? void 0 : qe[1]) && void 0 !== Me ? Me : ee) && void 0 !== Ne ? Ne : "",
-           te = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Ye);
-         return null !== te ? te[2] : null !== (ye = Pe.get(Ye)) && void 0 !== ye ? ye : null
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L55-L58` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L32-L33) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L55-L58)

```diff
- 
-       function Qe(ee) {
-         const Pe = /\bapi\.\w+\s*\(/.exec(ee);
-         return null === Pe ? null : le(ee, Pe.index + Pe[0].length)
+       pressStarted() {
+         this.pressStartedAt = this.now()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L60-L73` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L35-L37) · [Before (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L60-L73)

```diff
- 
-       function xe(ee, Pe, Ne, Me) {
-         var qe, ye;
-         const Ye = null === (qe = Qe(Pe)) || void 0 === qe ? void 0 : qe[0];
-         if (void 0 === ee || void 0 === Ye) return !1;
-         if (ee.replace(/\s+/g, "") === Ye.replace(/\s+/g, "")) return !0;
-         const te = null === (ye = Me.callbacks.find((ee => {
-             let {
-               name: Pe
-             } = ee;
-             return Pe === Ne
-           }))) || void 0 === ye ? void 0 : ye.params,
-           le = (null !== te && void 0 !== te ? te : []).filter((ee => null !== ee && /player|id$|^p$/i.test(ee)));
-         return void 0 !== te && 1 === le.length
+       takeClick() {
+         const EE = this.pressStartedAt;
+         return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === EE || EE >= this.readyAt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L75-L124` → after: `L39-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L39-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L39-L59) · [Before (L75-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L75-L124)

```diff
- 
-       function Re(ee, Pe, Ne) {
-         let Qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (null === ee || null === Pe || null === Ne || void 0 === Ne || ee.length > Me.r || /\breplace\b/i.test(Pe)) return null;
-         const Re = new Set(Ne.callbacks.map((ee => {
-             let {
-               name: Pe
-             } = ee;
-             return Pe
-           }))),
-           Le = [...Pe.matchAll(qe.d)].map((ee => {
-             let [Pe] = ee;
-             return Pe
-           })).filter((ee => Re.has(ee)));
-         if (1 !== new Set(Le).size) return null;
-         const me = Le[0],
- ... (34 more removed lines; see GitHub link above)
+     }
+ 
+     function oE(EE) {
+       const [mE, XE] = (0, LE.useState)(!1);
+       return (0, LE.useEffect)((() => {
+         EE.open();
+         const mE = setTimeout((() => {
+           XE(!0)
+         }), EE.delayMs);
+         return () => {
+           clearTimeout(mE)
+         }
+       }), [EE]), {
+         ready: mE,
+         wrapperProps: {
+           "data-pad-arming": mE ? void 0 : "",
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L129-L143` → after: `L63-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L63-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L63-L424) · [Before (L129-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L129-L143)

```diff
-       const Le = /^\s*api\.\w+\s*\(/,
-         me = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
- 
-       function he(ee, Pe, Ne) {
-         if (null === ee || ee.length > Me.r) return null;
-         const qe = ee.split("\n"),
-           ye = [],
-           Ye = [];
-         let te = "";
-         for (const Me of qe) {
-           const ee = ue(Me) && !Xe(te) ? Re(Me, Pe, Ne) : null;
-           null !== ee && de(Me, ee, Ne) ? ye.push({
-             line: Me.trim(),
-             done: ee
-           }) : Ye.push(Me), "" === Me.trim() || /^\s*\/\//.test(Me) || (te = Me)
+     }
+     var JE = XE(1412);
+     const TE = 3e3;
+ 
+     function yE(EE) {
+       let {
+         disabled: mE = !1,
+         loading: XE = !1,
+         onBuy: uE,
+         analyticsClick: OE,
+         children: pE
+       } = EE;
+       const [UE] = (0, LE.useState)((() => new PE(TE, (() => performance.now())))), {
+         ready: DE,
+         wrapperProps: qE
+       } = oE(UE);
+ ... (346 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L145-L151` → after: `L426-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L426-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L426-L435) · [Before (L145-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L145-L151)

```diff
-         const le = Ye.join("\n").trim(),
-           se = le.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           Qe = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(se);
-         return 0 !== ye.length && Qe ? {
-           code: le,
-           leftOut: ye
-         } : null
+       });
+       const eE = (0, LE.useCallback)((() => {
+         cE((EE => "choose" === EE.kind ? {
+           kind: "awaiting"
+         } : EE))
+       }), []);
+       return {
+         step: IE,
+         purchase: ME,
+         onPaid: eE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L153-L158` → after: `L437-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L437-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L437-L453) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L153-L158)

```diff
- 
-       function ue(ee) {
-         const Pe = Le.exec(ee);
-         if (null === Pe) return !1;
-         const Ne = He(ee, Pe[0].length);
-         return null !== Ne && /^\s*;?\s*(?:\/\/.*)?$/.test(ee.slice(Ne + 1))
+     }
+ 
+     function YE(EE) {
+       let {
+         skip: mE = !1,
+         watch: XE
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const uE = (0, GE.c)(),
+         [OE, pE] = (0, LE.useState)(!mE),
+         lE = (0, LE.useCallback)((async () => {
+           pE(!0), await EE.refresh(), uE.current && pE(!1)
+         }), [uE, EE]);
+       return (0, LE.useEffect)((() => {
+         mE || lE()
+       }), [lE, mE]), (0, LE.useEffect)((() => mE || null === XE || void 0 === XE ? void 0 : XE()), [mE, XE]), {
+         reading: OE,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L160-L171` → after: `L455-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L455-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L455-L527) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L160-L171)

```diff
- 
-       function He(ee, Pe) {
-         let Ne = 0,
-           Me = null;
-         for (let qe = Pe; qe < ee.length; qe++) {
-           const Pe = ee[qe];
-           if (null !== Me) "\\" === Pe ? qe++ : Pe === Me && (Me = null);
-           else if ('"' === Pe || "'" === Pe || "`" === Pe) Me = Pe;
-           else if ("([{".includes(Pe)) Ne++;
-           else if (")]}".includes(Pe)) {
-             if (0 === Ne) return qe;
-             Ne--
+     }
+     const kE = {
+         priceChanged: {
+           messageKey: "creatorPurchase:priceChanged",
+           tone: "failed"
+         },
+         unavailable: {
+           messageKey: "creatorPurchase:notForSale",
+           tone: "failed"
+         },
+         failed: {
+           messageKey: "creatorPurchase:failed",
+           tone: "failed"
+         }
+       },
+       rE = {
+ ... (57 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L174` → after: `L667-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L667-L680) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L174)

```diff
-         return null
+       })
+     }
+     const Cm = {
+       more: {
+         one: "creatorPurchase:shortByCores_one",
+         other: "creatorPurchase:shortByCores_other"
+       },
+       free: {
+         one: "creatorPurchase:shortByFreeCores_one",
+         other: "creatorPurchase:shortByFreeCores_other"
+       },
+       freeHint: {
+         one: "creatorPurchase:freeCoresHint_one",
+         other: "creatorPurchase:freeCoresHint_other"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L178-L187` → after: `L1185-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1185-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1185-L1193) · [Before (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L178-L187)

```diff
-         const Pe = ee.replace(/\/\/.*$/, "").trim();
-         return me.test(Pe) && !/[{;]$/.test(Pe)
-       }
- 
-       function de(ee, Pe, Ne) {
-         var Me, qe;
-         if (!Ye.has(null !== (Me = Ue(ee)) && void 0 !== Me ? Me : "") || null === Pe.line) return !0;
-         const ye = Qe(ee),
-           te = ge(null !== (qe = null === Ne || void 0 === Ne ? void 0 : Ne.constants) && void 0 !== qe ? qe : []);
-         return null !== ye && Ve(ye, Pe.line, te)
+         return async mE => {
+           uE = !0;
+           try {
+             const uE = await EE(mE);
+             return "purchased" === uE && (XE = !0, IE(), OE()), uE
+           } finally {
+             uE = !1
+           }
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L189-L198` → after: `L1195-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1195-L1199) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L189-L198)

```diff
- 
-       function Ve(ee, Pe, Ne) {
-         var Me, qe;
-         let ye = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const Ye = Qe(Pe);
-         if (null === Ye) return !1;
-         const te = null !== (Me = Fe[null !== (qe = Ue(Pe)) && void 0 !== qe ? qe : ""]) && void 0 !== Me ? Me : [],
-           le = ee => {
-             var Pe;
-             return null !== (Pe = se(ee, Ne)) && void 0 !== Pe ? Pe : ee.replace(/\s+/g, "").replace(/'/g, '"')
+       const ME = pE.NotificationProvider.showCustomPopup({
+         body: mE => {
+           OE = mE;
+           const XE = () => {
+             mE(), (0, UE.b)()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L200-L205` → after: `L1201-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1201-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1201-L1233) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L200-L205)

```diff
-         for (let Qe = 1; Qe < Math.max(ee.length, Ye.length); Qe++) {
-           var xe, Re;
-           const Pe = null !== (xe = ee[Qe]) && void 0 !== xe ? xe : te[Qe],
-             Me = null !== (Re = Ye[Qe]) && void 0 !== Re ? Re : te[Qe];
-           if (void 0 === Pe || void 0 === Me) return !1;
-           if ((!ye || null === se(Pe, Ne)) && le(Pe) !== le(Me)) return !1
+           return "membership" === EE.kind ? (0, JE.jsx)(Pm, {
+             prompt: EE.prompt,
+             buy: LE(EE.buy),
+             onOpenMemberCores: () => {
+               mE(), (0, qE.b)(EE.prompt)
+             },
+             onLogIn: XE
+           }) : (0, JE.jsx)(dE, {
+             prompt: EE.prompt,
+             buy: LE(EE.buy),
+             onLogIn: XE,
+             onOpenStore: () => {
+               mE(), (0, DE.i)({
+                 mode: "self",
+                 source: "creatorPurchase"
+               })
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L210-L214` → after: `L1271-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1271-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1271-L1277) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L210-L214)

```diff
-           giveItem: [void 0, void 0, "1"]
-         },
-         Se = {
-           giveItem: 1,
-           applyEffect: 1
+           sku: EE.cpSku,
+           name: EE.cpName,
+           description: EE.cpDescription,
+           icon: EE.cpIcon,
+           price: EE.cpPrice,
+           gameName: EE.cpGameName,
+           isTest: EE.cpIsTest
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L216-L278` → after: `L1279-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1279-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1279-L1299) · [Before (L216-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L216-L278)

```diff
-         Ze = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         je = /`([^`\n]+)`/g,
-         Ke = 1e3;
- 
-       function ze(ee, Pe) {
-         if (null === Pe || void 0 === Pe || ee.length > Ke || !ee.includes("api.")) return null;
-         const Ne = new Set([...ee.matchAll(qe.d)].map((ee => {
-           let [Pe] = ee;
-           return Pe
-         })));
-         if (Ne.size > 1 || 0 === Ne.size && !Ze.test(ee)) return null;
-         const Me = 1 === Ne.size ? [...Ne][0] : "onPlayerJoin",
-           ye = ge(Pe.constants);
-         for (const [, Qe] of ee.matchAll(je))
-           for (const ee of Qe.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var Ye;
- ... (47 more removed lines; see GitHub link above)
+         uE = EE => XE => function(EE, mE, XE) {
+           return new Promise((uE => {
+             const OE = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${EE.mC}`), zm(EE, "failed")
+             }), hm);
+             EE.waitingBuy = {
+               XC: mE,
+               settle: EE => {
+                 clearTimeout(OE), uE(XE(EE))
+               }
+             }, Qm(EE.mC, mE)
+           }))
+         }(mE, XE, EE);
+       return "product" === EE.cpProductKind ? {
+         kind: "product",
+         prompt: XE,
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L281` → after: `L1303-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1303-L1305) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L281)

```diff
-       function ve(ee) {
+     function Bm(EE) {
+       const mE = EE;
+       "prompt" === mE.cpMsg ? function(EE) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L283-L288` → after: `L1307-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1307-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1307-L1363) · [Before (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L283-L288)

```diff
-         return ee.length <= 1 ? null !== (Pe = ee[0]) && void 0 !== Pe ? Pe : "" : `${ee.slice(0,-1).join(", ")} and ${ee[ee.length-1]}`
-       }
-       const pe = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
- 
-       function Ae(ee) {
-         return new Set(ee.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ee => "" === ee || pe.has(ee) ? [] : /^(?:minutes?|mins?)$/.test(ee) ? ["min"] : /^(?:seconds?|secs?)$/.test(ee) ? ["sec"] : [ee.length > 3 && ee … [truncated]
+         if ((null === (mE = jm) || void 0 === mE ? void 0 : mE.mC) === EE.cpPromptId) return void(jm.declined ? Sm(jm.mC) : null !== jm.waitingBuy && Qm(jm.mC, jm.waitingBuy.XC));
+         const XE = {
+             mC: EE.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           uE = Hm(Rm(EE, XE));
+         XE.close = uE.close, XE.showSuccess = uE.showSuccess, jm = XE, (0, OE.e)((() => {
+           XE.ended = !0, uE.close(), zm(XE, "failed"), jm === XE && (jm = null)
+         })), uE.result.then((EE => {
+           "declined" !== EE || XE.ended || (XE.declined = !0, Sm(XE.mC))
+         }))
+       }(mE) : "state" === mE.cpMsg ? function(EE) {
+ ... (41 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L290-L295` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1365-L1366) · [Before (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L290-L295)

```diff
- 
-       function ne(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const Me = Ae(ee),
-           qe = Ae(Pe);
-         return Me.size >= 2 && Me.size >= Ne * qe.size && [...Me].every((ee => qe.has(ee)))
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L297-L300` → after: `L1368-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1368-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1368-L1373) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L297-L300)

```diff
- 
-       function Ue(ee) {
-         var Pe, Ne;
-         return void 0 === ee ? null : null !== (Pe = null === (Ne = /\bapi\.(\w+)/.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : null
+       async end(EE) {
+         const mE = {
+             delegationId: EE
+           },
+           XE = await this.send("/social/membercores/end", mE);
+         return "ended" === XE.outcome && this.refresh(), XE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L302-L372` → after: `L1375-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/167.js#L1375-L1377) · [Before (L302-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/167.js#L302-L372)

```diff
-       const we = .7,
-         Ee = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         Te = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function oe(ee, Pe, Ne, Ye, Qe) {
-         var xe, Le;
-         if (null === ee || null === Pe || null === Qe || void 0 === Qe || ee.length > Me.r) return null;
-         const me = (null !== (xe = Qe.messages) && void 0 !== xe ? xe : []).filter((ee => !ee.text.includes("\u2026"))),
-           he = ge(Qe.constants),
-           ue = [];
-         for (const Me of ee.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const Pe = Me[1],
-             Ne = Object.hasOwn(ye, Pe) ? ye[Pe] : void 0,
-             qe = void 0 === Ne ? null : le(ee, Me.index + Me[0].length),
-             Ye = null === qe || void 0 === Ne ? null : se(qe[Ne], he);
-           null !== Ye && ue.push({
- ... (55 more removed lines; see GitHub link above)
+       async endLockNow(EE) {
+         const mE = {
+           delegationId: EE
```
