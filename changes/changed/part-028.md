# Changed — Bundle Modifications Report (Part 028 / 092)

- **Updated at**: `2026-12-23T00:28 JST`
- **Part**: `28 / 92` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L7808-L7862` → after: `L208-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L208-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L208-L221) · [Before (L7808-L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L7808-L7862)

```diff
-       }, function(EE, mE, XE) {
-         Object.defineProperty(mE, "__esModule", {
-           value: !0
-         });
-         var uE = XE(1),
-           OE = XE(2);
-         mE.decode = function(EE, mE) {
-           var XE = new Uint8ClampedArray(EE.length);
-           XE.set(EE);
-           for (var pE = new uE.default(285, 256, 0), lE = new OE.default(pE, XE), UE = new Uint8ClampedArray(mE), DE = !1, qE = 0; qE < mE; qE++) {
-             var CE = lE.evaluateAt(pE.exp(qE + pE.generatorBase));
-             UE[UE.length - 1 - qE] = CE, 0 !== CE && (DE = !0)
-           }
-           if (!DE) return XE;
-           var IE = new OE.default(pE, UE),
-             cE = function(EE, mE, XE, uE) {
- ... (39 more removed lines; see GitHub link above)
+       }), [Pk, Rk, lm]), (0, ck.useEffect)((() => {
+         const kk = jk.e.register(Ck);
+         let mk = !0;
+         return (() => {
+           const kk = Zk.g.openCharacter(wk.current, Rk);
+           Ok.current = kk, bk.current = {}, Bk(0), kk.ready.then((() => {
+             mk && Ok.current === kk && (Nk.current++, Bk(Nk.current), km.current = sk.current, void 0 !== sk.current && kk.setZoom(sk.current), Vk.current())
+           })).catch((Gk => {
+             var Qk;
+             (console.error("Failed to set up the character preview", Gk), mk && Ok.current === kk) && (xm(!1), lk("setup", Gk, gm.current), null === (Qk = yk.current) || void 0 === Qk || Qk.call(yk))
+           }))
+         })(), () => {
+           mk = !1, kk();
+           Ok.current.close(), Ok.current = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L7864-L9449` → after: `L223-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L223-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L223-L238) · [Before (L7864-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L7864-L9449)

```diff
-       }, function(EE, mE, XE) {
-         Object.defineProperty(mE, "__esModule", {
-           value: !0
-         }), mE.VERSIONS = [{
-           infoBits: null,
-           versionNumber: 1,
-           alignmentPatternCenters: [],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 7,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 19
-             }]
-           }, {
-             ecCodewordsPerBlock: 10,
-             ecBlocks: [{
- ... (1570 more removed lines; see GitHub link above)
+       }), []), (0, ck.useEffect)((() => {
+         Ok.current.setStill(Dk)
+       }), [Dk]), (0, ck.useEffect)((() => {
+         Ek <= 0 || Yk <= 0 || Ok.current.resize(Ek, Yk)
+       }), [Ek, Yk]), (0, ck.useEffect)((() => {
+         if (!Wk || km.current === uk) return;
+         km.current = uk;
+         const kk = Ok.current;
+         void 0 === uk ? (kk.resetCamera(), kk.setOrbit(dk.e[Rk])) : kk.setZoom(uk)
+       }), [uk, Wk, Rk]), (0, ck.useEffect)((() => {
+         if (0 === tk) return;
+         const kk = bk.current;
+         for (const mk of Hk.s) {
+           const Gk = null === Pk || void 0 === Pk ? void 0 : Pk[mk],
+             Qk = kk[mk];
+           Gk && Gk !== Qk ? Ok.current.setCosmetic(mk, Gk) : !Gk && Qk && Kk.current[mk] && Ok.current.setCosmetic(mk, Kk.current[mk])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9451-L9501` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L240-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L240-L253) · [Before (L9451-L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9451-L9501)

```diff
-         mE.extract = function(EE, mE) {
-           for (var XE, pE, lE = function(EE, mE, XE, uE) {
-               var pE = OE(EE, mE, XE, uE);
-               return {
-                 a11: pE.a22 * pE.a33 - pE.a23 * pE.a32,
-                 a12: pE.a13 * pE.a32 - pE.a12 * pE.a33,
-                 a13: pE.a12 * pE.a23 - pE.a13 * pE.a22,
-                 a21: pE.a23 * pE.a31 - pE.a21 * pE.a33,
-                 a22: pE.a11 * pE.a33 - pE.a13 * pE.a31,
-                 a23: pE.a13 * pE.a21 - pE.a11 * pE.a23,
-                 a31: pE.a21 * pE.a32 - pE.a22 * pE.a31,
-                 a32: pE.a12 * pE.a31 - pE.a11 * pE.a32,
-                 a33: pE.a11 * pE.a22 - pE.a12 * pE.a21
-               }
-             }({
-               x: 3.5,
- ... (35 more removed lines; see GitHub link above)
+         bk.current = {
+           ...Pk
+         }, Gm.current = !0, lm()
+       }), [Pk, tk, lm]), (0, ck.useEffect)((() => {
+         Wk && Ok.current.playEmote(null !== Lk && void 0 !== Lk ? Lk : null)
+       }), [Lk, ik, Wk]), (0, ck.useEffect)((() => {
+         Wk && Ok.current.showScene(ak)
+       }), [ak, Wk]), (0, ck.useEffect)((() => {
+         Wk && 0 === mm.current && Ok.current.setNametag(null !== Tk && void 0 !== Tk ? Tk : null)
+       }), [Tk, Wk]), (0, ck.useEffect)((() => {
+         if (!Zm) return;
+         const kk = window.setTimeout(Mm, 500);
+         return () => {
+           window.clearTimeout(kk)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9503-L9508` → after: `L255-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L255-L267) · [Before (L9503-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9503-L9508)

```diff
-       }, function(EE, mE, XE) {
-         Object.defineProperty(mE, "__esModule", {
-           value: !0
-         });
-         var uE = function(EE, mE) {
-           return Math.sqrt(Math.pow(mE.x - EE.x, 2) + Math.pow(mE.y - EE.y, 2))
+       }), [Zm, Mm]), (0, ck.useEffect)((() => {
+         if (!Wk || null === Ik || Hm) return;
+         const kk = Ok.current,
+           {
+             pitch: mk,
+             radius: Gk
+           } = dk.e[Rk];
+         if (kk.setOrbit({
+             yaw: (0, Xk.s)(Ik),
+             pitch: mk,
+             radius: Gk
+           }), (0, Mk.c)()) return () => {
+           Ok.current === kk && kk.resetCamera()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9510-L9537` → after: `L269-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L269-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L269-L279) · [Before (L9510-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9510-L9537)

```diff
- 
-         function OE(EE) {
-           return EE.reduce((function(EE, mE) {
-             return EE + mE
-           }))
-         }
- 
-         function pE(EE, mE, XE, OE) {
-           var pE, lE, UE, DE, qE = [{
-               x: Math.floor(EE.x),
-               y: Math.floor(EE.y)
-             }],
-             CE = Math.abs(mE.y - EE.y) > Math.abs(mE.x - EE.x);
-           CE ? (pE = Math.floor(EE.y), lE = Math.floor(EE.x), UE = Math.floor(mE.y), DE = Math.floor(mE.x)) : (pE = Math.floor(EE.x), lE = Math.floor(EE.y), UE = Math.floor(mE.x), DE = Math.floor(mE.y));
-           for (var IE = Math.abs(UE - pE), cE = Math.abs(DE - lE), LE = Math.floor(-IE / 2), ME = pE < UE ? 1 : -1, eE = lE < DE ? 1 : -1, AE = !0, PE = pE, oE = lE; PE !== UE + ME; PE += ME) {
-             var JE = CE ? oE : PE,
- ... (12 more removed lines; see GitHub link above)
+         const Qk = performance.now();
+         let hk = 0;
+         const ck = xk => {
+           Ok.current === kk && (kk.setOrbit({
+             yaw: Ik + (xk - Qk) / 6e3 * 2 * Math.PI,
+             pitch: mk,
+             radius: Gk
+           }), hk = requestAnimationFrame(ck))
+         };
+         return hk = requestAnimationFrame(ck), () => {
+           cancelAnimationFrame(hk), Ok.current === kk && kk.resetCamera()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9540-L9550` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L304-L306) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9540-L9550)

```diff
-         function lE(EE, mE, XE, uE) {
-           var OE, lE = mE.y - EE.y,
-             UE = mE.x - EE.x,
-             DE = pE(EE, mE, XE, Math.ceil(uE / 2)),
-             qE = pE(EE, {
-               x: EE.x - UE,
-               y: EE.y - lE
-             }, XE, Math.ceil(uE / 2)),
-             CE = DE.shift() + qE.shift() - 1;
-           return (OE = qE.concat(CE)).concat.apply(OE, DE)
-         }
+     function ck(kk) {
+       return "number" === typeof kk && Number.isFinite(kk) && kk > 0 ? String(kk) : "unknown"
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9552-L9561` → after: `L308-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L308-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L308-L323) · [Before (L9552-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9552-L9561)

```diff
-         function UE(EE, mE) {
-           var XE = OE(EE) / OE(mE),
-             uE = 0;
-           return mE.forEach((function(mE, OE) {
-             uE += Math.pow(EE[OE] - mE * XE, 2)
-           })), {
-             averageSize: XE,
-             error: uE
-           }
-         }
+     function xk() {
+       var kk;
+       return {
+         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
+         deviceMemory: ck((0, Qk.v)()),
+         cores: ck(navigator.hardwareConcurrency)
+       }
+     }
+   },
+   39223: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => ck,
+       d: () => dk
+     });
+     var Qk = Gk(2024),
+       hk = Gk(4504);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9563-L9591` → after: `L325-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L325-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L325-L331) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9563-L9591)

```diff
-         function DE(EE, mE, XE) {
-           try {
-             var uE = lE(EE, {
-                 x: -1,
-                 y: EE.y
-               }, XE, mE.length),
-               OE = lE(EE, {
-                 x: EE.x,
-                 y: -1
-               }, XE, mE.length),
-               pE = lE(EE, {
-                 x: Math.max(0, EE.x - EE.y) - 1,
-                 y: Math.max(0, EE.y - EE.x) - 1
-               }, XE, mE.length),
-               DE = lE(EE, {
-                 x: Math.min(XE.width, EE.x + EE.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function ck(kk) {
+       var mk;
+       return {
+         ...hk.e.store,
+         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+       }
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9593-L9600` → after: `L333-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L333-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L333-L367) · [Before (L9593-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9593-L9600)

```diff
-         function qE(EE, mE) {
-           for (var XE = Math.round(mE.x); EE.get(XE, Math.round(mE.y));) XE--;
-           for (var uE = Math.round(mE.x); EE.get(uE, Math.round(mE.y));) uE++;
-           for (var OE = (XE + uE) / 2, pE = Math.round(mE.y); EE.get(Math.round(OE), pE);) pE--;
-           for (var lE = Math.round(mE.y); EE.get(Math.round(OE), lE);) lE++;
-           return {
-             x: OE,
-             y: (pE + lE) / 2
+     function xk(kk, mk) {
+       kk instanceof Promise ? kk.then(mk).catch((kk => {
+         console.error("Couldn't open the preview", kk)
+       })) : mk(kk)
+     }
+     class Hk {
+       constructor(kk) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, xk(kk, (kk => {
+           this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
+         }))
+       }
+       show(kk) {
+         var mk;
+         this.view = kk, null === (mk = this.opened) || void 0 === mk || mk.show(kk)
+       }
+       resize(kk, mk) {
+ ... (19 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9604-L9825` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/269.js#L514-L517) · [Before (L9604-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/269.js#L9604-L9825)

```diff
-         function CE(EE, mE, XE, pE, UE) {
-           var qE, CE, IE;
-           try {
-             qE = function(EE, mE, XE, pE) {
-               var UE = (OE(lE(EE, XE, pE, 5)) / 7 + OE(lE(EE, mE, pE, 5)) / 7 + OE(lE(XE, EE, pE, 5)) / 7 + OE(lE(mE, EE, pE, 5)) / 7) / 4;
-               if (UE < 1) throw new Error("Invalid module size");
-               var DE = Math.round(uE(EE, mE) / UE),
-                 qE = Math.round(uE(EE, XE) / UE),
-                 CE = Math.floor((DE + qE) / 2) + 7;
-               switch (CE % 4) {
-                 case 0:
-                   CE++;
-                   break;
-                 case 2:
-                   CE--
-               }
- ... (206 more removed lines; see GitHub link above)
+     function ck(kk) {
+       return Qk.d.openMobLineup(kk)
+     }
+     Qk.d.setDefaultHost((() => new hk))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L39` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L11892) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L39)

```diff
-   38476: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       PRESET_SOURCES: () => uE
-     });
-     const uE = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
- ... (20 more removed lines; see GitHub link above)
+   38785: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(kk, mk, Gk) {
+               kk.exports = Gk(7588)
+             },
+             5036: function(kk, mk, Gk) {
+               Gk(1719), Gk(5677), Gk(6394), Gk(5334), Gk(6969), Gk(2021), Gk(8328), Gk(2129);
+               var Qk = Gk(1287);
+               kk.exports = Qk.Promise
+             },
+             2582: function(kk, mk, Gk) {
+               Gk(1646), Gk(6394), Gk(2004), Gk(462), Gk(8407), Gk(2429), Gk(1172), Gk(8288), Gk(1274), Gk(8201), Gk(6626), Gk(3211), Gk(9952), Gk(15), Gk(9831), Gk(7521), Gk(2972), Gk(6956), Gk(5222), Gk(2257);
+               var Qk = Gk(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   38482: (EE, mE, XE) => {
+   41982: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L7)

```diff
-       harnessPackFiles: () => lE,
-       harnessPresetPack: () => UE
+       isMoreOptionsInFooter: () => zk,
+       isOnboardingShort: () => Ak,
+       showOnboardingPopup: () => yk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L9` → after: `L10-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L10-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/271.js#L10-L753) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/271.js#L9)

```diff
-     const uE = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(1520),
+       Jk = Gk(1757),
+       dk = Gk(2934),
+       Zk = Gk(1913),
+       jk = Gk(1533),
+       Mk = Gk(1111),
+       nk = Gk(6699),
+       ek = Gk(2024),
+       Xk = Gk(450),
+       Uk = Gk(2019),
+       gk = Gk(3305),
+       lk = Gk(1362),
+ ... (728 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L11-L67` → after: `L755-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L755-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/271.js#L755-L790) · [Before (L11-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/271.js#L11-L67)

```diff
-       return [{
-         path: "pack.wgsl",
-         source: (await EE).default
-       }]
-     }
-     const pE = {
-       water: () => OE(Promise.resolve().then((function() {
-         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw EE.code = "MODULE_NOT_FOUND", EE
-       }))),
-       sway: () => OE(Promise.resolve().then((function() {
-         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw EE.code = "MODULE_NOT_FOUND", EE
-       }))),
-       crack: () => OE(Promise.resolve().then((function() {
-         var EE = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
- ... (41 more removed lines; see GitHub link above)
+       const mk = await jk(kk, "/index/name/random", {});
+       return Mk(mk) ? mk : "err" in mk ? nk(mk.err) : (kk.setPlayerName(mk.name), {
+         outcome: "changed",
+         name: mk.name
+       })
+     }
+     async function Xk(kk, mk) {
+       const Gk = await jk(kk, "/index/name/update", {
+         name: mk
+       });
+       return Mk(Gk) ? Gk : "err" in Gk ? nk(Gk.err) : Gk.nameExists ? {
+         outcome: "taken"
+       } : (kk.setPlayerName(mk), {
+         outcome: "changed",
+         name: mk
+       })
+ ... (20 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   38491: (EE, mE, XE) => {
+   54518: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/272.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7)

```diff
-       checkShaderPackPreset: () => OE,
-       parseShaderPack: () => pE
+       CharacterCustomisationUI: () => qm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L9` → after: `L8-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L129) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/272.js#L9)

```diff
-     var uE = XE(5735);
+     var Qk = Gk(68),
+       hk = Gk(3940),
+       ck = Gk(1355),
+       xk = Gk(1362),
+       Hk = Gk(1291),
+       Jk = Gk.n(Hk),
+       dk = Gk(767),
+       Zk = Gk(722),
+       jk = Gk(711),
+       Mk = Gk(439),
+       nk = Gk(1424),
+       ek = Gk(3305),
+       Xk = Gk(2024),
+       Uk = Gk(4606),
+       gk = Gk(7179),
+       lk = Gk(4969),
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L12-L15` → after: `L132-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L132-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/272.js#L132-L235) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/272.js#L12-L15)

```diff
-       if (!EE.has("shaderPackPreset")) return;
-       if (null === (0, uE.r)(EE)) throw new Error(`Unknown shaderPackPreset "${EE.get("shaderPackPreset")}" - use ${uE.d.join(", ")}`);
-       const mE = (0, uE.k)(EE);
-       if (void 0 !== mE) throw new Error(`shaderPackPreset= runs its own pack: drop ${mE}`)
+       let {
+         wornOutfit: mk,
+         onApply: Gk
+       } = kk;
+       const {
+         t: hk
+       } = (0, nk.F)(), {
+         accountId: xk,
+         data: Hk
+       } = (0, ak.h)(Kk, !1), {
+         userContext: dk
+       } = (0, ck.b)();
+ 
+       function Zk(kk) {
+         var Gk;
+         (0, gk.d)(null !== (Gk = Kk.getState().data) && void 0 !== Gk ? Gk : [], mk, kk) ? Ek.i.showMessage({
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L20-L31` → after: `L335-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L335-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/272.js#L335-L1186) · [Before (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/272.js#L20-L31)

```diff
-       const XE = EE.get("shaderPackUrl"),
-         OE = null !== (mE = EE.get("shaderPackMode")) && void 0 !== mE ? mE : "strict";
-       if (null === XE) {
-         if (EE.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== EE.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(EE) {
-           return "strict" === EE || "allow" === EE
-         }(OE)) throw new Error(`Unknown shaderPackMode "${OE}" - use strict or allow`);
-       const pE = (0, uE.n)(EE);
-       if (void 0 !== pE) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${pE.trim()}`);
+       const hk = (0, ek.h)(kk, mk);
+       if (void 0 === (null === hk || void 0 === hk ? void 0 : hk.colourGroup)) return null;
+       const ck = null === (Qk = Lk.b[hk.cosmeticPack].colourGroups) || void 0 === Qk ? void 0 : Qk[hk.colourGroup];
+       return !0 !== (null === ck || void 0 === ck ? void 0 : ck.showSwatchSelector) || Gk.has(fk(kk, mk)) ? null : ck
+     }
+ 
+     function km(kk, mk, Gk, Qk) {
+       return !(0, Fk.z)(kk, mk, Gk) || Qk && null !== (0, Fk.r)(kk, mk, Gk)
+     }
+ 
+     function mm(kk, mk, Gk, Qk) {
+       const hk = rk(kk, mk),
+         ck = [],
+         xk = Object.keys(ek.c[kk]).sort(((mk, Gk) => {
+           var Qk, hk, ck, xk;
+           return (null !== (Qk = null === (hk = (0, ek.h)(kk, mk)) || void 0 === hk ? void 0 : hk.clientIdx) && void 0 !== Qk ? Qk : 0) - (null !== (ck = null === (xk = (0, ek.h)(kk, Gk)) || void 0 === xk ? void 0 : xk.clientIdx) && void 0 !== ck ? ck : 0)
+ ... (836 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L33-L34` → after: `L1188-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L1188-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/272.js#L1188-L1234) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/272.js#L33-L34)

```diff
-         url: XE,
-         mode: OE
+         whenSaved: async () => {
+           const mk = await ck.whenSaved();
+           return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
+         }
+       }
+     }
+ 
+     function Hk(kk, mk) {
+       for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
+       if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
+       else
+         for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
+           Vk: Gk,
+           zk: hk
+         })
+     }
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273, 274];
+ export const ids = [273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L7)

```diff
-   38512: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       reportJsMainStall: () => UE,
-       resetJsMainStallReport: () => DE
+   39309: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => qk,
+       g: () => Ck,
+       i: () => pk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L9-L15` → after: `L10-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L10-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L10-L308) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L9-L15)

```diff
-     var uE = XE(38517),
-       OE = XE(2433),
-       pE = XE(38522);
-     let lE = !1;
- 
-     function UE(EE, mE, XE, UE) {
-       lE || (lE = !0, (0, OE.reportClientError)("wasm_load", (0, pE.b)(EE, mE, XE, UE, (0, pE.c)()), "JS-mainStall", !0, uE.CAPPED_COUNTS_VISIT_CAP))
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(2031),
+       xk = Gk(711),
+       Hk = Gk(4143),
+       Jk = Gk(1424),
+       dk = Gk(2672),
+       Zk = Gk(1913),
+       jk = Gk(2786),
+       Mk = Gk(3231),
+       nk = Gk(3317),
+       ek = Gk(4684),
+       Xk = Gk(3942),
+       Uk = Gk(4904),
+       gk = Gk(5365),
+       lk = Gk(1322);
+ ... (283 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L19` → after: `L312-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L312-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L312-L471) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L19)

```diff
-       lE = !1
+       var kk;
+       null === (kk = Bk) || void 0 === kk || kk.tearDownNotification()
+     }
+     const zk = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function Ak(kk) {
+       var mk;
+       let {
+         reward: Gk,
+         rewardKey: hk,
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L22` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L474) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L22)

```diff
-   38522: (EE, mE, XE) => {
+   39300: (kk, mk, Gk) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L25` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L477) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L25)

```diff
-       c: () => pE
+       e: () => jk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L27-L28` → after: `L479-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L479-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L479-L585) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L27-L28)

```diff
-     var uE = XE(981),
-       OE = XE(38527);
+     Gk(5370);
+     var Qk = Gk(1935),
+       hk = Gk(4650),
+       ck = Gk(5175),
+       xk = Gk(5399),
+       Hk = Gk(4726),
+       Jk = Gk(5236),
+       dk = Gk(1322);
+ 
+     function Zk(kk, mk, Gk, Qk, hk) {
+       const xk = (0, dk.jsxs)(dk.Fragment, {
+         children: [(0, dk.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, dk.jsx)(Jk.b, {
+             reward: Gk
+           })
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L31-L37` → after: `L588-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L588-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L588-L604) · [Before (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L31-L37)

```diff
-       var EE;
-       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
-     }
- 
-     function lE(EE, mE, XE, uE, pE) {
-       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
-       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
+       const kk = ck.sendCount;
+       return {
+         whenSaved: async () => {
+           const mk = await ck.whenSaved();
+           return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
+         }
+       }
+     }
+ 
+     function Hk(kk, mk) {
+       for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
+       if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
+       else
+         for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
+           Vk: Gk,
+           zk: hk
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L40-L80` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/273.js#L607-L608) · [Before (L40-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/273.js#L40-L80)

```diff
-   38517: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       CAPPED_COUNTS_VISIT_CAP: () => pE,
-       reportCappedWasmFailure: () => DE,
-       reportUncappedWasmFailure: () => UE,
-       reportWasmCrash: () => OE,
-       reportWasmFailure: () => lE
-     });
-     var uE = XE(2433);
- 
-     function OE(EE) {
-       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
-     }
-     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
- 
-     function lE(EE, mE, XE, OE) {
- ... (25 more removed lines; see GitHub link above)
+   39316: () => {},
+   39319: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [274, 275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   38517: (EE, mE, XE) => {
+   38827: (kk, mk, Gk) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => pE,
-       reportCappedWasmFailure: () => DE,
-       reportUncappedWasmFailure: () => UE,
-       reportWasmCrash: () => OE,
-       reportWasmFailure: () => lE
+       GemsBought: () => Vk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L12` → after: `L8-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L52) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L12)

```diff
-     var uE = XE(2433);
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(4513),
+       Jk = Gk(38836),
+       dk = Gk(6948),
+       Zk = Gk(4204),
+       jk = Gk(5038),
+       Mk = Gk(3240),
+       nk = Gk(6090),
+       ek = Gk(4784),
+       Xk = Gk(4658),
+       Uk = Gk(4650),
+       gk = Gk(4664),
+       lk = Gk(1322);
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L15-L21` → after: `L55-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L55-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L55-L158) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L15-L21)

```diff
-       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
-     }
-     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
- 
-     function lE(EE, mE, XE, OE) {
-       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
-         context: OE
+       const mk = kk.getBoundingClientRect();
+       if (0 === mk.width || 0 === mk.height) return !1;
+       for (const Gk of document.elementsFromPoint(mk.left + mk.width / 2, mk.top + mk.height / 2))
+         if (null === Gk.closest(".GemsBoughtScreen")) {
+           if (kk.contains(Gk)) return !0;
+           if (!Ik(Gk)) return !1
+         } return !1
+     }
+     const ik = .9;
+ 
+     function Ik(kk) {
+       return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((mk => function(kk) {
+         var mk;
+         if ("none" !== kk.backgroundImage) return !1;
+         const Gk = null === (mk = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === mk ? void 0 : mk[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === kk.backgroundColor || void 0 !== Gk && Number(Gk) < ik
+ ... (88 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L24-L27` → after: `L161-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L161-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L161-L456) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L24-L27)

```diff
- 
-     function UE(EE, mE, XE, OE) {
-       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
-         context: OE
+     var vk = Gk(4777);
+     const Sk = 2600,
+       uk = 1900,
+       Dk = 260,
+       ak = 600,
+       wk = 600,
+       Ek = 600,
+       Yk = new Set(["Escape", "Enter", " "]),
+       Ok = 240,
+       Kk = 250,
+       bk = 580,
+       tk = 920,
+       Bk = 1200,
+       Nk = [
+         [-90, 1],
+         [-150, .9],
+ ... (280 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L30-L34` → after: `L459-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L459-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/274.js#L459-L584) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/274.js#L30-L34)

```diff
- 
-     function DE(EE, mE, XE, OE) {
-       (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
-         context: OE
-       })
+   },
+   38836: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       soundManager: () => gk,
+       soundVolumes: () => Xk
+     });
+     var Qk = Gk(13480),
+       hk = Gk(7847),
+       ck = Gk(13473),
+       xk = Gk(38839),
+       Hk = Gk(38873),
+       Jk = Gk(27),
+       dk = Gk(19),
+       Zk = Gk(38841),
+       jk = Gk(38843),
+       Mk = Gk(38849),
+ ... (110 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L4)

```diff
-   38621: (EE, mE, XE) => {
+   38836: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L6-L7)

```diff
-       coreDevTools: () => OE,
-       devTools: () => pE
+       soundManager: () => gk,
+       soundVolumes: () => Xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L9` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L20) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L9)

```diff
-     var uE = XE(1661);
+     var Qk = Gk(13480),
+       hk = Gk(7847),
+       ck = Gk(13473),
+       xk = Gk(38839),
+       Hk = Gk(38873),
+       Jk = Gk(27),
+       dk = Gk(19),
+       Zk = Gk(38841),
+       jk = Gk(38843),
+       Mk = Gk(38849),
+       nk = Gk(38858),
+       ek = Gk(38871);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L11-L22` → after: `L22-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L22-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L22-L33) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L11-L22)

```diff
-       tools: XE(38627).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
+     };
+     class Uk {
+       constructor(kk, mk) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
+           src: [...(0, Qk.q)(kk).src],
+           pool: 15
+         }), "sound")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L24` → after: `L35-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L35-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L35-L74) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L24)

```diff
-     };
+       play() {
+         const kk = this._howl.play(ck.c);
+         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
+         const mk = {
+           stop: () => {
+             var Gk;
+             return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
+           },
+           fade: (Gk, Qk, hk) => {
+             var ck;
+             return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
+           },
+           rate: Gk => {
+             var Qk;
+             return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
+           },
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L27` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L77-L79) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L27)

```diff
-         this.host = OE
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
+           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L29-L30` → after: `L81-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L81-L83) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L29-L30)

```diff
-       setHost(EE) {
-         this.host = null !== EE && void 0 !== EE ? EE : OE
+       play(kk, mk) {
+         const Gk = this.loadSound(this.stereoSounds, kk).play();
+         return Gk.setRelativeVolume(mk), Gk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L32-L33` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L85-L88) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L32-L33)

```diff
-       supports(EE) {
-         return this.host.tools.has(EE)
+       preload(kk) {
+         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
+         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
+         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L35-L36` → after: `L90-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L90-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L90-L106) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L35-L36)

```diff
-       downloadScene(EE, mE) {
-         return this.host.downloadScene(EE, mE)
+       preloadAtIdle(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
+         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
+         for (const hk of Gk) this.idlePreloads.add(hk);
+         const Qk = this.idlePreloadGeneration;
+         (0, jk.d)(Gk, {
+           ...mk,
+           Nm: () => Qk !== this.idlePreloadGeneration,
+           fetchFile: kk => {
+             this.idlePreloads.delete(kk);
+             try {
+               return this.preload(kk), Promise.resolve()
+             } catch (mk) {
+               return Promise.reject(mk)
+             }
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L38-L39` → after: `L108-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L108-L116) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L38-L39)

```diff
-       setAmbientLightIntensity(EE) {
-         return this.host.setAmbientLightIntensity(EE)
+       loadSound(kk, mk) {
+         const Gk = kk[mk];
+         if (Gk) return Gk;
+         const hk = this.makeSound(kk, mk);
+         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
+           var ck;
+           kk[xk] || this.makeSound(kk, xk)
+         }
+         return hk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L41-L42` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L118-L121) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L41-L42)

```diff
-       capturePhoto(EE, mE, XE) {
-         return this.host.capturePhoto(EE, mE, XE)
+       makeSound(kk, mk) {
+         (0, nk.e)(mk);
+         const Gk = new Uk(mk, dk.b.get("soundVolume"));
+         return kk[mk] = Gk, Gk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L44-L45` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L123-L124) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L44-L45)

```diff
-       snapshotNextFrame() {
-         return this.host.snapshotNextFrame()
+       freeSoundsAfterGame() {
+         (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L47-L50` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/275.js#L126-L129) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/275.js#L47-L50)

```diff
-     };
-     (0, uE._)((() => {
-       pE.setHost(OE)
-     }))
+       freeSounds() {
+         for (const [kk, mk] of Object.entries(this.stereoSounds)) !Zk.b.has((0, Qk.h)(kk)) && mk.loaded() && (mk.unloadOnceIdle(), delete this.stereoSounds[kk])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L6)

```diff
-   38627: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => uE
+   41995: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       GiftOpening: () => Hm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8` → after: `L8-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L1146) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L8)

```diff
-     const uE = new Set(["chunkBorders"])
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1424),
+       Hk = Gk(19),
+       Jk = Gk(1935),
+       dk = Gk(4504),
+       Zk = Gk(6948),
+       jk = Gk(1913),
+       Mk = Gk(1807),
+       nk = Gk(4204),
+       ek = Gk(4493),
+       Xk = Gk(4191),
+       Uk = Gk(1355),
+       gk = Gk(6090),
+       lk = Gk(1322);
+ ... (1123 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L10` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L1148) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L10)

```diff
-   38621: (EE, mE, XE) => {
+   38836: (kk, mk, Gk) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L12-L13` → after: `L1150-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L1150-L1151) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L12-L13)

```diff
-       coreDevTools: () => OE,
-       devTools: () => pE
+       soundManager: () => gk,
+       soundVolumes: () => Xk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L15` → after: `L1153-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L1153-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L1153-L1164) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L15)

```diff
-     var uE = XE(1661);
+     var Qk = Gk(13480),
+       hk = Gk(7847),
+       ck = Gk(13473),
+       xk = Gk(38839),
+       Hk = Gk(38873),
+       Jk = Gk(27),
+       dk = Gk(19),
+       Zk = Gk(38841),
+       jk = Gk(38843),
+       Mk = Gk(38849),
+       nk = Gk(38858),
+       ek = Gk(38871);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L17-L29` → after: `L1166-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L1166-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L1166-L1170) · [Before (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L17-L29)

```diff
-       tools: XE(38627).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L33-L56` → after: `L1221-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L1221-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/276.js#L1221-L1273) · [Before (L33-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/276.js#L33-L56)

```diff
-         this.host = OE
-       }
-       setHost(EE) {
-         this.host = null !== EE && void 0 !== EE ? EE : OE
-       }
-       supports(EE) {
-         return this.host.tools.has(EE)
-       }
-       downloadScene(EE, mE) {
-         return this.host.downloadScene(EE, mE)
-       }
-       setAmbientLightIntensity(EE) {
-         return this.host.setAmbientLightIntensity(EE)
-       }
-       capturePhoto(EE, mE, XE) {
-         return this.host.capturePhoto(EE, mE, XE)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
+           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
+         }))
+       }
+       play(kk, mk) {
+         const Gk = this.loadSound(this.stereoSounds, kk).play();
+         return Gk.setRelativeVolume(mk), Gk
+       }
+       preload(kk) {
+         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
+         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
+         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
+       }
+       preloadAtIdle(kk) {
+         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
+         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277];
+ export const ids = [275, 277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L6)

```diff
-   38639: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => BE
+   42019: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       openTeamRace: () => Pm,
+       showTeamRaceResult: () => Lm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L50` → after: `L9-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L84) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L8-L50)

```diff
-     var uE = XE(86),
-       OE = XE(38664),
-       pE = XE(25),
-       lE = XE(1530),
-       UE = XE(4636),
-       DE = XE(7252),
-       qE = XE(1993),
-       CE = XE(2930),
-       IE = XE(2001),
-       cE = XE(4216),
-       LE = XE(1991),
-       ME = XE(1640),
-       eE = XE(2306),
-       AE = XE(2936),
-       PE = XE(2978),
-       oE = XE(1441),
- ... (27 more removed lines; see GitHub link above)
+     Gk(4692), Gk(39316), Gk(39319);
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(68),
+       xk = Gk(1424),
+       Hk = Gk(1757),
+       Jk = Gk(5175),
+       dk = Gk(38836),
+       Zk = Gk(38809),
+       jk = Gk(4576),
+       Mk = Gk(4101),
+       nk = Gk(1807),
+       ek = Gk(3231),
+       Xk = Gk(1913),
+       Uk = Gk(1355),
+       gk = (Gk(5271), Gk(2672)),
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L52-L64` → after: `L86-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L86-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L86-L164) · [Before (L52-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L52-L64)

```diff
-       }
-       try {
-         OE = await EE(bE.g, {
-           code: XE,
-           trafficCode: uE
-         })
-       } catch (lE) {
-         return lE instanceof JE.d && 435 === lE.httpCode && lE.errorMessageForUser === bE.i ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", lE), {
-           ok: !1,
-           reason: "failed"
+       }), [dk]), (0, Dk.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, Dk.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: mk.teams.map(((kk, Qk) => {
+             let {
+               team: xk
+             } = kk;
+             return (0, Dk.jsxs)(ck.Fragment, {
+               children: [1 === Qk && (0, Dk.jsx)("div", {
+                 className: "TeamRaceVs",
+                 children: Gk("teamRace:vs")
+               }), (0, Dk.jsxs)("div", {
+                 className: hk()("TeamRaceCrest", wk(xk), {
+                   TeamRaceCrestOwn: xk === mk.own.team
+                 }),
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L67-L100` → after: `L167-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L167-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L167-L208) · [Before (L67-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L67-L100)

```diff
-       const pE = function(EE) {
-         if ("object" !== typeof EE || null === EE) return null;
-         const mE = EE;
-         if (!0 === mE.ok) {
-           if ("number" !== typeof mE.gems || "number" !== typeof mE.balance) return null;
-           const EE = {
-             ok: !0,
-             gems: mE.gems,
-             balance: mE.balance
-           };
-           return !0 === mE.alreadyRedeemed ? {
-             ...EE,
-             alreadyRedeemed: !0
-           } : EE
-         }
-         if (!1 !== mE.ok || "string" !== typeof mE.reason) return null;
- ... (18 more removed lines; see GitHub link above)
+       return (0, Dk.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, Dk.jsx)(nk.c, {
+           name: "hourglass"
+         }), (0, Dk.jsx)(vk.d, {
+           toTime: mk.endsAtMs,
+           short: !0
+         })]
+       })
+     }
+     const bk = "nova",
+       tk = "hands_0";
+ 
+     function Bk(kk) {
+       var mk;
+       return null !== (mk = kk.hyperPack) && void 0 !== mk ? mk : null
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L102-L112` → after: `L210-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L210-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L210-L218) · [Before (L102-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L102-L112)

```diff
-       }(OE);
-       return null === pE ? (console.error("Redeeming a gift card got an answer it can't read:", OE), {
-         ok: !1,
-         reason: "failed"
-       }) : pE
-     }
-     var zE = XE(38634),
-       QE = XE(38656),
-       SE = XE(1412);
-     const iE = 6e4,
-       sE = 5e3;
+       }
+       const {
+         pack: xk,
+         cut: Hk
+       } = Nk(kk, mk), dk = null !== (Gk = null === xk ? null : null === (Qk = (0, Jk.m)(xk)) || void 0 === Qk ? void 0 : Qk.cosmetics) && void 0 !== Gk ? Gk : Ck.c[bk].cosmetics;
+       return Hk ? {
+         shoes: dk.shoes
+       } : dk
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L115` → after: `L221-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L221-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L221-L271) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L115)

```diff
-       return null === (0, OE.j)(EE) && EE.replace(/[\s-]/g, "").length >= OE.b
+       var mk;
+       let {
+         prizes: Gk,
+         piece: Qk,
+         className: ck,
+         onOpen: Hk
+       } = kk;
+       const {
+         t: Jk
+       } = (0, xk.F)(), {
+         pack: dk,
+         cut: Zk
+       } = Nk(Gk, Qk), jk = "gloves" === Qk ? function(kk) {
+         var mk, Gk;
+         const Qk = Bk(kk);
+         return null !== (mk = null !== (Gk = null === Qk ? null : (0, Pk.b)(Qk)) && void 0 !== Gk ? Gk : (0, Pk.d)("hands", tk)) && void 0 !== mk ? mk : (0, Tk.i)(bk)
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L120-L121` → after: `L276-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L276-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L276-L307) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L120-L121)

```diff
-         initialCode: mE,
-         onSpend: XE
+         prizes: mk,
+         piece: Gk,
+         name: Qk
+       } = kk;
+       const hk = Ak(mk, Gk);
+       return (0, Dk.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": Qk,
+         children: (0, Dk.jsx)(Ik.e, {
+           outfit: hk,
+           fallback: (0, Dk.jsx)(zk, {
+             prizes: mk,
+             piece: Gk,
+             className: "TeamRaceHeroWornFallback"
+           })
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L125-L134` → after: `L311-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L311-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L311-L347) · [Before (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L125-L134)

```diff
-       } = (0, lE.F)(), HE = function() {
-         const EE = (0, zE.c)(),
-           [mE, XE] = (0, uE.useState)(!1);
-         return (0, uE.useEffect)((() => {
-           if (null !== EE) return;
-           const mE = setTimeout((() => {
-             XE(!0)
-           }), sE);
-           return () => {
-             clearTimeout(mE)
+       } = (0, xk.F)(), jk = (0, ck.useRef)(null);
+       return (0, Sk.c)(jk), (0, Dk.jsxs)("div", {
+         className: hk()("TeamRaceHero", {
+           TeamRaceHeroReveal: Qk
+         }),
+         children: [(0, Dk.jsx)("div", {
+           ref: jk,
+           className: "TeamRaceRays",
+           "aria-hidden": !0
+         }), Qk && (0, Dk.jsx)(rk, {}), Qk && Fk(mk, Gk) ? (0, Dk.jsx)(yk, {
+           prizes: mk,
+           piece: Gk,
+           name: Jk
+         }) : (0, Dk.jsx)(zk, {
+           prizes: mk,
+           piece: Gk,
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L136-L153` → after: `L349-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L349-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L349-L631) · [Before (L136-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L136-L153)

```diff
-         }), [EE]), null !== EE && void 0 !== EE ? EE : mE ? "on" : null
-       }(), {
-         userContext: hE,
-         isUserContextUpdating: BE
-       } = (0, oE.d)(), {
-         gameState: fE
-       } = (0, pE.m)(["gameState"]), KE = (0, PE.c)(), [gE, WE] = (0, uE.useState)((() => function(EE) {
-         if (null === EE) return "";
-         const mE = (0, OE.j)(EE);
-         return null === mE ? EE : (0, OE.f)(mE)
-       }(mE))), [xE, NE] = (0, uE.useState)({
-         kind: "enter"
-       }), [FE, wE] = (0, uE.useState)(!1), [GE, vE] = (0, uE.useState)(null), [nE, VE] = (0, uE.useState)(null), [YE, kE] = (0, uE.useState)(0), rE = (0, uE.useRef)(null), ZE = (0, uE.useRef)(new Set), dE = (0, OE.j)(gE), aE = hE.isLoggedIn();
-       (0, uE.useEffect)((() => {
-         vE(null)
-       }), [aE]), (0, uE.useEffect)((() => {
- ... (2 more removed lines; see GitHub link above)
+         }, mk)))
+       })
+     }
+ 
+     function sk(kk) {
+       let {
+         team: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)();
+       return (0, Dk.jsxs)("span", {
+         className: hk()("TeamRaceBadge", wk(mk)),
+         children: [(0, Dk.jsx)(nk.c, {
+           name: "award"
+         }), Gk("teamRace:profileBadge")]
+ ... (267 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L159-L170` → after: `L634-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L634-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L634-L716) · [Before (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L159-L170)

```diff
-       }), [nE]);
-       const tE = null === GE || void 0 === GE ? void 0 : GE.reason;
-       if ((0, uE.useEffect)((() => {
-           var EE, mE;
-           "enter" === xE.kind && "invalid" === tE && (null === (EE = rE.current) || void 0 === EE || EE.focus(), null === (mE = rE.current) || void 0 === mE || mE.select())
-         }), [xE.kind, tE]), "on" !== HE) return (0, SE.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         children: [(0, SE.jsx)(ME.b, {
-           children: bE("giftCardRedeem:title")
-         }), null === HE ? (0, SE.jsx)(IE.b, {}) : (0, SE.jsx)("div", {
-           className: "GiftCardRedeemText",
-           children: bE("offSite" === HE ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+       }), function(kk) {
+         Qk({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mk,
+           piece: kk
+         })
+       }]
+     }
+ 
+     function em(kk) {
+       let {
+         race: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, xk.F)(), {
+         team: Qk,
+ ... (67 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L173-L202` → after: `L719-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L719-L724) · [Before (L173-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L173-L202)

```diff
-       async function Em() {
-         if (null === dE || FE) return;
-         wE(!0), vE(null);
-         const EE = await
-         function(EE) {
-           return jE(((EE, mE) => (0, yE.postJsonWithMetricsCookiesAndJsonResponse)(`${TE.clientSideServerUrls.indexUrl}${EE}`, mE, {
-             retries: 1,
-             onFailedAttempt: EE => {
-               if (!(EE instanceof JE.d && 401 === EE.httpCode)) throw EE
-             }
-           })), (async () => await (await yE.userContextManager.getCurrentUserContext()).getTrafficCode()), EE)
-         }(dE), mE = !0 === EE.ok ? null : EE, XE = "failed" === (null === mE || void 0 === mE ? void 0 : mE.reason) && !0 !== mE.unsent;
-         if ((null === mE || XE) && UE.premiumCurrencyWalletStore.refresh(), KE.current) {
-           if (wE(!1), XE && ZE.current.add(dE), !0 === EE.ok) {
-             const mE = !0 === EE.alreadyRedeemed && !ZE.current.has(dE);
-             return ZE.current.delete(dE), NE({
- ... (14 more removed lines; see GitHub link above)
+       return (0, Dk.jsxs)("li", {
+         ref: Zk,
+         className: hk()("TeamRaceRow", {
+           TeamRaceRowOpen: Hk,
+           TeamRaceRowBadgePlace: "top" === gk,
+           TeamRaceRowLastBadgePlace: Mk === mk.topPlaces
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L204-L205` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L726-L729) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L204-L205)

```diff
-         Xm = (0, SE.jsx)(AE.e, {
-           disabled: FE,
+         children: [pk ? (0, Dk.jsx)("button", {
+           type: "button",
+           className: hk()(Pk, "TeamRaceRowButton"),
+           "aria-expanded": Hk,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L207-L209` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L731) · [Before (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L207-L209)

```diff
-             vE(null), NE({
-               kind: "enter"
-             })
+             Jk(ck)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L211-L226` → after: `L733-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L733-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L733-L744) · [Before (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L211-L226)

```diff
-           children: bE("giftCardRedeem:changeCode")
-         });
-       if ("done" === xE.kind) return (0, SE.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, SE.jsx)(qE.b, {
-           showSignal: YE
-         }), xE.alreadyRedeemed ? (0, SE.jsxs)(SE.Fragment, {
-           children: [(0, SE.jsx)(ME.b, {
-             children: bE("giftCardRedeem:title")
-           }), (0, SE.jsx)("div", {
-             className: "GiftCardRedeemText",
-             children: bE("giftCardRedeem:alreadyRedeemed")
-           })]
-         }) : (0, SE.jsxs)(SE.Fragment, {
-           children: [(0, SE.jsx)(ME.b, {
-             children: bE("giftCardRedeem:doneTitle")
+           children: ik
+         }) : (0, Dk.jsx)("div", {
+           className: Pk,
+           children: ik
+         }), pk && Hk && (0, Dk.jsxs)("div", {
+           className: "TeamRaceRowPrize",
+           children: [(0, Dk.jsx)(zk, {
+             prizes: qk,
+             piece: Ck,
+             onOpen: () => {
+               dk(Ck, Gk)
+             }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L228-L230` → after: `L746-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L746-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L746-L778) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L228-L230)

```diff
-             className: "GiftCardRedeemAdded",
-             children: ["+", (0, SE.jsx)(cE.f, {
-               amount: xE.gems
+             className: "TeamRaceRowPrizeText",
+             children: [(0, Dk.jsx)("span", {
+               className: "TeamRaceRowPrizeName SmallTextBold",
+               children: mm(jk, qk, Ck)
+             }), "top" === gk && (0, Dk.jsxs)("span", {
+               className: "TeamRaceRowPrizeBadge SmallTextBold",
+               children: [(0, Dk.jsx)(nk.c, {
+                 name: "award"
+               }), " ", jk("teamRace:profileBadge")]
+             }), (0, Dk.jsxs)("span", {
+               className: "TeamRaceRowPrizeWho",
+               children: ["rest" === gk && jk("teamRace:bootsGoTo", {
+                 team: Rk
+               }), "rest" !== gk && "skin" === Ck && jk("teamRace:skinGoesTo", {
+                 team: Rk,
+                 places: mk.prizePlaces
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L233-L245` → after: `L781-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L781-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L781-L820) · [Before (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L233-L245)

```diff
-         }), (0, SE.jsxs)("div", {
-           className: "GiftCardRedeemBalance SmallTextBold",
-           children: [bE("giftCardRedeem:balance"), " ", (0, SE.jsx)(cE.f, {
-             amount: xE.balance
-           })]
-         }), (0, SE.jsx)(LE.o, {
-           className: "GiftCardRedeemPrimary",
-           onClick: XE,
-           children: bE("giftCardRedeem:spend")
-         }), (0, SE.jsx)(AE.e, {
-           onClick: () => {
-             WE(""), NE({
-               kind: "enter"
+         })]
+       })
+     }
+ 
+     function lm(kk) {
+       let {
+         race: mk,
+         teamState: Gk,
+         share: Qk,
+         lists: Hk,
+         shown: Jk,
+         openPrize: dk,
+         openKey: Zk,
+         setOpenKey: jk,
+         scrollMemory: Mk
+       } = kk;
+ ... (24 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L248` → after: `L835-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L835-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L835-L870) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L248)

```diff
-           children: bE("giftCardRedeem:another")
+           children: Xk.map((kk => (0, Dk.jsx)(gm, {
+             race: mk,
+             team: ek,
+             row: {
+               place: kk.place,
+               superGems: kk.superGems,
+               isOwn: kk.isOwn,
+               player: kk.player
+             },
+             rowKey: kk.place,
+             open: Zk === kk.place,
+             toggle: Uk,
+             openPrize: dk,
+             rowRef: kk.isOwn ? Ck : void 0
+           }, kk.place)))
+         }), pk && (0, Dk.jsxs)("div", {
+ ... (20 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L250-L255` → after: `L872-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L872-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L872-L897) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L250-L255)

```diff
-       });
-       if ("confirm" === xE.kind && (BE || !aE)) return (0, SE.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         children: [(0, SE.jsx)(ME.b, {
-           children: bE("giftCardRedeem:loginTitle")
-         }), BE ? (0, SE.jsx)(IE.b, {}) : (0, SE.jsxs)(SE.Fragment, {
+       })
+     }
+ 
+     function pm(kk) {
+       let {
+         race: mk,
+         lists: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, xk.F)(), [Hk, Jk] = (0, ck.useState)(mk.own.team), [dk, Zk] = nm(mk, mk.own.team), [jk, Mk] = (0, ck.useState)({
+         sun: null,
+         moon: null
+       }), nk = (kk, mk) => {
+         Mk((Gk => ({
+           ...Gk,
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L257-L260` → after: `L899-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L899-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L899-L902) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L257-L260)

```diff
-             className: "GiftCardRedeemText",
-             children: bE("giftCardRedeem:loginText")
-           }), (0, SE.jsx)(CE.e, {
-             showProgressUpdateMessage: !1
+             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+             children: Qk("teamRace:leaderboard")
+           }), null === mk.result && (0, Dk.jsx)(Kk, {
+             race: mk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L262-L294` → after: `L904-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L904-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L904-L920) · [Before (L262-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L262-L294)

```diff
-         }), Xm]
-       });
-       if ("confirm" === xE.kind && null !== dE) {
-         const EE = hE.getPlayerName();
-         return (0, SE.jsxs)("div", {
-           className: "GiftCardRedeemStep",
-           children: [(0, SE.jsx)(ME.b, {
-             children: bE("giftCardRedeem:title")
-           }), (0, SE.jsx)("div", {
-             className: "GiftCardRedeemText",
-             children: bE("giftCardRedeem:confirmTo", {
-               name: EE
-             })
-           }), (0, SE.jsx)("div", {
-             className: "GiftCardRedeemCode",
-             children: (0, OE.f)(dE)
- ... (17 more removed lines; see GitHub link above)
+         }), (0, Dk.jsx)(jm.d, {
+           className: "TeamRaceTabs",
+           ariaLabel: Qk("teamRace:teamTabs"),
+           value: Hk,
+           onChange: Jk,
+           options: mk.teams.map(((kk, mk) => {
+             let {
+               team: Gk
+             } = kk;
+             return {
+               value: Gk,
+               label: (0, Dk.jsxs)(Dk.Fragment, {
+                 children: [(0, Dk.jsx)(Ek, {
+                   team: Gk
+                 }), " ", Qk("teamRace:share", {
+                   share: Xk[mk]
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L296-L303` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L922) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L296-L303)

```diff
-             })]
-           })]
-         })
-       }
-       const um = null !== dE && dE !== nE,
-         Om = () => {
-           um && (vE(null), NE({
-             kind: "confirm"
+             }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L305-L332` → after: `L924-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L924-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L924-L941) · [Before (L305-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L305-L332)

```diff
-         };
-       return (0, SE.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, SE.jsx)(ME.b, {
-           children: bE("giftCardRedeem:title")
-         }), (0, SE.jsx)(eE.e, {
-           className: "GiftCardRedeemInput",
-           domRef: rE,
-           defaultValue: gE,
-           placeholderText: bE("giftCardRedeem:codePlaceholder"),
-           ariaLabel: bE("giftCardRedeem:codeLabel"),
-           maxLength: 32,
-           autoCapitalize: "characters",
-           autoCorrect: "off",
-           enterKeyHint: "go",
- ... (12 more removed lines; see GitHub link above)
+         }), (0, Dk.jsx)("div", {
+           className: "SeasonGifting TeamRaceLists",
+           children: mk.teams.map(((kk, Qk) => (0, Dk.jsx)("div", {
+             className: hk()("TeamRaceListSlot", {
+               TeamRaceListShown: kk.team === Hk
+             }),
+             children: (0, Dk.jsx)(lm, {
+               race: mk,
+               teamState: kk,
+               share: Xk[Qk],
+               lists: Gk,
+               shown: kk.team === Hk,
+               openPrize: Zk,
+               openKey: jk[kk.team],
+               setOpenKey: nk,
+               scrollMemory: ek.current
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L336-L343` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L945-L946) · [Before (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L336-L343)

```diff
-   },
-   38634: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => pE,
-       d: () => lE
-     });
-     var uE = XE(129),
-       OE = XE(4188);
+     var qm = Gk(7144),
+       Cm = Gk(7147);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L345-L348` → after: `L948-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L948-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L948-L951) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L345-L348)

```diff
-     function pE() {
-       const EE = uE.featureFlags.isOwnTopLevelSite,
-         mE = OE.c.useAnswer(EE);
-       return EE ? null === mE ? null : mE ? "on" : "off" : "offSite"
+     function om(kk) {
+       (0, ck.useEffect)((() => {
+         kk && dk.soundManager.play("exp_levelup", .6)
+       }), [kk])
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L351-L352` → after: `L954-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L954-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L954-L979) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L351-L352)

```diff
-     function lE() {
-       return "on" === pE()
+     function Rm(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       Hk.NotificationProvider.showCustomPopup({
+         body: kk,
+         middleScreenPopupClassName: hk()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: mk
+         }),
+         unlockPointerKey: "teamRace"
+       })
+     }
+ 
+     function Pm(kk, mk) {
+       null !== kk.result ? ((0, qm.e)("result", kk.raceId, mk), Lm(kk, kk.result, !0)) : (0, qm.b)("intro", kk.raceId, mk) ? im(kk) : ((0, qm.e)("intro", kk.raceId, mk), Rm((mk => (0, Dk.jsx)(Tm, {
+         race: kk,
+         close: mk
+       }))))
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L364-L367` → after: `L983-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L983-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L983-L986) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L364-L367)

```diff
-       return new Date(EE).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
-       })
+       Rm((mk => (0, Dk.jsx)(Dm, {
+         opened: kk,
+         close: mk
+       })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L371-L374` → after: `L990-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L990-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L990-L998) · [Before (L371-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L371-L374)

```diff
-       const mE = new Date(EE);
-       return mE.toDateString() === (new Date).toDateString() ? mE.toLocaleTimeString(void 0, {
-         timeStyle: "short"
-       }) : OE(EE)
+       let {
+         opened: mk
+       } = kk;
+       const Gk = (0, Cm.b)(!0, !0),
+         Qk = "loaded" === Gk.status && Gk.race.raceId === mk.raceId;
+       return (0, Dk.jsx)(pm, {
+         race: Qk ? Gk.race : mk,
+         lists: Qk ? "loaded" : "loading" === Gk.status ? "loading" : "error"
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L377-L398` → after: `L1001-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1001-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L1001-L1060) · [Before (L377-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L377-L398)

```diff
-     function lE(EE, mE) {
-       switch (mE.reason) {
-         case "notYetRedeemable":
-           return EE("giftCardRedeem:notYetRedeemable", {
-             time: OE(mE.redeemableAt)
-           });
-         case "verifyHuman":
-           return EE("accountRecovery:verifyHuman");
-         case "tooFast":
-           return EE(uE.i);
-         case "rateLimited":
-         case "dailyLimit":
-           return EE(`giftCardRedeem:${mE.reason}`, {
-             time: pE(mE.retryAt)
-           });
-         case "invalid":
- ... (6 more removed lines; see GitHub link above)
+     function Tm(kk) {
+       let {
+         race: mk,
+         close: Gk
+       } = kk;
+       const {
+         t: Qk,
+         selectedLanguage: ck
+       } = (0, xk.F)(), Hk = mk.own.team, Jk = ak(Qk, Hk), [dk, Zk] = nm(mk, Hk);
+       if (om(!0), null !== dk) return dk;
+       const jk = kk => (0, xk.e)(ck.code, "teamRace:dates", kk, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, Dk.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+ ... (44 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L402` → after: `L1064-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1064-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L1064-L1089) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L402)

```diff
-       return "invalid" === EE.reason || "notYetRedeemable" === EE.reason
+       let {
+         race: mk,
+         close: Gk,
+         from: Qk
+       } = kk;
+       const {
+         t: hk
+       } = (0, xk.F)();
+       return (0, Dk.jsxs)(Xk.ab, {
+         className: "TeamRaceLeaderboardLink",
+         analyticsClick: {
+           id: "team_race.leaderboard",
+           value: Qk
+         },
+         onClick: () => {
+           Gk(),
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L418` → after: `L1093-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1093-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L1093-L1131) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L418)

```diff
-       return "notRequired" !== (null === EE || void 0 === EE ? void 0 : EE.cancellationWaiver)
+       let {
+         race: mk,
+         close: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, xk.F)(), {
+         team: ck,
+         superGems: Hk,
+         place: Jk
+       } = mk.own, dk = ak(Qk, ck);
+       return (0, Dk.jsxs)("div", {
+         className: hk()("TeamRaceYou SmallTextBold", wk(ck)),
+         children: [(0, Dk.jsxs)("span", {
+           className: "TeamRaceYouScore",
+           children: [(0, Dk.jsx)(uk.b, {
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L420-L421` → after: `L1133-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1133-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L1133-L1185) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L420-L421)

```diff
-     const UE = {
-       cancellationWaiver: "1"
+ 
+     function Dm(kk) {
+       let {
+         opened: mk,
+         close: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, xk.F)(), hk = function(kk) {
+         const mk = (0, Cm.b)(!0);
+         return "loaded" === mk.status && mk.race.raceId === kk.raceId ? mk.race : kk
+       }(mk), [ck, Hk] = nm(hk, hk.own.team);
+       return null !== ck ? ck : (0, Dk.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, Dk.jsxs)("div", {
+           className: "TeamRaceHead",
+ ... (37 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L435-L439` → after: `L1189-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1189-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L1189-L1213) · [Before (L435-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L435-L439)

```diff
-       const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (mE.length !== OE) return null;
-       for (const XE of mE)
-         if (!uE.includes(XE)) return null;
-       return mE
+       let {
+         race: mk,
+         result: Gk,
+         className: Qk
+       } = kk;
+       const {
+         t: ck
+       } = (0, xk.F)(), {
+         team: Hk,
+         superGems: Jk,
+         place: dk
+       } = mk.own, Zk = !(Gk.winningTeam === Hk ? "top" === Gk.ownPrize || "skin" === Gk.ownPrize : "rest" === Gk.ownPrize) && null !== dk && dk <= mk.prizePlaces, jk = null !== dk && !Zk;
+       return (0, Dk.jsxs)("span", {
+         className: hk()("TeamRaceFinalScore", Qk, wk(Hk)),
+         children: [(0, Dk.jsx)(Qm, {
+           labelKey: "teamRace:yourScore",
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L443-L445` → after: `L1217-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L1217-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/277.js#L1217-L1460) · [Before (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/277.js#L443-L445)

```diff
-       const mE = [];
-       for (let XE = 0; XE < EE.length; XE += pE) mE.push(EE.slice(XE, XE + pE));
-       return mE.join("-")
+       let {
+         race: mk,
+         result: Gk,
+         close: Qk,
+         sting: ck
+       } = kk;
+       const {
+         t: Hk
+       } = (0, xk.F)(), {
+         winningTeam: dk,
+         ownPrize: ek,
+         restPrizeTo: gk
+       } = Gk, {
+         team: lk,
+         superGems: pk
+       } = mk.own, qk = dk === lk, Ck = mk.prizes[lk], Rk = ak(Hk, lk), Pk = km(null !== ek && void 0 !== ek ? ek : "skin", Ck), Lk = mm(Hk, Ck, Pk), ik = null === ek ? null : "boots" === Pk ? Ck.restPack : Ck.topPack, Ik = qk && "rest" === ek && !0 === Gk.ownHyperPiece, {
+ ... (228 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   42317: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => Hm
+   38875: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       encode: () => Ek
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L192` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L16) · [Before (L8-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L192)

```diff
-     XE(42319);
-     var uE = XE(2151),
-       OE = XE(1530),
-       pE = XE(7327),
-       lE = XE(6179),
-       UE = XE(2050),
-       DE = XE(38921),
-       qE = XE(1607),
-       CE = (XE(5006), XE(86)),
-       IE = XE(1392),
-       cE = XE.n(IE),
-       LE = XE(5016),
-       ME = XE(5026),
-       eE = XE(1991),
-       AE = XE(6828),
-       PE = XE(1640),
- ... (169 more removed lines; see GitHub link above)
+     var Qk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(Qk || {});
+     const hk = [1, 0],
+       ck = [2, 3],
+       xk = [3, 2],
+       Hk = {
+         L: [0, 1],
+         M: hk,
+         Q: ck,
+         H: xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L194-L201` → after: `L18-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L18-L54) · [Before (L194-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L194-L201)

```diff
-       NE = [3e3, 6e3, 12e3, 24e3];
- 
-     function FE(EE, mE) {
-       const XE = mE.filter((mE => void 0 !== mE.intentId && EE.includes(mE.intentId))),
-         uE = new Set(XE.map((EE => EE.intentId)));
-       return {
-         bought: XE,
-         unlisted: EE.filter((EE => !uE.has(EE)))
+       Jk = /^\d*$/,
+       dk = /^[A-Z0-9 $%*+./:-]*$/,
+       Zk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       jk = 1,
+       Mk = 40,
+       nk = [
+         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
+         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
+         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
+         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
+       ],
+       ek = [
+         [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
+         [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
+         [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
+         [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L203-L259` → after: `L56-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L56-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L56-L93) · [Before (L203-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L203-L259)

```diff
-     }
- 
-     function wE(EE) {
-       let {
-         card: mE
-       } = EE;
-       const {
-         t: XE
-       } = (0, OE.F)(), uE = mE.gems.toLocaleString();
-       return (0, TE.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, TE.jsx)("span", {
-           className: "SmallTextBold",
-           children: XE("giftCard:codeGems", {
-             gems: uE
-           })
- ... (41 more removed lines; see GitHub link above)
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(kk, mk) {
+         return kk >= 0 && kk < this.size && mk >= 0 && mk < this.size && this.modules[mk][kk]
+       }
+       drawFunctionPatterns() {
+         for (let Gk = 0; Gk < this.size; Gk++) this.setFunctionModule(6, Gk, Gk % 2 === 0, Qk.Timing), this.setFunctionModule(Gk, 6, Gk % 2 === 0, Qk.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const kk = this.getAlignmentPatternPositions(),
+           mk = kk.length;
+         for (let Gk = 0; Gk < mk; Gk++)
+           for (let Qk = 0; Qk < mk; Qk++) 0 === Gk && 0 === Qk || 0 === Gk && Qk === mk - 1 || Gk === mk - 1 && 0 === Qk || this.drawAlignmentPattern(kk[Gk], kk[Qk]);
+         this.drawFormatBits(0), this.drawVersion()
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L261-L337` → after: `L95-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L95-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L95-L139) · [Before (L261-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L261-L337)

```diff
-       }), [IE, mE]);
-       const {
-         bought: PE,
-         unlisted: oE
-       } = FE(mE, null !== uE && void 0 !== uE ? uE : []), JE = PE.filter((EE => "active" === EE.status)).sort(((EE, mE) => mE.purchasedAt - EE.purchasedAt)), yE = (lE ? mE : null === uE ? [] : oE).at(-1);
-       return (0, TE.jsxs)("section", {
-         className: "GiftCardCodes",
-         children: [(0, TE.jsx)("h2", {
-           children: XE("giftCard:codesTitle")
-         }), JE.length > 0 && (0, TE.jsx)("p", {
-           className: "GiftCardCodesLead",
-           children: XE("giftCard:codesLead")
-         }), void 0 !== yE && (0, TE.jsxs)(TE.Fragment, {
-           children: [(0, TE.jsx)(ME.e, {
-             notice: {
-               kind: "info",
- ... (61 more removed lines; see GitHub link above)
+       }
+       drawFinderPattern(kk, mk) {
+         for (let Gk = -4; Gk <= 4; Gk++)
+           for (let hk = -4; hk <= 4; hk++) {
+             const ck = Math.max(Math.abs(hk), Math.abs(Gk)),
+               xk = kk + hk,
+               Hk = mk + Gk;
+             xk >= 0 && xk < this.size && Hk >= 0 && Hk < this.size && this.setFunctionModule(xk, Hk, 2 !== ck && 4 !== ck, Qk.Position)
+           }
+       }
+       drawAlignmentPattern(kk, mk) {
+         for (let Gk = -2; Gk <= 2; Gk++)
+           for (let hk = -2; hk <= 2; hk++) this.setFunctionModule(kk + hk, mk + Gk, 1 !== Math.max(Math.abs(hk), Math.abs(Gk)), Qk.Alignment)
+       }
+       setFunctionModule(kk, mk, Gk) {
+         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk.Function;
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L339-L351` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L141-L145) · [Before (L339-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L339-L351)

```diff
-       }().catch((EE => {
-         throw tE = null, EE
-       })), tE
-     }
- 
-     function mm(EE, mE, XE) {
-       var uE;
-       return {
-         definition: EE,
-         tier: null !== (uE = aE.get(EE.sku)) && void 0 !== uE ? uE : 0,
-         bonusPercent: (0, VE.i)(EE.usdPrice, EE.gems),
-         package: mE,
-         price: XE
+         const Zk = [];
+         for (let jk = 0; jk < Jk[0].length; jk++) Jk.forEach(((kk, mk) => {
+           (jk !== Hk - hk || mk >= xk) && Zk.push(kk[jk])
+         }));
+         return Zk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L353-L379` → after: `L147-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L147-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L147-L157) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L353-L379)

```diff
-     }
-     var Xm = XE(4711),
-       um = XE(460);
-     const Om = {
-       day: um.f,
-       week: 7 * um.f
-     };
-     um.g;
- 
-     function pm(EE, mE) {
-       const XE = Om[EE];
-       return (Math.floor(mE / XE) + 1) * XE
-     }
-     var lm = XE(4838),
-       Um = XE(4792),
-       Dm = XE(4856),
- ... (11 more removed lines; see GitHub link above)
+       drawCodewords(kk) {
+         if (kk.length !== Math.floor(uk(this.version) / 8)) throw new RangeError("Invalid argument");
+         let mk = 0;
+         for (let Gk = this.size - 1; Gk >= 1; Gk -= 2) {
+           6 === Gk && (Gk = 5);
+           for (let Qk = 0; Qk < this.size; Qk++)
+             for (let hk = 0; hk < 2; hk++) {
+               const ck = Gk - hk,
+                 xk = 0 === (Gk + 1 & 2) ? this.size - 1 - Qk : Qk;
+               !this.types[xk][ck] && mk < 8 * kk.length && (this.modules[xk][ck] = gk(kk[mk >>> 3], 7 - (7 & mk)), mk++)
+             }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L382-L402` → after: `L160-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L160-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L160-L202) · [Before (L382-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L382-L402)

```diff
-     }
- 
-     function Mm() {
-       const EE = (0, Dm.d)(),
-         [mE, XE] = (0, CE.useState)(null),
-         [uE, OE] = (0, CE.useState)([]),
-         [pE, lE] = (0, CE.useState)((() => cm)),
-         [UE] = (0, CE.useState)((() => new lm.b(kE.getBillingClient, kE.addPurchaseRecordOrTimerListener))),
-         DE = (0, CE.useRef)(new Set),
-         qE = (0, CE.useRef)(!1);
- 
-       function IE(EE) {
-         OE((mE => mE.includes(EE) ? mE : [...mE, EE]))
-       }(0, CE.useEffect)((() => {
-         qE.current = !0;
-         const EE = UE.listen(),
- ... (5 more removed lines; see GitHub link above)
+       applyMask(kk) {
+         if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
+         for (let mk = 0; mk < this.size; mk++)
+           for (let Gk = 0; Gk < this.size; Gk++) {
+             let Qk;
+             switch (kk) {
+               case 0:
+                 Qk = (Gk + mk) % 2 === 0;
+                 break;
+               case 1:
+                 Qk = mk % 2 === 0;
+                 break;
+               case 2:
+                 Qk = Gk % 3 === 0;
+                 break;
+               case 3:
+ ... (27 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L404-L495` → after: `L204-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L204-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L204-L214) · [Before (L404-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L404-L495)

```diff
-       }), [UE]);
-       const cE = void 0 !== (null === mE || void 0 === mE ? void 0 : mE.pendingIntentId);
-       return {
-         buyHeld: EE || cE,
-         notice: mE,
-         boughtIntentIds: uE,
-         waiverRefused: pE,
-         buy: async function(EE, mE) {
-           XE(null), qm.n.DI("purchaseStarted", {
-             product: EE.productId
-           });
-           const uE = await async function(EE, mE, XE, uE) {
-             try {
-               const {
-                 intentId: OE
-               } = await EE.purchasePackage(mE, {
- ... (76 more removed lines; see GitHub link above)
+         for (let Qk = 0; Qk < this.size; Qk++) {
+           let mk = !1,
+             Gk = 0;
+           const hk = [0, 0, 0, 0, 0, 0, 0];
+           for (let ck = 0; ck < this.size; ck++) this.modules[ck][Qk] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[ck][Qk], Gk = 1);
+           kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
+         }
+         for (let Qk = 0; Qk < this.size - 1; Qk++)
+           for (let mk = 0; mk < this.size - 1; mk++) {
+             const Gk = this.modules[Qk][mk];
+             Gk === this.modules[Qk][mk + 1] && Gk === this.modules[Qk + 1][mk] && Gk === this.modules[Qk + 1][mk + 1] && (kk += 3)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L497` → after: `L216-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L216-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L216-L228) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L497)

```diff
-           return !1
+         let mk = 0;
+         for (const Qk of this.modules) mk = Qk.reduce(((kk, mk) => kk + (mk ? 1 : 0)), mk);
+         const Gk = this.size * this.size;
+         return kk += 10 * (Math.ceil(Math.abs(20 * mk - 10 * Gk) / Gk) - 1), kk
+       }
+       getAlignmentPatternPositions() {
+         if (1 === this.version) return [];
+         {
+           const kk = Math.floor(this.version / 7) + 2,
+             mk = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
+             Gk = [6];
+           for (let Qk = this.size - 7; Gk.length < kk; Qk -= mk) Gk.splice(1, 0, Qk);
+           return Gk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L502-L506` → after: `L244-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L244-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L244-L258) · [Before (L502-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L502-L506)

```diff
-     function em(EE) {
-       const mE = Math.max(1, EE);
-       return {
-         "--gift-card-columns": mE,
-         "--gift-card-phone-columns": 4 === mE ? 2 : mE
+     function Uk(kk, mk, Gk) {
+       if (mk < 0 || mk > 31 || kk >>> mk !== 0) throw new RangeError("Value out of range");
+       for (let Qk = mk - 1; Qk >= 0; Qk--) Gk.push(kk >>> Qk & 1)
+     }
+ 
+     function gk(kk, mk) {
+       return 0 !== (kk >>> mk & 1)
+     }
+     class lk {
+       constructor(kk, mk, Gk) {
+         if (this.mode = kk, this.numChars = mk, this.bitData = Gk, mk < 0) throw new RangeError("Invalid argument");
+         this.bitData = Gk.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L510-L616` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L265-L266) · [Before (L510-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L510-L616)

```diff
-     function Am() {
-       const {
-         t: EE
-       } = (0, OE.F)(), {
-         onSale: mE,
-         cards: XE,
-         waiverRequired: uE
-       } = function() {
-         var EE, mE;
-         const [XE, uE] = (0, CE.useState)(null), [OE, pE] = (0, CE.useState)(!0), [lE, UE] = (0, CE.useState)(0);
-         (0, CE.useEffect)((() => {
-           let EE, mE = !1;
-           return Em().then((EE => {
-             mE || (uE(EE), pE(!1))
-           }), (XE => {
-             console.warn("Billing: loading the gift card offering failed, so the page shows US list prices until it loads:", XE), mE || (pE(!1), EE = setTimeout((() => {
- ... (91 more removed lines; see GitHub link above)
+     function Rk(kk, mk) {
+       return kk[Math.floor((mk + 7) / 17) + 1]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L622-L647` → after: `L269-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L269-L272) · [Before (L622-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L622-L647)

```diff
-     function Tm() {
-       const {
-         t: EE
-       } = (0, OE.F)(), [mE, XE] = (0, CE.useState)(!1);
-       return (0, TE.jsxs)(TE.Fragment, {
-         children: [(0, TE.jsx)(om.e, {
-           onClick: () => {
-             XE(!0)
-           },
-           children: EE("giftCard:termsTitle")
-         }), mE && (0, TE.jsx)(yE, {
-           close: () => {
-             XE(!1)
-           },
-           children: (0, TE.jsxs)("div", {
-             className: "GiftCardTerms",
- ... (10 more removed lines; see GitHub link above)
+     function Pk(kk) {
+       const mk = [];
+       for (const Gk of kk) Uk(Gk, 8, mk);
+       return new lk(Ck, kk.length, mk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L652-L736` → after: `L275-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L275-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L275-L282) · [Before (L652-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L652-L736)

```diff
-     function Hm() {
-       const {
-         t: EE
-       } = (0, OE.F)();
-       return (0, Pm.p)() ? (0, TE.jsxs)(pE.d, {
-         children: [(0, TE.jsxs)("main", {
-           className: "GiftCardPageBody",
-           children: [(0, TE.jsxs)("header", {
-             className: "GiftCardPageHeader",
-             children: [(0, TE.jsx)("h1", {
-               className: "FullyFancyText",
-               children: EE("giftCard:heading")
-             }), (0, TE.jsx)("p", {
-               className: "SmallTextBold",
-               children: EE("giftCard:subline")
-             })]
- ... (69 more removed lines; see GitHub link above)
+     function Lk(kk) {
+       if (!Ik(kk)) throw new RangeError("String contains non-numeric characters");
+       const mk = [];
+       for (let Gk = 0; Gk < kk.length;) {
+         const Qk = Math.min(kk.length - Gk, 3);
+         Uk(Number.parseInt(kk.substring(Gk, Gk + Qk), 10), 3 * Qk + 1, mk), Gk += Qk
+       }
+       return new lk(pk, kk.length, mk)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L757` → after: `L286-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L286-L293) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L757)

```diff
-       return DE.get(EE)
+       if (!Tk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const mk = [];
+       let Gk;
+       for (Gk = 0; Gk + 2 <= kk.length; Gk += 2) {
+         let Qk = 45 * Zk.indexOf(kk.charAt(Gk));
+         Qk += Zk.indexOf(kk.charAt(Gk + 1)), Uk(Qk, 11, mk)
+       }
+       return Gk < kk.length && Uk(Zk.indexOf(kk.charAt(Gk)), 6, mk), new lk(qk, kk.length, mk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L770-L773` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L297) · [Before (L770-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L770-L773)

```diff
-       return new Date(EE).toLocaleString(void 0, {
-         dateStyle: "medium",
-         timeStyle: "short"
-       })
+       return Jk.test(kk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L777-L780` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L301) · [Before (L777-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L777-L780)

```diff
-       const mE = new Date(EE);
-       return mE.toDateString() === (new Date).toDateString() ? mE.toLocaleTimeString(void 0, {
-         timeStyle: "short"
-       }) : OE(EE)
+       return dk.test(kk)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L784-L803` → after: `L305-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L305-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L305-L309) · [Before (L784-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L784-L803)

```diff
-       switch (mE.reason) {
-         case "notYetRedeemable":
-           return EE("giftCardRedeem:notYetRedeemable", {
-             time: OE(mE.redeemableAt)
-           });
-         case "verifyHuman":
-           return EE("accountRecovery:verifyHuman");
-         case "tooFast":
-           return EE(uE.i);
-         case "rateLimited":
-         case "dailyLimit":
-           return EE(`giftCardRedeem:${mE.reason}`, {
-             time: pE(mE.retryAt)
-           });
-         case "invalid":
-         case "loginRequired":
- ... (4 more removed lines; see GitHub link above)
+       let Gk = 0;
+       for (const Qk of kk) {
+         const kk = Rk(Qk.mode, mk);
+         if (Qk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
+         Gk += 4 + kk + Qk.bitData.length
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L808-L827` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L315-L318) · [Before (L808-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L808-L827)

```diff
-       return "invalid" === EE.reason || "notYetRedeemable" === EE.reason
-     }
-   },
-   38921: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => OE
-     });
-     var uE = XE(1412);
- 
-     function OE(EE) {
-       let {
-         title: mE
-       } = EE;
-       return (0, uE.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, uE.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       kk = encodeURI(kk);
+       const mk = [];
+       for (let Gk = 0; Gk < kk.length; Gk++) "%" !== kk.charAt(Gk) ? mk.push(kk.charCodeAt(Gk)) : (mk.push(Number.parseInt(kk.substring(Gk + 1, Gk + 3), 16)), Gk += 2);
+       return mk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L841-L868` → after: `L322-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L322-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L322-L328) · [Before (L841-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L841-L868)

```diff
-       let {
-         text: mE,
-         shareLabel: XE
-       } = EE;
-       const {
-         t: DE
-       } = (0, OE.F)(), [qE, CE] = (0, pE.k)(), IE = void 0 !== XE && (0, pE.e)();
-       return (0, UE.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, UE.jsx)("div", {
-           className: "CopyTextRowText",
-           children: mE
-         }), (0, UE.jsx)(lE.f, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             IE ? (0, pE.g)(mE, {
- ... (12 more removed lines; see GitHub link above)
+       if (kk < jk || kk > Mk) throw new RangeError("Version number out of range");
+       let mk = (16 * kk + 128) * kk + 64;
+       if (kk >= 2) {
+         const Gk = Math.floor(kk / 7) + 2;
+         mk -= (25 * Gk - 10) * Gk - 55, kk >= 7 && (mk -= 36)
+       }
+       return mk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L878-L884` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L332) · [Before (L878-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L878-L884)

```diff
-       (0, uE.useLayoutEffect)((() => {
-         if (!mE) return;
-         const XE = document.documentElement.classList;
-         return XE.add(EE), () => {
-           XE.remove(EE)
-         }
-       }), [EE, mE])
+       return Math.floor(uk(kk) / 8) - nk[mk[0]][kk] * ek[mk[0]][kk]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L899-L903` → after: `L335-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L335-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L335-L341) · [Before (L899-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L899-L903)

```diff
-     function lE(EE) {
-       return "notRequired" !== (null === EE || void 0 === EE ? void 0 : EE.cancellationWaiver)
-     }
-     const UE = {
-       cancellationWaiver: "1"
+     function ak(kk, mk) {
+       const Gk = mk.map((kk => 0));
+       for (const Qk of kk) {
+         const kk = Qk ^ Gk.shift();
+         Gk.push(0), mk.forEach(((mk, Qk) => Gk[Qk] ^= wk(mk, kk)))
+       }
+       return Gk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L916-L920` → after: `L344-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L344-L347) · [Before (L916-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L916-L920)

```diff
-     function lE(EE) {
-       const mE = EE.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
-       if (mE.length !== OE) return null;
-       for (const XE of mE)
-         if (!uE.includes(XE)) return null;
+     function wk(kk, mk) {
+       if (kk >>> 8 !== 0 || mk >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let Gk = 0;
+       for (let Qk = 7; Qk >= 0; Qk--) Gk = Gk << 1 ^ 285 * (Gk >>> 7), Gk ^= (mk >>> Qk & 1) * kk;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L924-L927` → after: `L351-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L351-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L351-L422) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L924-L927)

```diff
-     function UE(EE) {
-       const mE = [];
-       for (let XE = 0; XE < EE.length; XE += pE) mE.push(EE.slice(XE, XE + pE));
-       return mE.join("-")
+     function Ek(kk, mk) {
+       const {
+         ecc: Gk = "L",
+         boostEcc: Jk = !1,
+         minVersion: dk = 1,
+         maxVersion: Zk = 40,
+         maskPattern: nk = -1,
+         border: ek = 1
+       } = mk || {}, gk = "string" === typeof kk ? "" === (lk = kk) ? [] : Ik(lk) ? [Lk(lk)] : Tk(lk) ? [ik(lk)] : [Pk(Sk(lk))] : Array.isArray(kk) ? [Pk(kk)] : void 0;
+       var lk;
+       if (!gk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
+       const pk = function(kk, mk) {
+           let Gk, Qk, Hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             Jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             dk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             Zk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+ ... (56 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L929-L930` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/278.js#L424) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/278.js#L929-L930)

```diff
-   },
-   42319: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279];
+ export const ids = [278, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   38731: (EE, mE, XE) => {
+   39004: (kk, mk, Gk) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L6-L16)

```diff
-       c: () => Mm,
-       g: () => Wm,
-       k: () => uX,
-       m: () => XX,
-       p: () => pX,
-       s: () => Rm,
-       t: () => Km,
-       u: () => gm,
-       x: () => Nm,
-       A: () => OX,
-       B: () => xm
+       c: () => Jk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L18-L57` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L12) · [Before (L18-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L18-L57)

```diff
-     var uE = XE(981),
-       OE = XE(25),
-       pE = XE(129),
-       lE = XE(2200),
-       UE = XE(6960),
-       DE = XE(5862),
-       qE = XE(5866),
-       CE = XE(6041),
-       IE = XE(6037),
-       cE = XE(6053),
-       LE = XE(6060),
-       ME = XE(6069),
-       eE = XE(51);
-     const {
-       windows: AE,
-       target: PE,
- ... (24 more removed lines; see GitHub link above)
+     var Qk = Gk(5436),
+       hk = Gk(1424),
+       ck = Gk(5482),
+       xk = Gk(1913),
+       Hk = Gk(1322);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L59-L64` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L14-L17) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L59-L64)

```diff
-     function SE(EE, mE, XE) {
-       const {
-         fast: uE,
-         masked: OE,
-         longFrame: pE,
-         paced: lE
+     function Jk(kk) {
+       let {
+         text: mk,
+         shareLabel: Gk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L66` → after: `L19-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L19-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L19-L42) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L66)

```diff
-       return !pE && (uE && !lE || mE) ? OE && !XE ? "hold" : "rise" : OE ? EE.dropping ? "break" : "hold" : (pE ? uE || mE : uE && !XE) ? "hold" : "break"
+       const {
+         t: Jk
+       } = (0, hk.F)(), [dk, Zk] = (0, ck.m)(), jk = void 0 !== Gk && (0, ck.i)();
+       return (0, Hk.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, Hk.jsx)("div", {
+           className: "CopyTextRowText",
+           children: mk
+         }), (0, Hk.jsx)(xk.d, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             jk ? (0, ck.k)(mk, {
+               useShareSheet: !0,
+               onOutcome: kk => {
+                 "copied" === kk && Zk()
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L68-L219` → after: `L44-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L44-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L44-L81) · [Before (L68-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L68-L219)

```diff
-     const iE = AE.windowMs,
-       sE = AE.settleMs,
-       RE = AE.graceMs,
-       BE = AE.minIntervals,
-       fE = 1e3 * BE / iE,
-       KE = Math.floor(1e4 / iE),
-       gE = TE.backoffMs,
-       WE = TE.maxMs;
-     class xE {
-       constructor(EE, mE) {
-         let {
-           lowest: XE,
-           startStep: uE = 0,
-           noGain: OE = null,
-           storesNoGain: pE = !0,
-           upWait: lE = null,
- ... (136 more removed lines; see GitHub link above)
+   },
+   39359: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       DevPhoneTestOverlay: () => Uk
+     });
+     var Qk = Gk(68),
+       hk = Gk(38875),
+       ck = Gk(871),
+       xk = Gk(420),
+       Hk = Gk(39004),
+       Jk = Gk(6090),
+       dk = Gk(1542),
+       Zk = Gk(6121),
+       jk = Gk(6127),
+       Mk = Gk(1322);
+     const nk = "DevPhoneTest";
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L222-L347` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L88) · [Before (L222-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L222-L347)

```diff
-       }
-       watch(EE, mE, XE, uE, OE, pE) {
-         const lE = this.climbed;
-         null !== lE && !uE && !OE && ++lE.heldWindows >= JE.heldWindows && (this.climbed = null, this.record(pE, EE, "held"), this.hooks.held(this.step)), uE ? (this.dropRun += mE, this.dropRunFpsSum += EE * mE, this.dropRunMasked ||= OE, OE || (this.dropRunClean += mE, this.drop … [truncated]
-         const UE = null !== this.climbed ? JE : oE;
-         if (this.dropRun >= (this.dropRunMasked ? UE.maskedWindows : UE.dropWindows)) {
-           const mE = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
-             XE = this.dropRunClean >= oE.dropWindows && mE < this.noGainFps[this.step] * TE.heavierShare;
-           this.resetDropRun();
-           const uE = this.climbed;
-           return void(null !== uE ? (this.failUp(this.step, uE.from, EE, pE), this.climbed = uE.below) : this.step < this.lowest && (XE || this.waitOver(pE)) && (this.climbing = !1, this.phase = {
-             kind: "down",
-             from: this.step,
-             fromFps: mE,
-             early: !this.waitOver(pE),
-             judged: 0,
- ... (110 more removed lines; see GitHub link above)
+       }), [kk]), kk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L352-L353` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L93) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L352-L353)

```diff
-         fps: mE,
-         targetFps: XE
+         text: mk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L357-L360` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L96-L116) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L357-L360)

```diff
-         cleanShare: uE,
-         dropShare: OE
-       } = qE.b.target;
-       return mE >= XE * uE ? "fps at target" : mE < XE * OE ? "fps dropping" : "fps near target"
+         data: Gk,
+         size: ck
+       } = (0, Qk.useMemo)((() => (0, hk.encode)(mk, {
+         ecc: "M",
+         border: 4
+       })), [mk]), xk = Gk.flatMap(((kk, mk) => kk.map(((kk, Gk) => kk ? `M${Gk} ${mk}h1v1h-1z` : "")))).join("");
+       return (0, Mk.jsxs)("svg", {
+         className: "DevPhoneTestQr",
+         viewBox: `0 0 ${ck} ${ck}`,
+         shapeRendering: "crispEdges",
+         role: "img",
+         "aria-label": mk,
+         children: [(0, Mk.jsx)("rect", {
+           width: ck,
+           height: ck,
+           fill: "white"
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L365-L366` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L121) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L365-L366)

```diff
-         dpr: mE,
-         displayScale: XE
+         onDismiss: mk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L405-L409` → after: `L124-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L124-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L124-L161) · [Before (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L405-L409)

```diff
-         mE = (0, DE.p)(EE);
-       return Om() ? function(EE, mE) {
-         const XE = bm(EE, mE) + 1;
-         return EE.slice(XE < EE.length ? XE : 0)
-       }(mE, EE) : (0, cE.i)() && !(0, LE.i)() ? (0, cE.h)(mE, EE) : null === (0, IE.h)() ? mE : mE.slice(bm(mE, EE))
+         hk = (0, Qk.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, Jk.h)("skipped"), (0, Qk.useEffect)((() => ((0, dk.C)(nk, {
+         overridesPause: !0
+       }), () => {
+         (0, dk.y)(nk)
+       })), []);
+       return (0, Mk.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+         children: [(0, Mk.jsxs)("h1", {
+           className: "DevPhoneTestTitle",
+           children: ["Test on your ", (0, Mk.jsx)("span", {
+             onClick: () => {
+               const kk = performance.now();
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L411-L429` → after: `L163-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L163-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L163-L211) · [Before (L411-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L411-L429)

```diff
-     let lm = null;
- 
-     function Um() {
-       if (null === lm) {
-         const EE = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: mE,
-             weakKeepShare: XE
-           } = qE.b.probe;
-         if (null === EE) lm = {
-           share: (0, CE.e)() ? XE : 0,
-           byUrl: !1
-         };
-         else {
-           const uE = Number(EE),
-             OE = 1 === uE ? (0, ZE.f)() ? XE : mE : uE > .5 && uE < 1 ? uE : 0;
- ... (3 more removed lines; see GitHub link above)
+   },
+   38875: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       encode: () => Ek
+     });
+     var Qk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(Qk || {});
+     const hk = [1, 0],
+       ck = [2, 3],
+       xk = [3, 2],
+       Hk = {
+         L: [0, 1],
+         M: hk,
+         Q: ck,
+         H: xk
+       },
+       Jk = /^\d*$/,
+ ... (33 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L433-L453` → after: `L256-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L256-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L256-L263) · [Before (L433-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L433-L453)

```diff
-       return lm
-     }
- 
-     function Dm() {
-       return Um().share
-     }
- 
-     function qm() {
-       return Um().byUrl ? Em : tE
-     }
- 
-     function Cm() {
-       const EE = eE.f.getItem(qm());
-       return "object" !== typeof EE || null === EE || "string" !== typeof EE.gpu ? null : EE
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       drawFinderPattern(kk, mk) {
+         for (let Gk = -4; Gk <= 4; Gk++)
+           for (let hk = -4; hk <= 4; hk++) {
+             const ck = Math.max(Math.abs(hk), Math.abs(Gk)),
+               xk = kk + hk,
+               Hk = mk + Gk;
+             xk >= 0 && xk < this.size && Hk >= 0 && Hk < this.size && this.setFunctionModule(xk, Hk, 2 !== ck && 4 !== ck, Qk.Position)
+           }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L455-L461` → after: `L265-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L265-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L265-L318) · [Before (L455-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L455-L461)

```diff
-     }
- 
-     function cm(EE) {
-       return void 0 === EE || "number" !== typeof EE.fps ? null : {
-         untilMs: performance.now() + (EE.untilEpochMs - Date.now()),
-         backoffMs: EE.backoffMs,
-         fps: EE.fps
+       drawAlignmentPattern(kk, mk) {
+         for (let Gk = -2; Gk <= 2; Gk++)
+           for (let hk = -2; hk <= 2; hk++) this.setFunctionModule(kk + hk, mk + Gk, 1 !== Math.max(Math.abs(hk), Math.abs(Gk)), Qk.Alignment)
+       }
+       setFunctionModule(kk, mk, Gk) {
+         let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qk.Function;
+         this.modules[mk][kk] = Gk, this.types[mk][kk] = hk
+       }
+       addEccAndInterleave(kk) {
+         const mk = this.version,
+           Gk = this.ecc;
+         if (kk.length !== Dk(mk, Gk)) throw new RangeError("Invalid argument");
+         const Qk = ek[Gk[0]][mk],
+           hk = nk[Gk[0]][mk],
+           ck = Math.floor(uk(mk) / 8),
+           xk = Qk - ck % Qk,
+ ... (38 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L463-L469` → after: `L320-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L320-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L320-L353) · [Before (L463-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L463-L469)

```diff
-     }
-     let Lm = null;
- 
-     function Mm() {
-       if (null === Lm) {
-         const EE = new URLSearchParams(window.location.search).get("msaa");
-         Lm = OE.e.get("clientEscMenuOptions").antiAliasing && ("0" === EE || "1" !== EE && (!(0, UE.e)("antiAliasing") && (0, ZE.f)() || !(0, UE.e)("antiAliasing") && (0, ME.j)()))
+       applyMask(kk) {
+         if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
+         for (let mk = 0; mk < this.size; mk++)
+           for (let Gk = 0; Gk < this.size; Gk++) {
+             let Qk;
+             switch (kk) {
+               case 0:
+                 Qk = (Gk + mk) % 2 === 0;
+                 break;
+               case 1:
+                 Qk = mk % 2 === 0;
+                 break;
+               case 2:
+                 Qk = Gk % 3 === 0;
+                 break;
+               case 3:
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L471-L502` → after: `L355-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L355-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L355-L388) · [Before (L471-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L471-L502)

```diff
-       return Lm
-     }
- 
-     function em(EE) {
-       const mE = "number" === typeof EE ? Date.now() - EE : -1;
-       return mE >= 0 && mE < mm
-     }
-     let Am = null;
- 
-     function Pm() {
-       return Am ??= (0, pE.getDeviceDefaultPixelScale)(), om(Am)
-     }
- 
-     function om(EE) {
-       const mE = OE.e.get("clientEscMenuOptions");
-       return mE.pixelSmoothing && !(0, UE.e)("pixelScale") && mE.pixelScale === EE
- ... (16 more removed lines; see GitHub link above)
+       getPenaltyScore() {
+         let kk = 0;
+         for (let Qk = 0; Qk < this.size; Qk++) {
+           let mk = !1,
+             Gk = 0;
+           const hk = [0, 0, 0, 0, 0, 0, 0];
+           for (let ck = 0; ck < this.size; ck++) this.modules[Qk][ck] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[Qk][ck], Gk = 1);
+           kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
+         }
+         for (let Qk = 0; Qk < this.size; Qk++) {
+           let mk = !1,
+             Gk = 0;
+           const hk = [0, 0, 0, 0, 0, 0, 0];
+           for (let ck = 0; ck < this.size; ck++) this.modules[ck][Qk] === mk ? (Gk++, 5 === Gk ? kk += 3 : Gk > 5 && kk++) : (this.finderPenaltyAddHistory(Gk, hk), mk || (kk += 40 * this.finderPenaltyCountPatterns(hk)), mk = this.modules[ck][Qk], Gk = 1);
+           kk += 40 * this.finderPenaltyTerminateAndCount(mk, Gk, hk)
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L505-L509` → after: `L391-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L391-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L391-L401) · [Before (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L505-L509)

```diff
-       return Jm
-     }
- 
-     function bm(EE, mE) {
-       return (0, DE.z)(EE, (0, DE.C)(mE))
+       finderPenaltyCountPatterns(kk) {
+         const mk = kk[1],
+           Gk = mk > 0 && kk[2] === mk && kk[3] === 3 * mk && kk[4] === mk && kk[5] === mk;
+         return (Gk && kk[0] >= 4 * mk && kk[6] >= mk ? 1 : 0) + (Gk && kk[6] >= 4 * mk && kk[0] >= mk ? 1 : 0)
+       }
+       finderPenaltyTerminateAndCount(kk, mk, Gk) {
+         return kk && (this.finderPenaltyAddHistory(mk, Gk), mk = 0), mk += this.size, this.finderPenaltyAddHistory(mk, Gk), this.finderPenaltyCountPatterns(Gk)
+       }
+       finderPenaltyAddHistory(kk, mk) {
+         0 === mk[0] && (kk += this.size), mk.pop(), mk.unshift(kk)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L513-L516` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L405-L406) · [Before (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L513-L516)

```diff
-       const uE = EE.length - 1;
-       if (!(0, pE.isMobile)()) return (0, LE.i)() ? uE : Math.max(XE, (0, DE.n)(EE, mE));
-       const OE = (0, DE.z)(EE, (0, DE.C)(mE));
-       return Dm() > 0 && ((0, ZE.f)() || (0, CE.e)()) ? uE : Math.min(uE, Math.max(XE, OE + qE.b.pixels.mobileRungsBelowStart))
+       if (mk < 0 || mk > 31 || kk >>> mk !== 0) throw new RangeError("Value out of range");
+       for (let Qk = mk - 1; Qk >= 0; Qk--) Gk.push(kk >>> Qk & 1)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L520-L545` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L410) · [Before (L520-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L520-L545)

```diff
-       var XE;
-       const uE = mE.indexOf(null !== (XE = EE.failedUpN) && void 0 !== XE ? XE : -1);
-       return uE >= 0 && em(EE.failedUpAt) ? {
-         step: uE,
-         untilMs: performance.now() + qE.b.stepUp.failWaitsMs[0]
-       } : null
-     }
-     let jm = null,
-       zm = !1,
-       Qm = "";
-     const Sm = new Set;
- 
-     function im() {
-       for (const EE of Sm) EE()
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       return 0 !== (kk >>> mk & 1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L547-L560` → after: `L412-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L412-L419) · [Before (L547-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L547-L560)

```diff
- 
-     function Bm() {
-       return (0, DE.v)(OE.e.get("clientEscMenuOptions").pixelScale, (0, DE.E)())
-     }
- 
-     function fm() {
-       if (!Om()) return Bm();
-       const EE = pm();
-       return EE[bm(EE, um())]
-     }
- 
-     function Km() {
-       const EE = null === jm ? null : Rm();
-       return null !== EE && EE !== fm()
+     class lk {
+       constructor(kk, mk, Gk) {
+         if (this.mode = kk, this.numChars = mk, this.bitData = Gk, mk < 0) throw new RangeError("Invalid argument");
+         this.bitData = Gk.slice()
+       }
+       getData() {
+         return this.bitData.slice()
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L563-L565` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L425-L426) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L563-L565)

```diff
-     function gm() {
-       const EE = null === jm ? null : Rm();
-       return null !== EE && EE > fm()
+     function Rk(kk, mk) {
+       return kk[Math.floor((mk + 7) / 17) + 1]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L568-L569` → after: `L429-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L429-L432) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L568-L569)

```diff
-     function Wm() {
-       im(), Zm("chosen", rm())
+     function Pk(kk) {
+       const mk = [];
+       for (const Gk of kk) Uk(Gk, 8, mk);
+       return new lk(Ck, kk.length, mk)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L573-L574` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L436-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L436-L440) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L573-L574)

```diff
-       return Sm.add(EE), () => {
-         Sm.delete(EE)
+       if (!Ik(kk)) throw new RangeError("String contains non-numeric characters");
+       const mk = [];
+       for (let Gk = 0; Gk < kk.length;) {
+         const Qk = Math.min(kk.length - Gk, 3);
+         Uk(Number.parseInt(kk.substring(Gk, Gk + Qk), 10), 3 * Qk + 1, mk), Gk += Qk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L598-L677` → after: `L446-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L446-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L446-L453) · [Before (L598-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L598-L677)

```diff
-       Gm && dm(EE)
-     }
- 
-     function Vm() {
-       var EE;
-       const mE = null !== (EE = Cm()) && void 0 !== EE ? EE : {
-           gpu: Qm
-         },
-         XE = pm();
-       Fm = um();
-       const uE = ym();
-       wm = XE[0] === (0, DE.p)(Fm)[0] && null === (0, IE.h)(), Gm = !(0, ME.j)(), jm = new xE({
-           changed: (EE, mE) => {
-             im(), Zm(mE.why, {
-               fps: "left" === mE.why ? null : mE.fps,
-               targetFps: mE.targetFps
- ... (64 more removed lines; see GitHub link above)
+       if (!Tk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const mk = [];
+       let Gk;
+       for (Gk = 0; Gk + 2 <= kk.length; Gk += 2) {
+         let Qk = 45 * Zk.indexOf(kk.charAt(Gk));
+         Qk += Zk.indexOf(kk.charAt(Gk + 1)), Uk(Qk, 11, mk)
+       }
+       return Gk < kk.length && Uk(Zk.indexOf(kk.charAt(Gk)), 6, mk), new lk(qk, kk.length, mk)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L680-L684` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L456-L457) · [Before (L680-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L680-L684)

```diff
-     function Ym() {
-       if (null !== jm && um() !== Fm) {
-         const EE = rm();
-         Jm = null, Vm(), Zm("target", EE)
-       }
+     function Ik(kk) {
+       return Jk.test(kk)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L791-L796` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L460-L461) · [Before (L791-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L791-L796)

```diff
-     function rm() {
-       var EE, mE, XE, uE, OE;
-       return {
-         fps: null !== (EE = null === (mE = jm) || void 0 === mE || null === (XE = mE.windows.at(-1)) || void 0 === XE ? void 0 : XE.fps) && void 0 !== EE ? EE : null,
-         targetFps: null !== (uE = null === (OE = jm) || void 0 === OE ? void 0 : OE.lastTarget()) && void 0 !== uE ? uE : null
-       }
+     function Tk(kk) {
+       return dk.test(kk)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L800` → after: `L465-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L465-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L465-L471) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L800)

```diff
-       null !== jm && um() !== Fm || km.note(EE, mE)
+       let Gk = 0;
+       for (const Qk of kk) {
+         const kk = Rk(Qk.mode, mk);
+         if (Qk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
+         Gk += 4 + kk + Qk.bitData.length
+       }
+       return Gk
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L804-L808` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L475-L478) · [Before (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L804-L808)

```diff
-       eE.f.setItem(qm(), {
-         ...Cm(),
-         ...EE,
-         gpu: Qm
-       })
+       kk = encodeURI(kk);
+       const mk = [];
+       for (let Gk = 0; Gk < kk.length; Gk++) "%" !== kk.charAt(Gk) ? mk.push(kk.charCodeAt(Gk)) : (mk.push(Number.parseInt(kk.substring(Gk + 1, Gk + 3), 16)), Gk += 2);
+       return mk
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L815-L816` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L481-L488) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L815-L816)

```diff
-     function XX() {
-       am++
+     function uk(kk) {
+       if (kk < jk || kk > Mk) throw new RangeError("Version number out of range");
+       let mk = (16 * kk + 128) * kk + 64;
+       if (kk >= 2) {
+         const Gk = Math.floor(kk / 7) + 2;
+         mk -= (25 * Gk - 10) * Gk - 55, kk >= 7 && (mk -= 36)
+       }
+       return mk
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L819-L825` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L491-L492) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L819-L825)

```diff
-     function uX(EE, mE, XE) {
-       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Ym(), null === jm) return;
-       EE - EX >= 1e3 && (mX = am - tm > qE.b.sceneChange.meshesPerSecond, tm = am, EX = EE);
-       const OE = Pm(),
-         pE = km.lastAuto();
-       null !== pE && OE !== pE && Zm("chosen", rm()), aE.c.isHeld() || dE.b.isHeld() ? jm.paused(EE) : jm.frame(EE, mE, XE && !document.hidden && OE, mX || uE > 0 || (0, lE.v)())
+     function Dk(kk, mk) {
+       return Math.floor(uk(kk) / 8) - nk[mk[0]][kk] * ek[mk[0]][kk]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L828-L838` → after: `L495-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L495-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L495-L499) · [Before (L828-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L828-L838)

```diff
-     function OX() {
-       if (zm) return;
-       zm = !0;
-       const EE = rm();
-       null !== jm && (jm = null, wm && dm({
-         noGain: void 0
-       }));
-       try {
-         im()
-       } catch (mE) {
-         console.error("The quality steps' resize to the player's n failed", mE)
+     function ak(kk, mk) {
+       const Gk = mk.map((kk => 0));
+       for (const Qk of kk) {
+         const kk = Qk ^ Gk.shift();
+         Gk.push(0), mk.forEach(((mk, Qk) => Gk[Qk] ^= wk(mk, kk)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L840` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L501) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L840)

```diff
-       Zm("stopped", EE)
+       return Gk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L843-L845` → after: `L504-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L504-L508) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L843-L845)

```diff
-     function pX() {
-       var EE;
-       null === (EE = jm) || void 0 === EE || EE.resized(performance.now())
+     function wk(kk, mk) {
+       if (kk >>> 8 !== 0 || mk >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let Gk = 0;
+       for (let Qk = 7; Qk >= 0; Qk--) Gk = Gk << 1 ^ 285 * (Gk >>> 7), Gk ^= (mk >>> Qk & 1) * kk;
+       return Gk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L855-L872` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L511-L535) · [Before (L855-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L855-L872)

```diff
-     function pE(EE, mE, XE) {
-       if ("webgpu" === EE) return XE ? ((0, uE.seedGpuVendor)(XE), {
-         vendor: XE,
-         renderer: ""
-       }) : null;
-       try {
-         const XE = function(EE, mE) {
-           if ("transferControlToOffscreen" in mE) return "webgl" === EE ? mE.getContext("webgl2") : mE.getContext("webgl");
-           return mE.getContext("webgl2")
-         }(EE, mE);
-         "webgl" === EE && XE && (0, OE.v)(XE);
-         const pE = null === XE || void 0 === XE ? void 0 : XE.getExtension("WEBGL_debug_renderer_info");
-         if (XE && pE) {
-           const EE = String(XE.getParameter(pE.UNMASKED_VENDOR_WEBGL)),
-             mE = String(XE.getParameter(pE.UNMASKED_RENDERER_WEBGL));
-           return (0, uE.seedGpuVendor)(EE), (0, OE.B)(EE, mE), {
- ... (2 more removed lines; see GitHub link above)
+     function Ek(kk, mk) {
+       const {
+         ecc: Gk = "L",
+         boostEcc: Jk = !1,
+         minVersion: dk = 1,
+         maxVersion: Zk = 40,
+         maskPattern: nk = -1,
+         border: ek = 1
+       } = mk || {}, gk = "string" === typeof kk ? "" === (lk = kk) ? [] : Ik(lk) ? [Lk(lk)] : Tk(lk) ? [ik(lk)] : [Pk(Sk(lk))] : Array.isArray(kk) ? [Pk(kk)] : void 0;
+       var lk;
+       if (!gk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
+       const pk = function(kk, mk) {
+           let Gk, Qk, Hk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             Jk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             dk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             Zk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L874-L877` → after: `L537-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L537-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/279.js#L537-L582) · [Before (L874-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/279.js#L874-L877)

```diff
-         }
-         XE && (0, OE.B)(String(XE.getParameter(XE.VENDOR)), String(XE.getParameter(XE.RENDERER)))
-       } catch {}
-       return null
+           for (const jk of [hk, ck, xk]) Zk && Qk <= 8 * Dk(Gk, jk) && (mk = jk);
+           const nk = [];
+           for (const hk of kk) {
+             Uk(hk.mode[0], 4, nk), Uk(hk.numChars, Rk(hk.mode, Gk), nk);
+             for (const kk of hk.getData()) nk.push(kk)
+           }
+           const ek = 8 * Dk(Gk, mk);
+           Uk(0, Math.min(4, ek - nk.length), nk), Uk(0, (8 - nk.length % 8) % 8, nk);
+           for (let hk = 236; nk.length < ek; hk ^= 253) Uk(hk, 8, nk);
+           const gk = Array.from({
+             length: Math.ceil(nk.length / 8)
+           }, (() => 0));
+           return nk.forEach(((kk, mk) => gk[mk >>> 3] |= kk << 7 - (7 & mk))), new Xk(Gk, mk, gk, dk)
+         }(gk, Hk[Gk], dk, Zk, nk, Jk),
+         qk = function(kk) {
+           let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L202` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L41) · [Before (L4-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L202)

```diff
-   41273: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => uE,
-       f: () => OE
-     });
-     const uE = "renderer",
-       OE = "bloxdRenderer"
-   },
-   41268: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => MX,
-       f: () => Am,
-       i: () => Um,
-       j: () => oX,
-       m: () => hm,
-       n: () => gm,
- ... (183 more removed lines; see GitHub link above)
+   38882: function(kk) {
+     var mk;
+     "undefined" !== typeof self && self, mk = function() {
+       return function(kk) {
+         var mk = {};
+ 
+         function Gk(Qk) {
+           if (mk[Qk]) return mk[Qk].exports;
+           var hk = mk[Qk] = {
+             i: Qk,
+             l: !1,
+             exports: {}
+           };
+           return kk[Qk].call(hk.exports, hk, hk.exports, Gk), hk.l = !0, hk.exports
+         }
+         return Gk.m = kk, Gk.c = mk, Gk.d = function(kk, mk, Qk) {
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L204-L242` → after: `L43-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L43-L57) · [Before (L204-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L204-L242)

```diff
-         }),
-         pE = (mE, XE) => {
-           const uE = EE.createBuffer({
-             size: XE.byteLength,
-             usage: mE | GPUBufferUsage.COPY_DST
-           });
-           return EE.queue.writeBuffer(uE, 0, XE), uE
-         },
-         lE = pE(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
-         UE = pE(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
-         DE = pE(GPUBufferUsage.VERTEX, new Uint8Array(nE.flatMap((EE => {
-           let {
-             color: mE
-           } = EE;
-           return [...mE]
-         })))),
- ... (23 more removed lines; see GitHub link above)
+           return kk.createEmpty = function(mk, Gk) {
+             return new kk(new Uint8ClampedArray(mk * Gk), mk)
+           }, kk.prototype.get = function(kk, mk) {
+             return !(kk < 0 || kk >= this.width || mk < 0 || mk >= this.height) && !!this.data[mk * this.width + kk]
+           }, kk.prototype.set = function(kk, mk, Gk) {
+             this.data[mk * this.width + kk] = Gk ? 1 : 0
+           }, kk.prototype.setRegion = function(kk, mk, Gk, Qk, hk) {
+             for (var ck = mk; ck < mk + Qk; ck++)
+               for (var xk = kk; xk < kk + Gk; xk++) this.set(xk, ck, !!hk)
+           }, kk
+         }();
+         mk.BitMatrix = Qk
+       }, function(kk, mk, Gk) {
+         Object.defineProperty(mk, "__esModule", {
+           value: !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L244-L275` → after: `L59-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L59-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L59-L90) · [Before (L244-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L244-L275)

```diff
-         IE(mE), mE.drawIndexedIndirect(pE(GPUBufferUsage.INDIRECT, new Uint32Array([6, VE, 0, 0, 0])), 0), cE = mE.finish()
-       }
-       const LE = [xE, xE],
-         ME = EE.createTexture({
-           size: LE,
-           format: XE,
-           sampleCount: 4,
-           usage: GPUTextureUsage.RENDER_ATTACHMENT
-         }),
-         eE = EE.createTexture({
-           size: LE,
-           format: XE,
-           usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
-         }),
-         AE = EE.createBuffer({
-           size: GE * xE,
- ... (16 more removed lines; see GitHub link above)
+         var Qk = Gk(2);
+         mk.addOrSubtractGF = function(kk, mk) {
+           return kk ^ mk
+         };
+         var hk = function() {
+           function kk(kk, mk, Gk) {
+             this.primitive = kk, this.size = mk, this.generatorBase = Gk, this.expTable = new Array(this.size), this.logTable = new Array(this.size);
+             for (var hk = 1, ck = 0; ck < this.size; ck++) this.expTable[ck] = hk, (hk *= 2) >= this.size && (hk = (hk ^ this.primitive) & this.size - 1);
+             for (ck = 0; ck < this.size - 1; ck++) this.logTable[this.expTable[ck]] = ck;
+             this.zero = new Qk.default(this, Uint8ClampedArray.from([0])), this.one = new Qk.default(this, Uint8ClampedArray.from([1]))
+           }
+           return kk.prototype.multiply = function(kk, mk) {
+             return 0 === kk || 0 === mk ? 0 : this.expTable[(this.logTable[kk] + this.logTable[mk]) % (this.size - 1)]
+           }, kk.prototype.inverse = function(kk) {
+             if (0 === kk) throw new Error("Can't invert 0");
+             return this.expTable[this.size - this.logTable[kk] - 1]
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L277-L290` → after: `L92-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L92-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L92-L153) · [Before (L277-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L277-L290)

```diff
-       return IE(oE), null === cE ? oE.drawIndexed(6, VE) : (oE.executeBundles([cE]), IE(oE)), oE.drawIndexed(6, 1, 0, 0, VE), oE.end(), PE.copyTextureToBuffer({
-         texture: eE
-       }, {
-         buffer: AE,
-         bytesPerRow: GE
-       }, LE), EE.queue.submit([PE.finish()]), null !== await EE.popErrorScope() ? "error" : (await AE.mapAsync(GPUMapMode.READ), new Uint8Array(AE.getMappedRange().slice(0)))
-     }
-     async function ZE(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NE,
-         uE = null,
-         OE = !1;
-       const pE = async () => {
-         const XE = await EE.requestAdapter({
-           powerPreference: zE.b
+         var Qk = Gk(1),
+           hk = function() {
+             function kk(kk, mk) {
+               if (0 === mk.length) throw new Error("No coefficients.");
+               this.field = kk;
+               var Gk = mk.length;
+               if (Gk > 1 && 0 === mk[0]) {
+                 for (var Qk = 1; Qk < Gk && 0 === mk[Qk];) Qk++;
+                 if (Qk === Gk) this.coefficients = kk.zero.coefficients;
+                 else {
+                   this.coefficients = new Uint8ClampedArray(Gk - Qk);
+                   for (var hk = 0; hk < this.coefficients.length; hk++) this.coefficients[hk] = mk[Qk + hk]
+                 }
+               } else this.coefficients = mk
+             }
+             return kk.prototype.degree = function() {
+ ... (46 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L292-L336` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L155-L158) · [Before (L292-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L292-L336)

```diff
-         if (null === XE) return "error";
-         const pE = await XE.requestDevice();
-         if (OE) return pE.destroy(), "timeout";
-         uE = pE;
-         const lE = uE.lost.then((() => "error")),
-           UE = await Promise.race([rE(uE, mE), lE]);
-         return "error" === UE ? "error" : function(EE) {
-           return !(EE.length < GE * xE) && YE.every((mE => {
-             let {
-               x: XE,
-               y: uE,
-               color: OE
-             } = mE;
-             const pE = uE * GE + XE * wE;
-             return OE.every(((mE, XE) => Math.abs(EE[pE + XE] - mE) <= FE))
-           }))
- ... (29 more removed lines; see GitHub link above)
+         var Qk = Gk(4),
+           hk = Gk(5),
+           ck = Gk(11),
+           xk = Gk(12);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L338-L473` → after: `L160-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L160-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L160-L181) · [Before (L338-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L338-L473)

```diff
-     function Om(EE) {
-       return EE.includes("Web page caused context loss and was blocked")
-     }
- 
-     function pm() {
-       const EE = document.createElement("canvas");
-       let mE = "";
-       EE.addEventListener("webglcontextcreationerror", (EE => {
-         mE = EE.statusMessage
-       }));
-       try {
-         var XE, uE;
-         null === (XE = EE.getContext("webgl")) || void 0 === XE || null === (uE = XE.getExtension("WEBGL_lose_context")) || void 0 === uE || uE.loseContext()
-       } catch (OE) {
-         return String(OE)
-       }
- ... (120 more removed lines; see GitHub link above)
+         function Hk(kk) {
+           var mk = xk.locate(kk);
+           if (!mk) return null;
+           for (var Gk = 0, Qk = mk; Gk < Qk.length; Gk++) {
+             var Hk = Qk[Gk],
+               Jk = ck.extract(kk, Hk),
+               dk = hk.decode(Jk.matrix);
+             if (dk) return {
+               binaryData: dk.bytes,
+               data: dk.text,
+               chunks: dk.chunks,
+               version: dk.version,
+               location: {
+                 topRightCorner: Jk.mappingFunction(Hk.dimension, 0),
+                 topLeftCorner: Jk.mappingFunction(0, 0),
+                 bottomRightCorner: Jk.mappingFunction(Hk.dimension, Hk.dimension),
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L480-L588` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L184) · [Before (L480-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L480-L588)

```diff
-           try {
-             var OE;
-             null === (OE = mE.getExtension("WEBGL_lose_context")) || void 0 === OE || OE.loseContext()
-           } catch {}
-           return uE
-         }(document.createElement("canvas")),
-         webgl1First: () => sm((() => Jm((0, LE.getOperatingSystem)(), zE.t))),
-         offAfterLoss: EE => sm((() => EE ? (0, oE.P)() : UE.e.isWebGpuOffAfterLoss())),
-         fewWasmMemories: hE.d,
-         firefox148: HE.d,
-         winOldChromium: () => yE.o,
-         oldIntelDriver: EE => sm((() => (0, JE.f)(EE))),
-         intelGen9: EE => sm((() => (0, JE.p)(EE))),
-         storeIntelGen9Verdict: EE => {
-           PE.f.setItem(JE.J, EE)
-         },
- ... (93 more removed lines; see GitHub link above)
+           return null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L590-L608` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L186-L188) · [Before (L590-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L590-L608)

```diff
-       }
-       return null
-     }
- 
-     function im(EE) {
-       try {
-         return EE()
-       } catch {
-         return null
-       }
-     }
- 
-     function sm(EE) {
-       try {
-         return EE()
-       } catch {
- ... (3 more removed lines; see GitHub link above)
+         var Jk = {
+           inversionAttempts: "attemptBoth"
+         };
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L610-L612` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L190-L209) · [Before (L610-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L610-L612)

```diff
-     function Rm(EE) {
-       return "lite" === EE ? "webgpu" : "webgl2" === EE || "babylon" === EE ? "webgl" : null
-     }
+         function dk(kk, mk, Gk, hk) {
+           void 0 === hk && (hk = {});
+           var ck = Jk;
+           Object.keys(ck || {}).forEach((function(kk) {
+             ck[kk] = hk[kk] || ck[kk]
+           }));
+           var xk = "attemptBoth" === ck.inversionAttempts || "invertFirst" === ck.inversionAttempts,
+             dk = "onlyInvert" === ck.inversionAttempts || "invertFirst" === ck.inversionAttempts,
+             Zk = Qk.binarize(kk, mk, Gk, xk),
+             jk = Zk.binarized,
+             Mk = Zk.inverted,
+             nk = Hk(dk ? Mk : jk);
+           return nk || "attemptBoth" !== ck.inversionAttempts && "invertFirst" !== ck.inversionAttempts || (nk = Hk(dk ? jk : Mk)), nk
+         }
+         dk.default = dk, mk.default = dk
+       }, function(kk, mk, Gk) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L614-L646` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L211-L212) · [Before (L614-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L614-L646)

```diff
-     function Bm(EE) {
-       return "none" === EE || "compatibility_mode" === EE
-     }
-     async function fm() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hm();
-       const mE = await async function(EE) {
-         var mE, XE, uE, OE, pE, UE, DE, qE, CE, IE;
-         const cE = Wm(EE),
-           {
-             source: LE
-           } = cE,
-           ME = !cE.asked,
-           eE = "gpu" in cE && cE.heldBack,
-           AE = function(EE) {
-             let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return eE && !Bm(EE) ? {
- ... (17 more removed lines; see GitHub link above)
+         function hk(kk, mk, Gk) {
+           return kk < mk ? mk : kk > Gk ? Gk : kk
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L648-L688` → after: `L214-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L214-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L214-L269) · [Before (L648-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L648-L688)

```diff
-         if ("string" === typeof PE) return AE(PE);
-         const {
-           adapter: oE,
-           compatibility: JE
-         } = PE, TE = (0, QE.e)(oE);
-         if ((0, QE.k)(oE)) return AE("software_adapter", TE);
-         const yE = EE.windows() && Tm((0, lE.h)(TE.vendor, TE.architecture));
-         if (EE.storeHoldbackSpared(yE), eE && !yE) return AE("webgl_holdback");
-         const bE = EE.intelGen9(oE);
-         EE.storeIntelGen9Verdict(bE);
-         const HE = bE ? null : EE.gpuClassWebGlArm(oE);
-         EE.storeGpuClassVerdict(null !== HE && void 0 !== HE && HE);
-         const hE = EE.webGlDefaultFamily(TE);
-         EE.storeWebGlDefaultFamilyVerdict(hE);
-         const zE = EE.oldIntelDriver(oE);
-         null === (mE = EE.storeOldIntelSeen) || void 0 === mE || mE.call(EE, zE);
- ... (25 more removed lines; see GitHub link above)
+         var ck = function() {
+           function kk(kk, mk) {
+             this.width = kk, this.data = new Uint8ClampedArray(kk * mk)
+           }
+           return kk.prototype.get = function(kk, mk) {
+             return this.data[mk * this.width + kk]
+           }, kk.prototype.set = function(kk, mk, Gk) {
+             this.data[mk * this.width + kk] = Gk
+           }, kk
+         }();
+         mk.binarize = function(kk, mk, Gk, xk) {
+           if (kk.length !== mk * Gk * 4) throw new Error("Malformed data passed to binarizer.");
+           for (var Hk = new ck(mk, Gk), Jk = 0; Jk < mk; Jk++)
+             for (var dk = 0; dk < Gk; dk++) {
+               var Zk = kk[4 * (dk * mk + Jk) + 0],
+                 jk = kk[4 * (dk * mk + Jk) + 1],
+ ... (40 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L690-L896` → after: `L271-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L271-L278) · [Before (L690-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L690-L896)

```diff
-         return KE
-       }(EE).finally(jE.B);
-       if (Bm(mE.reason)) return {
-         backend: "webgpu",
-         ...mE
-       };
-       const XE = "webgl1" === EE.override(),
-         uE = "not_requested" === mE.reason && ("override" === mE.source || "claim" === mE.source),
-         OE = !XE && !uE && EE.webgl1First();
-       if (!XE && !OE && EE.webgl2()) return {
-         backend: "webgl",
-         ...mE
-       };
-       const pE = EE.webgl1();
-       return 0 === pE.length ? {
-         backend: "webgl1",
- ... (191 more removed lines; see GitHub link above)
+       }, function(kk, mk, Gk) {
+         Object.defineProperty(mk, "__esModule", {
+           value: !0
+         });
+         var Qk = Gk(0),
+           hk = Gk(6),
+           ck = Gk(9),
+           xk = Gk(10);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L898-L913` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L280-L282) · [Before (L898-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L898-L913)

```diff
-     function lX(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !qX(),
-         XE = arguments.length > 2 ? arguments[2] : void 0;
-       return mE ? function(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UE.e,
-           XE = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const uE = "start_failed" === EE || "pipeline_failed" === EE,
-             OE = (0, Em.j)(EE, XE),
-             pE = mE.turnOffWebGpuAfterDeviceLoss(uE ? "visible" : (0, oE.k)((0, AE.j)()), uE, OE);
-           return xm && (0, qE.v)("webgpuLoss"), mE.isWebGpuOffAfterLoss() && "webgpu" === Rm(PE.f.getItem(IE.f)) && PE.f.removeItem(IE.f), (0, DE.k)("webgpuloss") && (0, CE.d)((mE => {
-             var XE;
-             mE.noteWebGpuLoss("wasm", pE ? EE : `${EE}, which storage didn't keep`, null !== (XE = OE.message) && void 0 !== XE ? XE : null)
-           })), pE
-         } catch {
-           return !1
+         function Hk(kk, mk) {
+           for (var Gk = kk ^ mk, Qk = 0; Gk;) Qk++, Gk &= Gk - 1;
+           return Qk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1020-L1289` → after: `L285-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L285-L497) · [Before (L1020-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1020-L1289)

```diff
-     function UE() {
-       return (0, OE.j)() || (0, lE.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, pE.h)() ? "low" : "classic"
-     }
-     const DE = {
-         classic: 0,
-         low: 1
-       },
-       qE = 0,
-       CE = 1,
-       IE = 2,
-       cE = 3,
-       LE = {
-         [CE]: "another build's",
-         [IE]: "altered",
-         [cE]: "not a look's file"
-       },
- ... (254 more removed lines; see GitHub link above)
+         function Jk(kk, mk) {
+           return mk << 1 | kk
+         }
+         var dk = [{
+             bits: 21522,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 0
+             }
+           }, {
+             bits: 20773,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 1
+             }
+           }, {
+ ... (197 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1291-L1303` → after: `L499-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L499-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L499-L525) · [Before (L1291-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1291-L1303)

```diff
-     function wE(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       switch (EE) {
-         case "override":
-           return `override:${null!==mE&&void 0!==mE?mE:"unknown"}`;
-         case "setting":
-           return `setting:${(0,FE.g)(!1,XE)}`;
-         case "claim":
-           return "claim:diag";
-         case "pack":
-         case "default":
-           return EE;
-         default:
+         function jk(kk, mk, Gk) {
+           for (var hk = Zk[Gk.dataMask], ck = kk.height, xk = function(kk) {
+               var mk = 17 + 4 * kk.versionNumber,
+                 Gk = Qk.BitMatrix.createEmpty(mk, mk);
+               Gk.setRegion(0, 0, 9, 9, !0), Gk.setRegion(mk - 8, 0, 8, 9, !0), Gk.setRegion(0, mk - 8, 9, 8, !0);
+               for (var hk = 0, ck = kk.alignmentPatternCenters; hk < ck.length; hk++)
+                 for (var xk = ck[hk], Hk = 0, Jk = kk.alignmentPatternCenters; Hk < Jk.length; Hk++) {
+                   var dk = Jk[Hk];
+                   6 === xk && 6 === dk || 6 === xk && dk === mk - 7 || xk === mk - 7 && 6 === dk || Gk.setRegion(xk - 2, dk - 2, 5, 5, !0)
+                 }
+               return Gk.setRegion(6, 9, 1, mk - 17, !0), Gk.setRegion(9, 6, mk - 17, 1, !0), kk.versionNumber > 6 && (Gk.setRegion(mk - 11, 0, 3, 6, !0), Gk.setRegion(0, mk - 11, 6, 3, !0)), Gk
+             }(mk), Hk = [], dk = 0, jk = 0, Mk = !0, nk = ck - 1; nk > 0; nk -= 2) {
+             6 === nk && nk--;
+             for (var ek = 0; ek < ck; ek++)
+               for (var Xk = Mk ? ck - 1 - ek : ek, Uk = 0; Uk < 2; Uk++) {
+                 var gk = nk - Uk;
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1305-L1359` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L527) · [Before (L1305-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1305-L1359)

```diff
-       }
-     }
-     var GE = XE(41301);
-     const vE = "wasmJoinBuild";
-     let nE = null,
-       VE = null,
-       YE = null;
- 
-     function kE(EE) {
-       YE = EE
-     }
-     let rE = !1;
- 
-     function ZE() {
-       rE = !0
-     }
- ... (39 more removed lines; see GitHub link above)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1361-L1373` → after: `L529-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L529-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L529-L595) · [Before (L1361-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1361-L1373)

```diff
-     function qm() {
-       if (null === nE) {
-         cE.f.removeItem("wasmLastPick"), cE.f.removeItem("wasmGuessVerdict");
-         try {
-           localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
-         } catch {}(0, CE.n)(), nE = (0, ME.j)().then((() => (0, eE.K)(SE.f))).then((EE => (LE.d.notePick(EE, (0, lE.pageOperatingSystem)()), function(EE) {
-           if (null !== EE && !("missing" in EE) && "not_requested" === EE.reason) try {
-             (0, NE.g)({
-               id: "device.webgpu_not_requested",
-               value: wE(EE.source, (0, eE.Q)())
-             })
-           } catch (mE) {
-             console.error("Failed to report device.webgpu_not_requested", mE)
+         function Mk(kk) {
+           var mk = function(kk) {
+             var mk = kk.height,
+               Gk = Math.floor((mk - 17) / 4);
+             if (Gk <= 6) return xk.VERSIONS[Gk - 1];
+             for (var Qk = 0, hk = 5; hk >= 0; hk--)
+               for (var ck = mk - 9; ck >= mk - 11; ck--) Qk = Jk(kk.get(ck, hk), Qk);
+             var dk = 0;
+             for (ck = 5; ck >= 0; ck--)
+               for (hk = mk - 9; hk >= mk - 11; hk--) dk = Jk(kk.get(ck, hk), dk);
+             for (var Zk, jk = 1 / 0, Mk = 0, nk = xk.VERSIONS; Mk < nk.length; Mk++) {
+               var ek = nk[Mk];
+               if (ek.infoBits === Qk || ek.infoBits === dk) return ek;
+               var Xk = Hk(Qk, ek.infoBits);
+               Xk < jk && (Zk = ek, jk = Xk), (Xk = Hk(dk, ek.infoBits)) < jk && (Zk = ek, jk = Xk)
+             }
+ ... (51 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1413` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L598) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1413)

```diff
-             return (0, eE.Mb)((0, lE.getOperatingSystem)(), UE.j)
+             return hk.decode(Mk, mk.versionNumber)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1415` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L600) · [Before (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1415)

```diff
-             return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", EE), !1
+             return null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1417-L1561` → after: `L602-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L602-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L602-L616) · [Before (L1417-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1417-L1561)

```diff
-         }() ? "webgl1" : "webgl"
-       }(EE) : "none" === XE ? null : "string" === typeof XE && void 0 !== (0, uE.e)(EE, XE) ? XE : (mE && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(XE)}, is none of this client's: guessing WebGL2's`), "webgl")
-     }
-     async function em() {
-       if (null === SE.f) return Im(null);
-       const EE = Mm(SE.f, !0);
-       return "webgl" === EE && (0, AE.b)((0, AE.d)()).catch((() => {})), null === EE ? null : SE.f[EE]()
-     }
- 
-     function Am() {
-       if (null !== nE || null === SE.f) return;
-       const EE = Mm(SE.f, !1);
-       ("webgl" === EE || "webgpu" === EE && (0, UE.m)()) && (0, GE.e)()
-     }
-     let Pm = null,
-       om = null,
- ... (129 more removed lines; see GitHub link above)
+         }
+         mk.decode = function(kk) {
+           if (null == kk) return null;
+           var mk = Mk(kk);
+           if (mk) return mk;
+           for (var Gk = 0; Gk < kk.width; Gk++)
+             for (var Qk = Gk + 1; Qk < kk.height; Qk++) kk.get(Gk, Qk) !== kk.get(Qk, Gk) && (kk.set(Gk, Qk, !kk.get(Gk, Qk)), kk.set(Qk, Gk, !kk.get(Qk, Gk)));
+           return Mk(kk)
+         }
+       }, function(kk, mk, Gk) {
+         Object.defineProperty(mk, "__esModule", {
+           value: !0
+         });
+         var Qk, hk, ck = Gk(7),
+           xk = Gk(8);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1563-L1580` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L618-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L618-L629) · [Before (L1563-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1563-L1580)

```diff
-     function CE(EE, mE) {
-       return "lost" !== EE && "frames_refused" !== EE ? {} : (0, uE.t)("frames_refused" === EE ? EE : null === mE || void 0 === mE ? void 0 : mE.reason, null === mE || void 0 === mE ? void 0 : mE.message)
-     }
-   },
-   41351: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE,
-       f: () => pE
-     });
-     var uE = XE(41354);
-     const OE = new WeakSet;
-     const pE = {
-         webgpu: async () => (function() {
-           let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
-           if (void 0 === EE || OE.has(EE.prototype)) return;
-           OE.add(EE.prototype);
- ... (2 more removed lines; see GitHub link above)
+         function Hk(kk, mk) {
+           for (var Gk = [], Qk = "", hk = [10, 12, 14][mk], ck = kk.readBits(hk); ck >= 3;) {
+             if ((dk = kk.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
+             var xk = Math.floor(dk / 100),
+               Hk = Math.floor(dk / 10) % 10,
+               Jk = dk % 10;
+             Gk.push(48 + xk, 48 + Hk, 48 + Jk), Qk += xk.toString() + Hk.toString() + Jk.toString(), ck -= 3
+           }
+           if (2 === ck) {
+             if ((dk = kk.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
+             xk = Math.floor(dk / 10), Hk = dk % 10, Gk.push(48 + xk, 48 + Hk), Qk += xk.toString() + Hk.toString()
+           } else if (1 === ck) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1582-L1592` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L631-L632) · [Before (L1582-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1582-L1592)

```diff
-             const OE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.requiredLimits) && void 0 !== XE ? XE : {},
-               pE = Object.keys(OE).filter((EE => !(EE in this.limits)));
-             if (0 === pE.length) return mE.call(this, EE);
-             const lE = Object.fromEntries(Object.entries(OE).filter((EE => {
-               let [mE] = EE;
-               return mE in this.limits
-             })));
-             return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${pE.join(", ")}`), (0, uE.reportDroppedRequiredLimits)(pE), mE.call(this, {
-               ...EE,
-               requiredLimits: lE
-             })
+             if ((dk = kk.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
+             Gk.push(48 + dk), Qk += dk.toString()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1594-L1608` → after: `L634-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L634-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L634-L644) · [Before (L1594-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1594-L1608)

```diff
-         }(), (await XE.e(7).then((() => XE(44774)))).bloxdWasmWebgpu),
-         webgl: async () => (await XE.e(5).then((() => XE(44785)))).bloxdWasmWebgl,
-         webgl1: async () => (await XE.e(6).then((() => XE(44796)))).bloxdWasmWebgl1
-       },
-       lE = async () => (await XE.e(4).then((() => XE(44809)))).compileAnimationPackInWasm
-   },
-   41348: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => qE
-     });
-     var uE = XE(981),
-       OE = XE(129),
-       pE = XE(817);
-     const lE = new Set(["android", "ios"]);
-     let UE = null;
+           return {
+             bytes: Gk,
+             text: Qk
+           }
+         }! function(kk) {
+           kk.Numeric = "numeric", kk.Alphanumeric = "alphanumeric", kk.Byte = "byte", kk.Kanji = "kanji", kk.ECI = "eci"
+         }(Qk = mk.Mode || (mk.Mode = {})),
+         function(kk) {
+           kk[kk.Terminator = 0] = "Terminator", kk[kk.Numeric = 1] = "Numeric", kk[kk.Alphanumeric = 2] = "Alphanumeric", kk[kk.Byte = 4] = "Byte", kk[kk.Kanji = 8] = "Kanji", kk[kk.ECI = 7] = "ECI"
+         }(hk || (hk = {}));
+         var Jk = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z", " ", "$", "%", "*", "+", "-", ".", "/", ":"];
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1610-L1630` → after: `L646-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L646-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L646-L656) · [Before (L1610-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1610-L1630)

```diff
-     function DE() {
-       return UE ??= function() {
-         let EE = null;
-         try {
-           var mE, XE, OE;
-           const lE = document.createElement("canvas"),
-             UE = {
-               powerPreference: pE.b
-             };
-           if (EE = null !== (mE = lE.getContext("webgl2", UE)) && void 0 !== mE ? mE : lE.getContext("webgl", UE), !EE) return null;
-           const DE = EE.getExtension("WEBGL_debug_renderer_info");
-           if (!DE) return "unknown";
-           const qE = String(null !== (XE = EE.getParameter(DE.UNMASKED_RENDERER_WEBGL)) && void 0 !== XE ? XE : "");
-           return "" === qE ? "unknown" : (0, uE.l)(String(null !== (OE = EE.getParameter(DE.UNMASKED_VENDOR_WEBGL)) && void 0 !== OE ? OE : ""), qE)
-         } catch {
-           return null
- ... (5 more removed lines; see GitHub link above)
+         function dk(kk, mk) {
+           for (var Gk = [], Qk = "", hk = [9, 11, 13][mk], ck = kk.readBits(hk); ck >= 2;) {
+             var xk = kk.readBits(11),
+               Hk = Math.floor(xk / 45),
+               dk = xk % 45;
+             Gk.push(Jk[Hk].charCodeAt(0), Jk[dk].charCodeAt(0)), Qk += Jk[Hk] + Jk[dk], ck -= 2
+           }
+           return 1 === ck && (Hk = kk.readBits(6), Gk.push(Jk[Hk].charCodeAt(0)), Qk += Jk[Hk]), {
+             bytes: Gk,
+             text: Qk
+           }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1656-L1667` → after: `L659-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L659-L673) · [Before (L1656-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1656-L1667)

```diff
-     function DE() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UE;
-       if (lE.f) return;
-       const mE = (0, OE.pageOperatingSystem)();
-       if ("android" !== mE && "windows" !== mE) return;
-       if ("windows" === mE) {
-         if ((0, lE.b)("webgl_default")) return;
-         return EE => "qualcomm" === (0, OE.normaliseGpuVendor)((0, pE.e)(EE).vendor)
-       }
-       const XE = (0, uE.u)();
-       return null !== XE && EE.has(XE) ? EE => (0, uE.s)((0, pE.e)(EE).vendor, XE) : void 0
-     }
+         function Zk(kk, mk) {
+           for (var Gk = [], Qk = "", hk = [8, 16, 16][mk], ck = kk.readBits(hk), xk = 0; xk < ck; xk++) {
+             var Hk = kk.readBits(8);
+             Gk.push(Hk)
+           }
+           try {
+             Qk += decodeURIComponent(Gk.map((function(kk) {
+               return "%" + ("0" + kk.toString(16)).substr(-2)
+             })).join(""))
+           } catch (Jk) {}
+           return {
+             bytes: Gk,
+             text: Qk
+           }
+         }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1669-L1679` → after: `L675-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L675-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L675-L740) · [Before (L1669-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1669-L1679)

```diff
-     function qE(EE, mE) {
-       return "override" === EE ? () => !0 : mE()
-     }
-     async function CE() {
-       try {
-         const EE = DE(),
-           mE = navigator.gpu;
-         if (void 0 === EE || void 0 === mE) return !1;
-         const XE = await (0, pE.p)(mE, {
-           seed: !1,
-           compatibility: EE
+         function jk(kk, mk) {
+           for (var Gk = [], Qk = "", hk = [8, 10, 12][mk], ck = kk.readBits(hk), Hk = 0; Hk < ck; Hk++) {
+             var Jk = kk.readBits(13),
+               dk = Math.floor(Jk / 192) << 8 | Jk % 192;
+             dk += dk < 7936 ? 33088 : 49472, Gk.push(dk >> 8, 255 & dk), Qk += String.fromCharCode(xk.shiftJISTable[dk])
+           }
+           return {
+             bytes: Gk,
+             text: Qk
+           }
+         }
+         mk.decode = function(kk, mk) {
+           for (var Gk, xk, Jk, Mk, nk = new ck.BitStream(kk), ek = mk <= 9 ? 0 : mk <= 26 ? 1 : 2, Xk = {
+               text: "",
+               bytes: [],
+               chunks: [],
+ ... (50 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L1681-L1719` → after: `L742-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L742-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/280.js#L742-L9825) · [Before (L1681-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/280.js#L1681-L1719)

```diff
-         return "string" !== typeof XE && XE.compatibility && !(0, pE.k)(XE.adapter)
-       } catch (EE) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", EE), !1
-       }
-     }
-   },
-   41301: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => UE,
-       i: () => DE
-     });
-     var uE = XE(817);
-     let OE = !1;
- 
-     function pE() {
-       let EE = null;
- ... (23 more removed lines; see GitHub link above)
+         var Qk = function() {
+           function kk(kk) {
+             this.byteOffset = 0, this.bitOffset = 0, this.bytes = kk
+           }
+           return kk.prototype.readBits = function(kk) {
+             if (kk < 1 || kk > 32 || kk > this.available()) throw new Error("Cannot read " + kk.toString() + " bits");
+             var mk = 0;
+             if (this.bitOffset > 0) {
+               var Gk = 8 - this.bitOffset,
+                 Qk = kk < Gk ? kk : Gk,
+                 hk = 255 >> 8 - Qk << (ck = Gk - Qk);
+               mk = (this.bytes[this.byteOffset] & hk) >> ck, kk -= Qk, this.bitOffset += Qk, 8 === this.bitOffset && (this.bitOffset = 0, this.byteOffset++)
+             }
+             if (kk > 0) {
+               for (; kk >= 8;) mk = mk << 8 | 255 & this.bytes[this.byteOffset], this.byteOffset++, kk -= 8;
+               var ck;
+ ... (9068 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   38848: (EE, mE, XE) => {
+   38964: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L6-L31` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L7) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => uE,
-       armourReductionOf: () => vE,
-       clipSizeOf: () => GE,
-       creativeAltNames: () => Im,
-       creativeCategoryOf: () => um,
-       creativeItemCategories: () => DE,
-       creativeItemCategoryIcons: () => qE,
-       creativeItemIds: () => Em,
-       dashImpulseOf: () => nE,
-       descriptionOf: () => NE,
-       displayNameOf: () => xE,
-       dropsNothing: () => kE,
-       enchantmentPerksOf: () => aE,
-       gunTypeOf: () => YE,
-       harvestsNullLevelOf: () => rE,
-       isDevOnlyItem: () => Um,
- ... (10 more removed lines; see GitHub link above)
+       coreDevTools: () => hk,
+       devTools: () => ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L33-L60` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L9-L22) · [Before (L33-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L33-L60)

```diff
-     const uE = 8836,
-       OE = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       pE = "SL4%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$cP4Eb4]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       lE = "S-$SW$$R&$bN2$[-$MU$$aT0$+$Ub.$)$'$)$4$)$X*$I6$-$%$%$NU1$CV1$%%%$]5$b7$_Y4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$[P1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%Z_6$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S … [truncated]
-       UE = "Crafting Table|Cauldron|Sign|One-Way Glass|Bowl Of Cranberries|Root Flounder Fish|Gray Directional Arrow|Light Gray Directional Arrow|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|C … [truncated]
-       DE = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       qE = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (12 more removed lines; see GitHub link above)
+     var Qk = Gk(1553);
+     const hk = {
+       tools: Gk(38971).d,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L62-L70` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L24-L27) · [Before (L62-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L62-L70)

```diff
-     }
- 
-     function ME(EE, mE, XE) {
-       const uE = LE(EE);
-       let OE = null,
-         pE = [];
-       return EE => {
-         const lE = uE(EE);
-         if (0 !== lE) return null === OE && (OE = mE.split(IE.m), pE = new Array(OE.length)), pE[lE - 1] ??= XE(OE[lE - 1])
+     };
+     const ck = new class {
+       constructor() {
+         this.host = hk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L72-L182` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L29-L30) · [Before (L72-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L72-L182)

```diff
-     }
- 
-     function eE(EE) {
-       return EE
-     }
- 
-     function AE(EE) {
-       return EE === IE.c ? null : (0, IE.s)(EE)
-     }
-     const PE = ME("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       oE = ME("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($+#%$+##$#4+ … [truncated]
-       JE = new Map,
-       TE = new Map;
-     let yE = -1;
- 
-     function bE(EE, mE, XE) {
- ... (95 more removed lines; see GitHub link above)
+       setHost(kk) {
+         this.host = null !== kk && void 0 !== kk ? kk : hk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L184-L250` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L32-L33) · [Before (L184-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L184-L250)

```diff
-       return tE
-     }
-     let mm = null;
- 
-     function Xm(EE) {
-       const mE = Em(),
-         XE = function() {
-           if (null === mm) {
-             const EE = new Map,
-               mE = new IE.n(pE);
-             let XE = 0;
-             for (; !mE.done;) XE += (0, IE.z)(mE.next()), EE.set(XE, EE.size);
-             mm = EE
-           }
-           return mm
-         }();
- ... (51 more removed lines; see GitHub link above)
+       supports(kk) {
+         return this.host.tools.has(kk)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L252-L253` → after: `L35-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L35-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/281.js#L35-L50) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/281.js#L252-L253)

```diff
-       return Cm
-     }
+       downloadScene(kk, mk) {
+         return this.host.downloadScene(kk, mk)
+       }
+       setAmbientLightIntensity(kk) {
+         return this.host.setAmbientLightIntensity(kk)
+       }
+       capturePhoto(kk, mk, Gk) {
+         return this.host.capturePhoto(kk, mk, Gk)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, Qk.T)((() => {
+       ck.setHost(hk)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [282];
+ export const ids = [281, 282];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L153` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L153)

```diff
-   39021: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => bE,
-       g: () => hE,
-       j: () => HE
-     });
-     var uE = XE(86),
-       OE = XE(452),
-       pE = XE(4247),
-       lE = XE(1607),
-       UE = XE(1991),
-       DE = XE(1897),
-       qE = XE(1530),
-       CE = XE(25),
-       IE = XE(1401),
-       cE = XE(39030),
- ... (134 more removed lines; see GitHub link above)
+   38971: (kk, mk, Gk) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L157-L174` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L8) · [Before (L157-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L157-L174)

```diff
-     var uE = XE(146),
-       OE = XE(25),
-       pE = XE(2682),
-       lE = XE(1806),
-       UE = XE(2050);
- 
-     function DE() {
-       const EE = (0, UE.useNavigatePreserveSearch)(),
-         {
-           gameNameWithVariation: mE,
-           review: XE
-         } = (0, pE.k)("connectedGame");
-       return () => {
-         XE ? (0, UE.navigateToHomePage)() : (0, lE.jb)((() => {
-           (0, OE.l)("inGameReplay"), EE((0, uE.c)(mE))
-         }), "video_start")
- ... (2 more removed lines; see GitHub link above)
+     const Qk = new Set(["chunkBorders"])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L176-L178` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L10-L13) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L176-L178)

```diff
-   64468: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => EX
+   38964: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       coreDevTools: () => hk,
+       devTools: () => ck
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L180-L894` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L15) · [Before (L180-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L180-L894)

```diff
-     var uE = XE(86);
-     const OE = "bedwarsLobby";
-     var pE = XE(4274),
-       lE = XE(64473),
-       UE = XE(1392),
-       DE = XE.n(UE),
-       qE = XE(452),
-       CE = XE(441),
-       IE = XE(735),
-       cE = XE(1394),
-       LE = XE(12735),
-       ME = XE(2682),
-       eE = XE(1897),
-       AE = XE(2599),
-       PE = XE(1991),
-       oE = XE(1530),
- ... (699 more removed lines; see GitHub link above)
+     var Qk = Gk(1553);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L896-L899` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L17-L19) · [Before (L896-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L896-L899)

```diff
-       id: 0,
-       at: 0,
-       accent: {
-         tone: "Red"
+       tools: Gk(38971).d,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L901-L1080` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L21-L29) · [Before (L901-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L901-L1080)

```diff
-       iconItem: (0, hE.i)("Red"),
-       title: "\xa0",
-       sub: ""
-     };
- 
-     function Mm(EE) {
-       let {
-         toast: mE,
-         sizer: XE = !1
-       } = EE;
-       const {
-         accent: uE,
-         iconItem: OE,
-         icon: pE = "arrow-up",
-         title: lE,
-         sub: UE
- ... (164 more removed lines; see GitHub link above)
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1082-L1282` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L31-L33) · [Before (L1082-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1082-L1282)

```diff
- 
-     function zm(EE) {
-       if (EE.length <= 4) return EE;
-       const mE = EE.reduce(((EE, mE) => mE.at < EE.at ? mE : EE));
-       return EE.filter((EE => EE !== mE))
-     }
-     let Qm = 1;
- 
-     function Sm(EE, mE) {
-       var XE, OE;
-       const {
-         t: pE
-       } = (0, oE.F)(), lE = (0, TE.l)(), UE = (0, TE.i)(), [DE, qE] = (0, uE.useState)(jm), CE = (0, uE.useRef)(0), IE = (0, uE.useRef)(0);
-       (0, uE.useEffect)((() => {
-         if (mE) return () => {
-           IE.current = performance.now()
- ... (185 more removed lines; see GitHub link above)
+     const ck = new class {
+       constructor() {
+         this.host = hk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1284-L1776` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L35-L36) · [Before (L1284-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1284-L1776)

```diff
-     }
- 
-     function im(EE) {
-       var mE, XE;
-       return new Map((null !== (mE = null === (XE = EE.wire) || void 0 === XE ? void 0 : XE[6]) && void 0 !== mE ? mE : []).map(((mE, XE) => {
-         let [uE] = mE;
-         return [uE, EE.scheduleAt[XE]]
-       })))
-     }
- 
-     function sm(EE) {
-       let {
-         store: mE,
-         mode: XE
-       } = EE;
-       const OE = (0, HE.f)(mE, "hud"),
- ... (477 more removed lines; see GitHub link above)
+       setHost(kk) {
+         this.host = null !== kk && void 0 !== kk ? kk : hk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1778-L1791` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L38-L39) · [Before (L1778-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1778-L1791)

```diff
-       open(EE) {
-         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         document.body.classList.add(tm);
-         const XE = (0, lE.f)(EE);
-         this.votes = XE, this.unregisterUi = (0, pE.P)((0, uE.createElement)(uE.Fragment, null, (0, uE.createElement)(am, {
-           store: this.store,
-           votes: XE,
-           mode: this.mode
-         }), mE), {
-           content: (0, uE.createElement)(fE, {
-             store: this.store,
-             titleKey: this.mode.boardTitleKey
-           })
-         })
+       supports(kk) {
+         return this.host.tools.has(kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1793-L1795` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L41-L42) · [Before (L1793-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1793-L1795)

```diff
-       close() {
-         var EE, mE;
-         document.body.classList.remove(tm), null === (EE = this.unregisterUi) || void 0 === EE || EE.call(this), this.unregisterUi = null, null === (mE = this.votes) || void 0 === mE || mE.dispose(), this.votes = null
+       downloadScene(kk, mk) {
+         return this.host.downloadScene(kk, mk)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1797-L1802` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L44-L45) · [Before (L1797-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1797-L1802)

```diff
-       RI(EE, mE) {
-         if (this.store.RI(EE, mE) && EE === OE) {
-           var XE;
-           const EE = this.store.get("lobby").wire;
-           null === (XE = this.votes) || void 0 === XE || XE.onCards("lobby" === EE[0] ? EE[7] : [])
-         }
+       setAmbientLightIntensity(kk) {
+         return this.host.setAmbientLightIntensity(kk)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1804-L1830` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L47-L48) · [Before (L1804-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1804-L1830)

```diff
-     }
-   },
-   38868: (EE, mE, XE) => {
-     XE.d(mE, {
-       B: () => LE,
-       D: () => cE,
-       F: () => DE,
-       J: () => CE,
-       K: () => oE,
-       c: () => pE,
-       e: () => OE,
-       i: () => UE,
-       k: () => IE,
-       m: () => qE,
-       q: () => lE,
-       s: () => eE,
- ... (11 more removed lines; see GitHub link above)
+       capturePhoto(kk, mk, Gk) {
+         return this.host.capturePhoto(kk, mk, Gk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1832-L1877` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L50-L51) · [Before (L1832-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1832-L1877)

```diff
-     }
- 
-     function UE(EE) {
-       return `${(0,uE.C)(EE)} Bed`
-     }
- 
-     function DE(EE) {
-       const mE = /^_?(\w+) Bed$/.exec(EE);
-       return mE ? (0, uE.u)(mE[1]) : null
-     }
- 
-     function qE(EE, mE) {
-       return EE(`${OE}team_${mE}`)
-     }
- 
-     function CE(EE, mE) {
- ... (30 more removed lines; see GitHub link above)
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1879-L1971` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/282.js#L53-L56) · [Before (L1879-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/282.js#L1879-L1971)

```diff
-     }
- 
-     function LE(EE) {
-       return "slowerRespawns" === EE ? "hourglass" : "shield-halved"
-     }
-     const ME = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
- 
-     function eE(EE, mE, XE) {
-       return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
-         level: (0, uE.v)(XE)
-       }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
-     }
- 
-     function AE(EE) {
-       return EE.chest ? null : pE.map((mE => {
-         let XE = 0;
- ... (77 more removed lines; see GitHub link above)
+     };
+     (0, Qk.T)((() => {
+       ck.setHost(hk)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   41125: (EE, mE, XE) => {
+   38975: (kk, mk, Gk) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/283.js#L6-L426) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       d: () => HE,
+       c: () => ak
+     });
+     var Qk = Gk(68),
+       hk = Gk(38992),
+       ck = Gk(19),
+       xk = Gk(1424),
+       Hk = Gk(4650),
+       Jk = Gk(7216),
+       dk = Gk(1919),
+       Zk = Gk(2940),
+       jk = Gk(1922),
+       Mk = Gk(4204),
+       nk = Gk(1913),
+       ek = Gk(1533),
+       Xk = Gk(2214),
+       Uk = Gk(2948),
+ ... (405 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L491` → after: `L430-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L430-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/283.js#L430-L438) · [Before (L10-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/283.js#L10-L491)

```diff
-     var uE = XE(41116),
-       OE = XE(6498),
-       pE = XE(41134),
-       lE = XE(6502);
-     const UE = new(XE(41141).c)(new URL(XE.p + XE.u(43), XE.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var DE = XE(1168),
-       qE = XE(129);
-     const CE = 3e4,
-       IE = 1e4;
-     let cE = null,
-       LE = !1,
-       ME = 0;
-     const eE = new Map;
- ... (466 more removed lines; see GitHub link above)
+     const Qk = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       hk = 16,
+       ck = 4;
+ 
+     function xk(kk) {
+       const mk = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (mk.length !== hk) return null;
+       for (const Gk of mk)
+         if (!Qk.includes(Gk)) return null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L496-L636` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/283.js#L443-L445) · [Before (L496-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/283.js#L496-L636)

```diff
-       ME = EE
-     }
- 
-     function hE() {
-       return ME
-     }
- 
-     function jE(EE) {
-       IE = EE
-     }
- 
-     function zE() {
-       return qE > 0
-     }
- 
-     function QE(EE) {
- ... (125 more removed lines; see GitHub link above)
+       const mk = [];
+       for (let Gk = 0; Gk < kk.length; Gk += ck) mk.push(kk.slice(Gk, Gk + ck));
+       return mk.join("-")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L826) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   41655: (EE, mE, XE) => {
+   42750: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Rm
+     });
+     Gk(42759);
+     var Qk = Gk(2063),
+       hk = Gk(1424),
+       ck = Gk(7291),
+       xk = Gk(6134),
+       Hk = Gk(1976),
+       Jk = Gk(39234),
+       dk = Gk(1500),
+       Zk = (Gk(5021), Gk(68)),
+       jk = Gk(1291),
+       Mk = Gk.n(jk),
+       nk = Gk(5036),
+ ... (807 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L20` → after: `L830-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L830-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/284.js#L830-L878) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L20)

```diff
-     var uE = XE(86),
-       OE = XE(5680);
- 
-     function pE(EE, mE, XE) {
-       const pE = (0, uE.useRef)(null),
-         {
-           width: lE,
-           height: UE
-         } = (0, OE.d)(EE);
-       (0, uE.useEffect)((() => {
-         const XE = mE(EE.current);
-         return pE.current = XE, () => {
-           XE.close(), pE.current = null
+     var Qk = Gk(5436),
+       hk = Gk(1424),
+       ck = Gk(5482),
+       xk = Gk(1913),
+       Hk = Gk(1322);
+ 
+     function Jk(kk) {
+       let {
+         text: mk,
+         shareLabel: Gk
+       } = kk;
+       const {
+         t: Jk
+       } = (0, hk.F)(), [dk, Zk] = (0, ck.m)(), jk = void 0 !== Gk && (0, ck.i)();
+       return (0, Hk.jsxs)("div", {
+         className: "CopyTextRow",
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L22-L26` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/284.js#L880) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/284.js#L22-L26)

```diff
-       }), [EE, mE]), (0, uE.useEffect)((() => {
-         lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
-       }), [lE, UE]), (0, uE.useEffect)((() => {
-         pE.current.show(XE)
-       }), [XE])
+       }), [kk, mk])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L29` → after: `L883-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L883-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/284.js#L883-L902) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/284.js#L29)

```diff
-   41642: (EE, mE, XE) => {
+   38980: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => hk,
+       g: () => Qk,
+       h: () => ck,
+       l: () => Hk,
+       n: () => xk
+     });
+     const Qk = "/index/gift-cards/redeem",
+       hk = "/index/gift-cards/purchased",
+       ck = "giftCardRedeem:tooFast";
+ 
+     function xk(kk) {
+       return "notRequired" !== (null === kk || void 0 === kk ? void 0 : kk.cancellationWaiver)
+     }
+     const Hk = {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L35-L86` → after: `L908-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L908-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/284.js#L908-L924) · [Before (L35-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/284.js#L35-L86)

```diff
-     var uE = XE(41651),
-       OE = XE(41649);
- 
-     function pE(EE, mE) {
-       let [XE, uE, OE] = EE;
-       return [0, .5, 1].map((EE => ({
-         timeFraction: EE,
-         rotation: {
-           Ep: "catmull-rom-spline",
-           point: [XE, uE, OE + (.5 === EE ? mE : 0)]
-         }
-       })))
-     }
- 
-     function lE(EE, mE, XE) {
-       return {
- ... (36 more removed lines; see GitHub link above)
+     const Qk = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       hk = 16,
+       ck = 4;
+ 
+     function xk(kk) {
+       const mk = kk.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (mk.length !== hk) return null;
+       for (const Gk of mk)
+         if (!Qk.includes(Gk)) return null;
+       return mk
+     }
+ 
+     function Hk(kk) {
+       const mk = [];
+       for (let Gk = 0; Gk < kk.length; Gk += ck) mk.push(kk.slice(Gk, Gk + ck));
+       return mk.join("-")
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L88-L346` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/284.js#L926) · [Before (L88-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/284.js#L88-L346)

```diff
-   38919: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => pE,
-       e: () => qE
-     });
-     var uE = XE(2093),
-       OE = XE(4493);
- 
-     function pE(EE) {
-       var mE;
-       return {
-         ...OE.c.store,
-         yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
-       }
-     }
- 
- ... (243 more removed lines; see GitHub link above)
+   42759: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   67070: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       MobPreview: () => IE
+   39030: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Xm,
+       h: () => Km,
+       k: () => hG,
+       m: () => QG,
+       q: () => xG,
+       s: () => am,
+       w: () => Ym,
+       z: () => Om,
+       C: () => tm,
+       F: () => cG,
+       H: () => bm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L19` → after: `L18-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L18-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L18-L350) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L19)

```diff
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(41655),
-       UE = XE(38912),
-       DE = XE(41642),
-       qE = XE(1412);
- 
-     function CE(EE) {
-       return UE.h.openMob(EE)
-     }
-     const IE = (0, uE.memo)((function(EE) {
+     var Qk = Gk(948),
+       hk = Gk(19),
+       ck = Gk(110),
+       xk = Gk(2113),
+       Hk = Gk(6894),
+       Jk = Gk(6029),
+       dk = Gk(6038),
+       Zk = Gk(6023),
+       jk = Gk(6019),
+       Mk = Gk(6027),
+       nk = Gk(6043),
+       ek = Gk(6052),
+       Xk = Gk(39);
+     const {
+       windows: Uk,
+       target: gk,
+ ... (317 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L21-L24` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L352-L353) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L21-L24)

```diff
-         mobType: mE,
-         variation: XE = null,
-         animation: OE = DE.i,
-         className: UE
+         fps: mk,
+         targetFps: Gk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L34` → after: `L355-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L355-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L355-L807) · [Before (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L26-L34)

```diff
-       const IE = (0, uE.useRef)(null),
-         cE = (0, uE.useMemo)((() => ({
-           mobType: mE,
-           variation: XE,
-           animation: OE
-         })), [mE, XE, OE]);
-       return (0, lE.c)(IE, CE, cE), (0, qE.jsx)("div", {
-         className: pE()("MobPreview", UE),
-         ref: IE
+       if (null === mk || null === Gk || Gk <= 0) return "fps unread";
+       const {
+         cleanShare: Qk,
+         dropShare: hk
+       } = dk.e.target;
+       return mk >= Gk * Qk ? "fps at target" : mk < Gk * hk ? "fps dropping" : "fps near target"
+     }
+ 
+     function zk(kk) {
+       let {
+         dpr: mk,
+         displayScale: Gk
+       } = kk;
+       return null === Gk ? "display scale none" : Math.abs(mk - Gk) < .001 ? "display scale same" : "display scale zoomed"
+     }
+ 
+ ... (437 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L36` → after: `L809-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L809-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L809-L846) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L36)

```diff
-     }))
+     }
+     let sm = 0,
+       kG = 0,
+       mG = 0,
+       GG = !1;
+ 
+     function QG() {
+       sm++
+     }
+ 
+     function hG(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (Am(), null === im) return;
+       kk - mG >= 1e3 && (GG = sm - kG > dk.e.sceneChange.meshesPerSecond, kG = sm, mG = kk);
+       const hk = lm(),
+         ck = ym.lastAuto();
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L38` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L848) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L38)

```diff
-   41655: (EE, mE, XE) => {
+   39032: (kk, mk, Gk) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L42-L43` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L852-L853) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L42-L43)

```diff
-     var uE = XE(86),
-       OE = XE(5680);
+     var Qk = Gk(110),
+       hk = Gk(799);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L46-L110` → after: `L856-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L856-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L856-L872) · [Before (L46-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L46-L110)

```diff
-       const pE = (0, uE.useRef)(null),
-         {
-           width: lE,
-           height: UE
-         } = (0, OE.d)(EE);
-       (0, uE.useEffect)((() => {
-         const XE = mE(EE.current);
-         return pE.current = XE, () => {
-           XE.close(), pE.current = null
-         }
-       }), [EE, mE]), (0, uE.useEffect)((() => {
-         lE <= 0 || UE <= 0 || pE.current.resize(lE, UE)
-       }), [lE, UE]), (0, uE.useEffect)((() => {
-         pE.current.show(XE)
-       }), [XE])
-     }
- ... (49 more removed lines; see GitHub link above)
+       if ("webgpu" === kk) return Gk ? ((0, Qk.seedGpuVendor)(Gk), {
+         vendor: Gk,
+         renderer: ""
+       }) : null;
+       try {
+         const Gk = function(kk, mk) {
+           if ("transferControlToOffscreen" in mk) return "webgl" === kk ? mk.getContext("webgl2") : mk.getContext("webgl");
+           return mk.getContext("webgl2")
+         }(kk, mk);
+         "webgl" === kk && Gk && (0, hk.J)(Gk);
+         const ck = null === Gk || void 0 === Gk ? void 0 : Gk.getExtension("WEBGL_debug_renderer_info");
+         if (Gk && ck) {
+           const kk = String(Gk.getParameter(ck.UNMASKED_VENDOR_WEBGL)),
+             mk = String(Gk.getParameter(ck.UNMASKED_RENDERER_WEBGL));
+           return (0, Qk.seedGpuVendor)(kk), (0, hk.N)(kk, mk), {
+             vendor: kk,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L113-L322` → after: `L875-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L875-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/285.js#L875-L878) · [Before (L113-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/285.js#L113-L322)

```diff
-       }
-     }
-     const UE = lE([0, 0, 0], [0, 0, 0], .07),
-       DE = (0, OE.d)((0, uE.b)(UE), "mobIdle"),
-       qE = lE([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       CE = lE([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       IE = (0, OE.d)((0, uE.b)(qE), "gunReady"),
-       cE = (0, OE.d)((0, uE.b)(CE), "gunAimed")
-   },
-   38919: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => pE,
-       e: () => qE
-     });
-     var uE = XE(2093),
-       OE = XE(4493);
- ... (194 more removed lines; see GitHub link above)
+         Gk && (0, hk.N)(String(Gk.getParameter(Gk.VENDOR)), String(Gk.getParameter(Gk.RENDERER)))
+       } catch {}
+       return null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L54) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   41607: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => lm
+   41633: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Qk,
+       e: () => hk
+     });
+     const Qk = "renderer",
+       hk = "bloxdRenderer"
+   },
+   41625: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => UG,
+       h: () => gm,
+       j: () => Jm,
+       n: () => qG,
+       p: () => Lm,
+       s: () => Om,
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L13` → after: `L56-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L56-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L56-L337) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L13)

```diff
-     var uE = XE(86),
-       OE = XE(2059);
-     const pE = "newPlayerDeal",
-       lE = 36e5,
-       UE = [4, 12, 20, 20, 30];
-     const DE = 12 * lE;
+     var Qk = Gk(818),
+       hk = Gk(439),
+       ck = Gk(939),
+       xk = Gk(948),
+       Hk = Gk(19),
+       Jk = Gk(1612),
+       dk = Gk(1567),
+       Zk = Gk(6915),
+       jk = Gk(41633),
+       Mk = Gk(5853),
+       nk = Gk(110),
+       ek = Gk(808),
+       Xk = Gk(822),
+       Uk = Gk(994),
+       gk = Gk(39),
+       lk = Gk(990),
+ ... (266 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L16` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L340) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L16)

```diff
-       return EE - DE
+       return kk.includes("Web page caused context loss and was blocked")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L19-L21` → after: `L343-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L343-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L343-L355) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L19-L21)

```diff
-     function CE(EE, mE, XE) {
-       const uE = qE(XE);
-       return mE >= uE && mE < XE && (null === EE.lastShownAt || EE.lastShownAt < uE)
+     function xm() {
+       const kk = document.createElement("canvas");
+       let mk = "";
+       kk.addEventListener("webglcontextcreationerror", (kk => {
+         mk = kk.statusMessage
+       }));
+       try {
+         var Gk, Qk;
+         null === (Gk = kk.getContext("webgl")) || void 0 === Gk || null === (Qk = Gk.getExtension("WEBGL_lose_context")) || void 0 === Qk || Qk.loseContext()
+       } catch (hk) {
+         return String(hk)
+       }
+       return mk
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L25-L63` → after: `L394-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L394-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L394-L409) · [Before (L25-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L25-L63)

```diff
-       const {
-         arrival: XE,
-         now: uE,
-         endsAt: OE,
-         playedOnDevice: pE
-       } = mE;
-       return !(uE >= OE || !pE) && (!(!CE(EE, uE, OE) && 0 !== EE.shownCount && null !== EE.lastShownAt) || "open" === XE && uE - EE.lastShownAt >= (DE = EE.shownCount, UE[Math.min(Math.max(DE, 1), UE.length) - 1] * lE));
-       var DE
-     }
-     var cE = XE(452),
-       LE = XE(2018),
-       ME = XE(25),
-       eE = XE(2200),
-       AE = XE(2714),
-       PE = XE(4731),
-       oE = XE(4735),
- ... (23 more removed lines; see GitHub link above)
+       return em.has(mk) || "chrome_os" === kk && Xm.has(mk)
+     }
+     const gm = new Map([
+       ["1636", ["gcn-5"]],
+       ["1638", ["gcn-5"]],
+       ["164c", ["rdna-2", "gcn-5"]],
+       ["15e7", ["rdna-2", "gcn-5"]]
+     ]);
+     const lm = 2,
+       pm = new Set(["powervr_rogue"]);
+ 
+     function qm(kk, mk) {
+       if ("chrome_os" !== kk) return !1;
+       const Gk = mk();
+       return null !== Gk && pm.has((0, xk.m)(Gk.vendor, Gk.renderer))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L66-L131` → after: `L412-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L412-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L412-L421) · [Before (L66-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L66-L131)

```diff
-       let {
-         shownView: mE,
-         close: XE,
-         shownAt: OE
-       } = EE;
-       const {
-         t: pE
-       } = (0, KE.F)(), lE = (0, BE.K)(), {
-         purchaseUnderWay: UE,
-         notice: DE,
-         needsLogin: qE,
-         buyPack: CE
-       } = (0, wE.c)("popup", (() => {
-         XE(!1)
-       })), IE = null === lE;
-       (0, uE.useEffect)((() => {
- ... (50 more removed lines; see GitHub link above)
+       return nm.has(kk)
+     }
+ 
+     function om(kk, mk, Gk) {
+       if ("android_qualcomm" === kk && mk === jm && "mobileAndroid" === Gk) return "adreno6_webgl2";
+       if (!Jm.has(kk)) return null;
+       if ("android_arm" === kk && mk === Zm) return "bifrost_webgl2";
+       if ("chromeos_intel" === kk) return "cros_intel_webgl2";
+       const Qk = "windows_intel_low" === kk ? Mm.get(mk) : void 0;
+       return void 0 !== Qk ? Qk : "android_arm" === kk && mk === dm && "mobileAndroid" !== Gk ? "webgpu_default" : "webgl_default"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L135-L141` → after: `L425-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L425-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L425-L433) · [Before (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L135-L141)

```diff
-       let {
-         arm: mE,
-         children: XE
-       } = EE;
-       return (0, uE.useEffect)((() => {
-         (0, BE.D)(!0)
-       }), []), (0, BE.O)(mE, "popup"), XE
+       let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       return um((() => {
+         var Gk, Qk, hk, Hk;
+         const Jk = null !== (Gk = null === (Qk = kk.info) || void 0 === Qk ? void 0 : Qk.vendor) && void 0 !== Gk ? Gk : "";
+         return "windows" === (0, nk.getOperatingSystem)() && "" !== Jk && "intel" !== (0, nk.normaliseGpuVendor)(Jk) ? null : ((0, nk.seedGpuVendor)(Jk), (0, Rk.l)() ? "webgl_default" : om((0, ck.i)(), function(kk, mk, Gk) {
+           let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           return Gk !== Zm || "" !== kk && !(0, xk.p)(kk, Zm) ? Qk && null !== Gk && (0, xk.p)(kk, Gk) ? Gk : (0, xk.j)(kk, mk) : Zm
+         }(Jk, null !== (hk = null === (Hk = kk.info) || void 0 === Hk ? void 0 : Hk.architecture) && void 0 !== hk ? hk : "", (0, xk.t)(), mk), Xk.siteUsed))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L145-L168` → after: `L437-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L437-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L437-L453) · [Before (L145-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L145-L168)

```diff
-       let mE = null;
-       const XE = {
-         current: 1 / 0
-       };
-       let uE = () => {};
-       bE.NotificationProvider.showCustomPopup({
-         body: OE => (uE = OE, (0, GE.jsx)(nE, {
-           arm: EE.arm,
-           children: (0, GE.jsx)(vE, {
-             shownView: EE,
-             close: EE => {
-               mE ??= EE, OE()
-             },
-             shownAt: XE
-           })
-         })),
- ... (8 more removed lines; see GitHub link above)
+       return um((() => {
+         var mk;
+         const Gk = function(kk, mk, Gk) {
+           const Qk = mk.architecture.toLowerCase(),
+             hk = kk => "" === Qk || kk.includes(Qk);
+           if ("windows" !== kk || "amd" !== (0, nk.normaliseGpuVendor)(mk.vendor) || ![...gm.values()].some(hk)) return !1;
+           const xk = Gk(),
+             Hk = null === xk ? void 0 : (0, ck.m)(xk.renderer),
+             Jk = void 0 === Hk ? void 0 : gm.get(Hk);
+           return void 0 !== Jk && hk(Jk)
+         }(null !== (mk = (0, nk.pageOperatingSystem)()) && void 0 !== mk ? mk : "other", kk, (() => {
+           var kk;
+           return null !== (kk = (0, Ik.r)()) && void 0 !== kk ? kk : (0, Ik.F)()
+         }));
+         if (!Gk) return null;
+         const hk = ek.d.vega_igpu_webgpu_v1;
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L171-L174` → after: `L456-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L456-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L456-L615) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L171-L174)

```diff
-     const YE = 2500,
-       kE = 6e4;
-     const rE = 500,
-       ZE = 6e4;
+ 
+     function Lm() {
+       var kk;
+       return {
+         gpu: null !== (kk = navigator.gpu) && void 0 !== kk ? kk : null,
+         webgl2: Ok.f,
+         webgl1: () => function(kk) {
+           let mk, Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sk.b;
+           try {
+             mk = kk.getContext("webgl")
+           } catch {
+             mk = null
+           }
+           if (null === mk) return [Qm];
+           const Qk = [];
+           try {
+ ... (144 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L177-L180` → after: `L618-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L618-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L618-L642) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L177-L180)

```diff
-       const mE = Date.now() + ZE;
-       return new Promise((XE => {
-         const uE = () => {
-           EE() ? (0, SE.h)() || bE.NotificationProvider.hasPopup() || (0, QE.l)() || (0, BE.q)() || (0, eE.y)() ? Date.now() > mE ? XE(!1) : setTimeout(uE, rE) : XE(!0) : XE(!1)
+       return "none" === kk || "compatibility_mode" === kk
+     }
+     async function Em() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lm();
+       const mk = await async function(kk) {
+         var mk, Gk, Qk, hk, ck, Hk, Jk, dk, Zk, jk;
+         const Mk = Km(kk),
+           {
+             source: nk
+           } = Mk,
+           ek = !Mk.asked,
+           Xk = "gpu" in Mk && Mk.heldBack;
+         let Uk = {};
+         const gk = function(kk) {
+           let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return Xk && !wm(kk) ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L182-L183` → after: `L644-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L644-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L644-L730) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L182-L183)

```diff
-         uE()
-       }))
+         if (!("gpu" in Mk)) return gk(Mk.refused);
+         let lk;
+         try {
+           lk = await (0, uk.o)((0, Tk.l)(Mk.gpu, {
+             compatibility: Om(kk, Mk)
+           }), gG, `requestAdapter didn't settle in ${gG/1e3} s`)
+         } catch {
+           return gk("adapter_error")
+         }
+         if ("string" === typeof lk) return gk(lk);
+         const {
+           adapter: pk,
+           compatibility: qk
+         } = lk;
+         qk && (Uk = {
+           featureLevel: "compatibility"
+ ... (71 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L190-L191` → after: `L734-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L734-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L734-L790) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L190-L191)

```diff
-       var XE;
-       return (null === (XE = Em) || void 0 === XE ? void 0 : XE.accountId) === mE && Em.shownCount === EE.shownCount
+       let {
+         source: Gk
+       } = mk;
+       return "pack" === Gk || "claim" === Gk ? void 0 : (0, Yk.g)(Gk, kk.defaultCompatibility)
+     }
+ 
+     function Km(kk) {
+       const mk = kk.override(),
+         Gk = kk.webGpuSetting(),
+         Qk = null === mk && !0 !== Gk && kk.un(),
+         hk = null !== mk || null !== Gk || Qk ? null : kk.claimed(),
+         ck = null !== mk ? "override" : !0 === Gk ? "setting" : Qk ? "pack" : !1 === Gk ? "setting" : null !== hk ? "claim" : "default",
+         xk = function(kk) {
+           return "override" === kk || "setting" === kk
+         }(ck);
+       if ("webgl" === mk || "webgl1" === mk || "webgl" === hk || "setting" === ck && !1 === Gk) return {
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L195` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L794-L795) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L195)

```diff
-       return !!mm(mE, XE) && (Em = null, (0, BE.w)(XE), VE(EE), !0)
+       var Qk;
+       return "webgpu" === kk.backend && (null !== (Qk = cG(kk, mk, "indirectDraws", "off", "on")) && void 0 !== Qk ? Qk : Nm(kk, Gk))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L197-L200` → after: `L797-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L797-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L797-L806) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L197-L200)

```diff
-     async function um(EE, mE, XE, uE) {
-       if (tE) return !1;
-       let OE;
-       tE = !0;
+ 
+     function Nm(kk, mk) {
+       return "vega_webgpu_no_indirect" === kk.vegaArm || (!(null === kk.adapter || !(0, pk.s)(kk.adapter, mk) || "gen9_no_indirect" !== ek.d.intel_gen9_indirect_v1) || (!(null === kk.adapter || !(0, pk.q)(kk.adapter, mk)) || null))
+     }
+     async function Wm(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lm().gpu,
+         Qk = arguments.length > 3 ? arguments[3] : void 0;
+       const hk = Bm(kk, mk, Qk);
+       if (null !== hk) return hk;
+       if (null === Gk) return !1;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L202-L215` → after: `L808-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L808-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L808-L812) · [Before (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L202-L215)

```diff
-         OE = await async function(EE) {
-           const {
-             newPlayerDeal: mE,
-             counted: XE
-           } = await (0, yE.postJsonWithMetricsCookiesAndJsonResponse)(`${TE.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: EE
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: mE,
-             counted: !0 === XE
-           }
-         }(mE.shownCount)
+         var ck;
+         const kk = await (0, uk.o)(Gk.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async kk => (null !== kk && await (0, Tk.d)(kk), kk))), gG, `the low-power requestAdapter didn't settle in ${gG/1e3} s`);
+         return (0, pk.q)(null !== (ck = null === kk || void 0 === kk ? void 0 : kk.info) && void 0 !== ck ? ck : {}, Qk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L217-L219` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L814) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L217-L219)

```diff
-         return console.error("New player deal: counting a showing of its popup failed", pE), !1
-       } finally {
-         tE = !1
+         return xk instanceof uk.i
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L228` → after: `L818-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L818-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L818-L856) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L228)

```diff
-     function pm(EE, mE, XE, pE, lE) {
+     function Vm(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, nk.pageOperatingSystem)();
+       if ("webgpu" !== kk.backend) return !1;
+       const hk = cG(kk, mk, "terrainFetch", "texture", "storage");
+       return null !== hk ? hk : null !== kk.adapter && ((0, pk.m)(kk.adapter, Gk) || (0, pk.i)(kk.adapter, Qk))
+     }
+ 
+     function zm(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, nk.pageOperatingSystem)();
+       if ("webgpu" !== kk.backend) return !1;
+       const Qk = cG(kk, mk, "terrainSlots", "offset", "instance");
+       return null !== Qk ? Qk : null !== kk.adapter && null !== Gk && (0, pk.h)(kk.adapter, Gk)
+     }
+ 
+     function Am(kk, mk) {
+       if ("webgpu" !== kk.backend) return !1;
+ ... (23 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L230-L302` → after: `L858-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L858-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L858-L928) · [Before (L230-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L230-L302)

```diff
-       const {
-         gameState: DE
-       } = (0, ME.m)(["gameState"]), LE = (0, jE.b)(DE, (0, OE.w)().pathname), {
-         pointing: eE
-       } = (0, zE.h)(), AE = (0, uE.useRef)(eE);
-       AE.current = eE;
-       const PE = (0, uE.useRef)(EE);
-       PE.current = EE;
-       const oE = (0, uE.useRef)(mE);
-       oE.current = mE;
-       const TE = (0, uE.useRef)(XE);
-       TE.current = XE;
-       const [yE, bE] = (0, uE.useState)(null), QE = (0, uE.useRef)(0), SE = (0, uE.useRef)(0), iE = (0, uE.useRef)(!1), sE = (0, uE.useCallback)((EE => {
-         "open" === function(EE) {
-           const mE = EE ? (0, hE.getVisitSessionId)() : (0, hE.peekVisitSessionId)(),
-             XE = null !== mE && mE === Om ? "return" : "open";
- ... (57 more removed lines; see GitHub link above)
+       return "webgl" !== kk.backend ? null : null !== (Qk = cG(kk, mk, "lifeformFold", "1", "0")) && void 0 !== Qk ? Qk : !Gk && null
+     }
+ 
+     function kG(kk, mk) {
+       if ("webgl" === kk.backend) {
+         var Gk;
+         const Qk = !0 === cG(kk, mk, "glFenceTrim", "on", "off"),
+           hk = !0 === cG(kk, mk, "constantArrays", "on", "off"),
+           ck = null !== (Gk = cG(kk, mk, "particleRecords", "inst", "tex")) && void 0 !== Gk ? Gk : "inst" === ek.d.infernal_records_inst_v1;
+         return (Qk ? Ek.f : 0) | (hk ? Ek.b : 0) | (ck ? Ek.i : 0)
+       }
+       if ("webgpu" === kk.backend) {
+         return (!0 === cG(kk, mk, "gpuWorkDoneTrim", "on", "off") ? Ek.h : 0) | ("vega_webgpu_pacing" === kk.vegaArm ? Ek.j : 0)
+       }
+       return 0
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L304` → after: `L930-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L930-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L930-L936) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L304)

```diff
-       }), [yE, BE, pE])
+       }(kk, Hk.b, Gk) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
+     }
+     const dG = "framePacing";
+ 
+     function ZG(kk, mk) {
+       const Gk = hG("webgpu" === (null === mk || void 0 === mk ? void 0 : mk.backend) ? mk : null, kk, dG, (kk => /^\d{1,9}$/.test(kk)));
+       return null !== Gk ? Number(Gk) : "webgpu" === (null === mk || void 0 === mk ? void 0 : mk.backend) && "vega_webgpu_pacing" === mk.vegaArm ? lm : void 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L309-L322` → after: `L954-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L954-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L954-L975) · [Before (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L309-L322)

```diff
-         userContext: EE
-       } = (0, sE.d)(), mE = (0, AE.usePurchasesAllowed)(), [XE, OE] = (0, uE.useState)(fE.k);
-       (0, uE.useEffect)((() => (OE((0, fE.k)()), (0, fE.n)(OE))), []);
-       const lE = (0, BE.e)(EE);
-       ! function(EE, mE, XE) {
-         const [OE, lE] = (0, uE.useState)(0);
-         (0, uE.useEffect)((() => {
-           if (!mE || null === EE) return;
-           if (null !== XE) return void(0, BE.z)(EE, (0, fE.f)());
-           if (null !== (0, BE.i)(EE)) return;
-           let uE, OE = !1;
-           return (0, oE.getBillingClient)().getOfferings(pE).then((mE => {
-             let {
-               offering: XE
+         name: mk,
+         message: Gk
+       } = null !== kk && void 0 !== kk ? kk : {};
+       return "InvalidStateError" === mk && "string" === typeof Gk && Gk.startsWith("GPUDevice.")
+     }
+ 
+     function eG(kk) {
+       const mk = kk;
+       return "function" === typeof mk.jV && "function" === typeof mk.tV ? mk : null
+     }
+ 
+     function XG(kk) {
+       return "function" === typeof kk.He ? kk : null
+     }
+     const UG = "openRenderer";
+     const gG = 5e3,
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L324-L396` → after: `L977-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L977-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L977-L1004) · [Before (L324-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L324-L396)

```diff
-             (0, BE.z)(EE, null === XE ? [] : XE.packages.filter(PE.g))
-           }), (EE => {
-             console.error("New player deal: loading its prices failed", EE), OE || (uE = setTimeout((() => {
-               lE((EE => EE + 1))
-             }), kE))
-           })), () => {
-             OE = !0, clearTimeout(uE)
-           }
-         }), [EE, mE, XE, OE])
-       }(lE, null !== (0, BE.j)(EE) && (mE || null !== XE), XE);
-       const UE = (0, BE.K)();
-       return pm(UE, (0, BE.j)(EE), EE, lE, XE),
-         function() {
-           const {
-             userContext: EE
-           } = (0, sE.d)(), {
- ... (57 more removed lines; see GitHub link above)
+           return void 0 === Hk ? xk : xk.then((kk => ((0, wk.c)(Gk, Hk), kk)))
+         }(kk, mk, Gk, Qk, hk, ck), lG, `${vk.x.RenderSurfaceUnusable}: the renderer didn't open in ${lG/1e3} s`, CG),
+         Hk = new ak.d(Gk);
+       try {
+         return await xk()
+       } catch (Jk) {
+         if (!(0, ak.g)(Jk)) throw Jk;
+         const kk = await Hk.waitForRestore();
+         if ("restored" !== kk) throw Jk.message += "not_restored" === kk ? `; not restored in ${ak.b/1e3} s` : "; no loss event", Jk;
+         return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await xk()
+       } finally {
+         Hk.stop()
+       }
+     }
+     async function qG(kk, mk, Gk, Qk, hk, ck) {
+       if ("function" !== typeof kk.jkk) throw new Error("this core has no set_renderer");
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L399` → after: `L1007-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1007-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1007-L1092) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L399)

```diff
-   38952: (EE, mE, XE) => {
+   41636: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Qk
+     });
+     const Qk = {
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+         MAX_TEXTURE_SIZE: 2048,
+         MAX_TEXTURE_IMAGE_UNITS: 8,
+         MAX_VARYING_VECTORS: 8,
+         MAX_VERTEX_UNIFORM_VECTORS: 128,
+         MAX_FRAGMENT_UNIFORM_VECTORS: 34
+       },
+       vertexHighFloatBits: 23
+     }
+ ... (70 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L402` → after: `L1095-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1095-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1095-L1097) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L402)

```diff
-       f: () => PE
+       d: () => xk,
+       g: () => hk,
+       h: () => ck
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L404-L416` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1099) · [Before (L404-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L404-L416)

```diff
-     XE(38957);
-     var uE = XE(86),
-       OE = XE(1392),
-       pE = XE.n(OE),
-       lE = XE(1530),
-       UE = XE(1607),
-       DE = XE(1991),
-       qE = XE(4623),
-       CE = XE(1897),
-       IE = XE(4216),
-       cE = XE(4998),
-       LE = XE(3229),
-       ME = XE(1412);
+     const Qk = 1e4;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L419-L433` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1102) · [Before (L419-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L419-L433)

```diff
-       let {
-         endsAt: mE,
-         className: XE,
-         children: uE
-       } = EE;
-       return (0, ME.jsxs)(UE.e, {
-         level: 2,
-         as: "span",
-         className: pE()("NewPlayerDealClock", XE),
-         children: [(0, ME.jsx)(CE.d, {
-           name: "hourglass"
-         }), (0, ME.jsx)(qE.g, {
-           toTime: mE
-         }), uE]
-       })
+       return kk instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(kk.message)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L437-L508` → after: `L1106-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1106-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1106-L1175) · [Before (L437-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L437-L508)

```diff
-       let {
-         offered: mE,
-         needsLogin: XE,
-         busy: uE,
-         highlight: OE,
-         lit: qE,
-         onBuy: CE
-       } = EE;
-       const {
-         t: eE
-       } = (0, lE.F)(), {
-         pack: AE
-       } = mE, PE = (0, cE.g)(mE.package), oE = eE("newPlayerDeal:split", {
-         usual: AE.usualGems.toLocaleString(),
-         bonus: (AE.gems - AE.usualGems).toLocaleString()
-       });
- ... (56 more removed lines; see GitHub link above)
+       return kk instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(kk.message)
+     }
+     class xk {
+       constructor(kk) {
+         var mk, Gk;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = kk => {
+           var mk;
+           kk.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (mk = this.wake) || void 0 === mk || mk.call(this)
+         }, this.onRestored = () => {
+           var kk;
+           this.restoredSeen = !0, null === (kk = this.wake) || void 0 === kk || kk.call(this)
+         };
+         const Qk = kk;
+         this.target = "function" === typeof(null === Qk || void 0 === Qk ? void 0 : Qk.addEventListener) && "function" === typeof Qk.removeEventListener ? Qk : null, null === (mk = this.target) || void 0 === mk || mk.addEventListener("webglcontextlost", this.onLost), null === (Gk … [truncated]
+       }
+       waitForRestore() {
+ ... (54 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L512-L550` → after: `L1179-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1179-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1179-L1185) · [Before (L512-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L512-L550)

```diff
-       let {
-         view: mE,
-         needsLogin: XE,
-         busy: OE,
-         highlight: DE,
-         lit: qE = !1,
-         limitBelow: CE = !0,
-         onBuy: IE
-       } = EE;
-       const {
-         t: cE
-       } = (0, lE.F)();
-       return (0, ME.jsxs)("div", {
-         className: pE()("NewPlayerDealPacks", mE.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [mE.packs.map(((EE, mE) => (0, ME.jsxs)(uE.Fragment, {
-           children: [mE > 0 && (0, ME.jsx)("div", {
- ... (23 more removed lines; see GitHub link above)
+       var mk;
+       const Gk = (0, hk.pageOperatingSystem)();
+       return null !== (mk = function(kk, mk, Gk, Qk) {
+         if ("android" === mk && !Gk) return "flush" === Qk ? "webgl" === kk ? ck : void 0 : "pause_compiles" !== Qk || "webgl" !== kk && "webgpu" !== kk ? void 0 : xk
+       }(kk, Gk, (0, hk.isMobileApp)(), Qk.d.android_held_frames_v1)) && void 0 !== mk ? mk : function(kk, mk, Gk) {
+         return "windows" !== mk || "webgl" !== kk && "webgpu" !== kk || "capped" !== Gk ? void 0 : Hk
+       }(kk, Gk, Qk.d.cpu_warm_links_v1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L553` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1188) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L553)

```diff
-   38964: (EE, mE, XE) => {
+   41623: (kk, mk, Gk) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L557` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1506) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L557)

```diff
-       f: () => zE
+       e: () => ck
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L559-L579` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1508-L1509) · [Before (L559-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L559-L579)

```diff
-     XE(38957);
-     var uE = XE(4711),
-       OE = XE(2018),
-       pE = XE(4699),
-       lE = XE(4763),
-       UE = XE(4838),
-       DE = XE(4820),
-       qE = XE(4735),
-       CE = XE(1530),
-       IE = XE(1850),
-       cE = XE(1441),
-       LE = XE(1991),
-       ME = XE(1897),
-       eE = XE(4216),
-       AE = XE(4636),
-       PE = XE(4772),
- ... (5 more removed lines; see GitHub link above)
+     var Qk = Gk(948);
+     const hk = "provokingVertex";
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L582-L585` → after: `L1512-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1512-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1512-L1514) · [Before (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L582-L585)

```diff
-       return (null === EE || !(0, oE.p)(EE)) && ((0, OE.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${mE.pack.packageId}`
-       }), null !== EE && (0, oE.u)(EE), (0, PE.y)() || QE(mE.pack.gems), !0)
+       if ("webgl" !== kk) return;
+       const Gk = new URLSearchParams(mk).get(hk);
+       return "first" === Gk || "last" !== Gk && null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L587` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1516) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L587)

```diff
-     const hE = "newPlayerDeal";
+     const xk = new WeakSet;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L590-L593` → after: `L1519-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1519-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1519-L1538) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L590-L593)

```diff
-       const XE = EE.packs[mE];
-       return void 0 === XE ? null : {
-         pkg: XE.package,
-         hostInput: (0, DE.e)(hE, null)
+       var Gk, hk;
+       let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Gk = null === (hk = globalThis.navigator) || void 0 === hk ? void 0 : hk.userAgent) && void 0 !== Gk ? Gk : "";
+       try {
+         !1 === mk || xk.has(kk) || (xk.add(kk), kk.addEventListener("webglcontextrestored", (() => {
+           Hk(kk, mk, ck)
+         })));
+         const Gk = kk.getContext("webgl2");
+         if (null === Gk || Gk.isContextLost()) return !1;
+         if (!(null !== mk && void 0 !== mk ? mk : function(kk, mk) {
+             var Gk, hk;
+             const ck = kk.getExtension("WEBGL_debug_renderer_info");
+             if (null === ck) return !1;
+             return function(kk, mk, Gk) {
+               return Gk.includes("Windows") && "adreno_6" === (0, Qk.m)(kk, mk)
+             }(String(null !== (Gk = kk.getParameter(ck.UNMASKED_VENDOR_WEBGL)) && void 0 !== Gk ? Gk : ""), String(null !== (hk = kk.getParameter(ck.UNMASKED_RENDERER_WEBGL)) && void 0 !== hk ? hk : ""), mk)
+           }(Gk, ck))) return !1;
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L597-L599` → after: `L1553-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1553-L1556) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L597-L599)

```diff
-     function zE(EE, mE) {
-       const XE = null === (0, JE.k)() && !mE;
-       (0, DE.h)(XE ? jE(EE, 0) : null), (0, DE.h)(XE ? jE(EE, 1) : null)
+     function xk(kk) {
+       var mk;
+       const Gk = ck;
+       return ck = void 0, null !== (mk = Jk(kk)) && void 0 !== mk ? mk : Gk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L603-L610` → after: `L1560-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1560-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1560-L1566) · [Before (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L603-L610)

```diff
-       IE.NotificationProvider.showCustomPopup({
-         body: mE => (0, yE.jsx)(SE, {
-           gems: EE,
-           close: mE
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       let mk;
+       try {
+         mk = Jk(kk), void 0 !== mk && (ck = mk, (0, hk.g)((0, Qk.p)(mk.reason, mk.message)))
+       } catch (Gk) {
+         console.warn("Couldn't keep the WebGPU loss's cause", Gk)
+       }
+       return mk
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L614-L695` → after: `L1570-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1570-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1570-L1695) · [Before (L614-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L614-L695)

```diff
-       let {
-         gems: mE,
-         close: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, CE.F)();
-       return (0, yE.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, yE.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, yE.jsx)(ME.d, {
-             name: "circle-check"
-           }), (0, yE.jsx)(eE.f, {
-             amount: mE
-           }), (0, yE.jsx)("span", {
- ... (66 more removed lines; see GitHub link above)
+       var mk;
+       const Gk = null === kk || void 0 === kk || null === (mk = kk.jy) || void 0 === mk ? void 0 : mk.call(kk),
+         Qk = null === kk || void 0 === kk ? void 0 : kk.Qy();
+       if (void 0 === Qk) return;
+       const hk = new Error(Qk);
+       return void 0 !== Gk && (hk.reason = Gk), hk
+     }
+ 
+     function dk(kk) {
+       return kk instanceof Error ? kk : void 0
+     }
+ 
+     function Zk(kk, mk) {
+       return "lost" !== kk && "frames_refused" !== kk ? {} : (0, Qk.p)("frames_refused" === kk ? kk : null === mk || void 0 === mk ? void 0 : mk.reason, null === mk || void 0 === mk ? void 0 : mk.message)
+     }
+   },
+ ... (110 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L700` → after: `L1719-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1719-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/286.js#L1719-L1752) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/286.js#L700)

```diff
-   38957: () => {}
+   41661: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Hk,
+       f: () => Jk
+     });
+     var Qk = Gk(799);
+     let hk = !1;
+ 
+     function ck() {
+       let kk = null;
+       try {
+         return kk = document.createElement("canvas").getContext("webgl2"), null !== kk
+       } catch {
+         return !1
+       } finally {
+         try {
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L105) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   38971: (EE, mE, XE) => {
+   39134: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Mk
+     });
+     var Qk = Gk(1500),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(1935),
+       Hk = Gk(1931),
+       Jk = Gk(2786),
+       dk = Gk(2548),
+       Zk = Gk(1322);
+ 
+     function jk(kk) {
+       return Array.isArray(kk) ? kk.map((kk => "object" === typeof kk && "style" in kk && kk.style ? {
+         ...kk,
+ ... (86 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8` → after: `L109-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L109-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/287.js#L109-L1497) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/287.js#L8)

```diff
-     const uE = 10
+     var Qk = Gk(1291),
+       hk = Gk.n(Qk),
+       ck = Gk(42350),
+       xk = Gk(1322);
+ 
+     function Hk(kk) {
+       let {
+         place: mk,
+         hidden: Gk = !1,
+         children: Qk
+       } = kk;
+       return "OverHotbar" !== mk ? (0, xk.jsx)("div", {
+         className: hk()("ClientGameCentreSlot", mk, {
+           Hidden: Gk
+         }),
+         children: Qk
+ ... (1373 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [287, 288, 308];
+ export const ids = [288];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L8` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L31) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L8)

```diff
-   41531: (EE, mE, XE) => {
-     XE.d(mE, {
-       b: () => AE,
-       f: () => LE,
-       i: () => eE
+   39146: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       MAX_BLOCK_ID: () => Qk,
+       armourReductionOf: () => Wk,
+       clipSizeOf: () => Nk,
+       creativeAltNames: () => Mm,
+       creativeCategoryOf: () => hm,
+       creativeItemCategories: () => Jk,
+       creativeItemCategoryIcons: () => dk,
+       creativeItemIds: () => mm,
+       dashImpulseOf: () => Vk,
+       descriptionOf: () => bk,
+       displayNameOf: () => Kk,
+       dropsNothing: () => yk,
+       enchantmentPerksOf: () => sk,
+       gunTypeOf: () => Ak,
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L18` → after: `L33-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L33-L54) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L18)

```diff
-     var uE = XE(1392),
-       OE = XE.n(uE),
-       pE = XE(4435),
-       lE = XE(41542),
-       UE = XE(41570),
-       DE = XE(1530),
-       qE = XE(41536),
-       CE = XE(41565),
-       IE = XE(1412);
+     const Qk = 11222,
+       hk = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       ck = "Wb8%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$FF9IV9]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       xk = "S-$SW$$R&$bN2$`c'$MU$$DJ5$+$YV3$)$'$)$4$)$X*$I6$-$%$%$RJ6$GK6$%%%$]5$b7$cN9$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`E6$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%_S;$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$ … [truncated]
+       Hk = "Crafting Table|Cauldron|Sign|One-Way Glass|Bowl Of Cranberries|Root Flounder Fish|Gray Directional Arrow|Light Gray Directional Arrow|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|C … [truncated]
+       Jk = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       dk = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L21-L39` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L57-L71) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L21-L39)

```diff
-       let {
-         achievementKey: mE,
-         unlockedAt: XE
-       } = EE;
-       const {
-         t: uE,
-         selectedLanguage: OE
-       } = (0, DE.F)(), UE = (0, pE.f)(mE), cE = lE.h.getDefinition(mE);
-       if (!UE || !cE) return null;
-       const LE = null === XE ? cE.title : `${cE.title}\n${uE("achievements:unlockedOn",{date:(0,CE.c)(OE.code,XE)})}`;
-       return (0, IE.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: LE,
-         children: (0, IE.jsx)(qE.d, {
-           scope: UE.scope,
-           id: UE.name,
- ... (3 more removed lines; see GitHub link above)
+       let mk = null;
+       return Gk => {
+         var Qk;
+         return mk ??= (0, jk.E)(kk, 12795), null !== (Qk = mk[Gk]) && void 0 !== Qk ? Qk : 0
+       }
+     }
+ 
+     function ek(kk, mk, Gk) {
+       const Qk = nk(kk);
+       let hk = null,
+         ck = [];
+       return kk => {
+         const xk = Qk(kk);
+         if (0 !== xk) return null === hk && (hk = mk.split(jk.u), ck = new Array(hk.length)), ck[xk - 1] ??= Gk(hk[xk - 1])
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L43-L68` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L75) · [Before (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L43-L68)

```diff
-       var mE;
-       let {
-         unlock: XE,
-         onPick: uE
-       } = EE;
-       const {
-         t: OE
-       } = (0, DE.F)(), pE = null === XE.achKey ? null : lE.h.getDefinition(XE.achKey);
-       if (null !== XE.achKey && !pE) return null;
-       const UE = null !== XE.achKey ? (0, IE.jsx)(cE, {
-         achievementKey: XE.achKey,
-         unlockedAt: XE.achUnlockedAt
-       }) : (0, IE.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: OE("achievements:secretTitle"),
-         children: (0, IE.jsx)(ME, {
- ... (10 more removed lines; see GitHub link above)
+       return kk
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L72-L80` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L79) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L72-L80)

```diff
-       let {
-         scope: mE
-       } = EE;
-       return (0, IE.jsx)(qE.d, {
-         scope: mE,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+       return kk === jk.g ? null : (0, jk.I)(kk)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L84` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L108-L112) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L84)

```diff
-       return lE.h.getKnownKeys(EE)
+       const mk = gk(kk);
+       return null !== mk ? mk : Rk(pk, kk, (() => {
+         const mk = (0, Zk.f)(kk);
+         return void 0 === mk ? void 0 : (0, jk.N)(mk)
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L95-L128` → after: `L117-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L117-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L117-L120) · [Before (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L95-L128)

```diff
-       return (0, IE.jsx)("div", {
-         className: OE()("AchievementShowcaseBanner", {
-           Compact: XE
-         }),
-         children: Array.from({
-           length: uE ? UE.c : DE.length
-         }, ((EE, mE) => {
-           const uE = mE < DE.length ? DE[mE] : null,
-             UE = null === uE ? null : lE.h.getDefinition(uE),
-             qE = (0, IE.jsxs)(IE.Fragment, {
-               children: [null !== uE && (0, IE.jsx)(cE, {
-                 achievementKey: uE,
-                 unlockedAt: null
-               }), !XE && UE && (0, IE.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: UE.title
- ... (18 more removed lines; see GitHub link above)
+       return null !== mk ? mk : Rk(qk, kk, (() => {
+         var mk;
+         return null !== (mk = (0, jk.M)(Kk(kk))) && void 0 !== mk ? mk : void 0
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L147-L153` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L124) · [Before (L147-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L147-L153)

```diff
-       let {
-         player: mE
-       } = EE;
-       const XE = (0, DE.usePlayerAchievements)((0, DE.getPlayerAchievementsRequest)(mE));
-       return "loaded" === XE.status && null !== XE.response.achView && (0, qE.r)(XE.response.achView, !1) ? (0, CE.jsx)(cE, {
-         view: XE.response.achView
-       }) : null
+       return Pk(kk)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L157-L184` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L128) · [Before (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L157-L184)

```diff
-       var mE;
-       let {
-         view: XE
-       } = EE;
-       const {
-         t: DE,
-         selectedLanguage: qE
-       } = (0, OE.F)();
-       if (!uE.e && 0 === XE.achShowcase.length) return null;
-       const IE = (0, uE.p)(null !== (mE = XE.achXp) && void 0 !== mE ? mE : 0);
-       return (0, CE.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [uE.e && (0, CE.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, UE.V)(DE, qE.code, IE),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       return Lk(kk)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L210-L212` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L131-L132) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L210-L212)

```diff
-     function eE() {
-       LE.clear();
-       for (const EE of ME) EE()
+     function Nk(kk) {
+       return ik(kk)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L216-L217` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L136) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L216-L217)

```diff
-       var mE, XE, uE;
-       return `${null!==(mE=EE.playerUrlId)&&void 0!==mE?mE:""}|${null!==(XE=EE.playerLowerCaseName)&&void 0!==XE?XE:""}|${null!==(uE=EE.achScope)&&void 0!==uE?uE:""}|${!0===EE.achAll}`
+       return Ik(kk)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L223-L255` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L139-L140) · [Before (L223-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L223-L255)

```diff
-     function TE(EE, mE) {
-       const XE = AE(mE),
-         uE = LE.get(XE);
-       if ((null === uE || void 0 === uE ? void 0 : uE.userContext) === EE) return uE.response;
-       const OE = async function(EE, mE) {
-         try {
-           return await EE()
-         } catch (uE) {
-           var XE;
-           if (!(uE instanceof lE.d) || 429 !== uE.httpCode) throw uE;
-           if (await (0, UE.N)((0, CE.j)(Math.max(JE, null !== (XE = uE.retryAfterMs) && void 0 !== XE ? XE : 0))), !mE()) throw oE.add(uE), uE;
-           return EE()
-         }
-       }((() => qE.b.makeSocialApiRequest("/social/get-player-achievements", EE, mE)), (() => {
-         var EE;
-         return (null === (EE = LE.get(XE)) || void 0 === EE ? void 0 : EE.response) === OE
- ... (17 more removed lines; see GitHub link above)
+     function Vk(kk) {
+       return Tk(kk)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L259-L263` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L144) · [Before (L259-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L259-L263)

```diff
-       return EE.urlId ? {
-         playerUrlId: EE.urlId
-       } : {
-         playerLowerCaseName: EE.name.toLowerCase()
-       }
+       return vk(kk)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L266-L267` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L147-L148) · [Before (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L266-L267)

```diff
-     function bE(EE, mE) {
-       TE(EE, yE(mE))
+     function Ak(kk) {
+       return Sk(kk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L271-L324` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L152) · [Before (L271-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L271-L324)

```diff
-       const {
-         userContext: mE,
-         isUserContextUpdating: XE
-       } = (0, cE.d)(), OE = null === EE || void 0 === EE ? void 0 : EE.playerUrlId, pE = null === EE || void 0 === EE ? void 0 : EE.playerLowerCaseName, lE = null === EE || void 0 === EE ? void 0 : EE.achScope, UE = null === EE || void 0 === EE ? void 0 : EE.achAll, DE = EE && AE … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [IE, LE] = (0, uE.useState)(0);
-       return (0, uE.useEffect)((() => {
-         const EE = () => {
-           LE((EE => EE + 1))
-         };
-         return ME.add(EE), () => {
-           ME.delete(EE)
- ... (38 more removed lines; see GitHub link above)
+       return 0 !== Dk(kk)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L341` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L156) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L341)

```diff
-       return EE.achRecent.length > 0 || EE.achSets.some((EE => EE.achUnlocked > 0))
+       return ak(kk)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L344` → after: `L159-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L159-L170) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L344)

```diff
-     function UE(EE, mE) {
+     function fk(kk) {
+       return 0 !== uk(kk)
+     }
+ 
+     function rk(kk) {
+       const mk = wk(kk);
+       if (void 0 === mk || mk.startsWith(jk.t)) return null === mk || void 0 === mk ? void 0 : mk.slice(jk.t.length);
+       const Gk = (0, Zk.f)(kk);
+       return void 0 === Gk ? void 0 : `${Gk}${jk.u}${mk}`
+     }
+ 
+     function sk(kk) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L346` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L172) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L346)

```diff
-       return mE || (null !== (XE = EE.achXp) && void 0 !== XE ? XE : 0) > 0 || lE(EE)
+       return null !== (mk = Ek(kk)) && void 0 !== mk ? mk : Mk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L349-L364` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L176-L182) · [Before (L349-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L349-L364)

```diff
-     function DE(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.h;
-       const lE = [],
-         UE = [];
-       let DE = 0;
-       for (const uE of EE) {
-         const EE = XE.getDefinition(uE);
-         EE && XE.givesClaimAt(uE, mE) && (XE.isClaimableIn(uE, []) ? (lE.push(uE), DE += (0, OE.$)(EE)) : UE.push((0, pE.f)(uE).scope))
-       }
-       if (0 === lE.length && 0 === UE.length) return null;
-       const qE = new Set(UE);
-       return {
-         keys: lE,
-         xp: DE,
-         inGames: UE.length,
-         inGameScope: 1 === qE.size ? [...qE][0] : null
+     function mm() {
+       if (null === km) {
+         const kk = [],
+           mk = new jk.y(hk);
+         let Gk = 0;
+         for (; !mk.done;) Gk += (0, jk.Q)(mk.next()), kk.push(Gk);
+         km = Object.freeze(kk)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L369` → after: `L189-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L189-L203) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L369)

```diff
-       return EE.achSets.filter((EE => EE.achScope !== OE.bb && EE.achUnlocked > 0)).sort(((EE, mE) => mE.achUnlocked - EE.achUnlocked || mE.achUnlocked / mE.achTotal - EE.achUnlocked / EE.achTotal))
+       const mk = mm(),
+         Gk = function() {
+           if (null === Gm) {
+             const kk = new Map,
+               mk = new jk.y(ck);
+             let Gk = 0;
+             for (; !mk.done;) Gk += (0, jk.Q)(mk.next()), kk.set(Gk, kk.size);
+             Gm = kk
+           }
+           return Gm
+         }();
+       return kk.some((kk => Gk.has(mk[kk]))) ? kk.sort(((kk, Qk) => {
+         var hk, ck;
+         return (null !== (hk = Gk.get(mk[kk])) && void 0 !== hk ? hk : 0) - (null !== (ck = Gk.get(mk[Qk])) && void 0 !== ck ? ck : 0)
+       })) : kk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L374` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L207) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L374)

```diff
-       return EE > CE + 1 ? CE : EE
+       return Yk(kk)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L377-L378` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L210-L212) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L377-L378)

```diff
-     function cE(EE) {
-       return EE.achRecent.filter((mE => null === mE.achKey || !EE.achShowcase.includes(mE.achKey)))
+     function cm(kk, mk) {
+       var Gk;
+       return 0 !== ((null !== (Gk = Ok(kk)) && void 0 !== Gk ? Gk : 0) & mk)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L402` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L216) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L402)

```diff
-       return EE < lE ? DE[EE + 1] - DE[EE] : pE
+       return cm(kk, jk.e.OnlyInSearch)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L406` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/288.js#L220) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/288.js#L406)

```diff
-       return EE <= lE ? DE[Math.max(EE, 1)] : DE[lE] + (EE - lE) * pE
+       return cm(kk, jk.e.OnlyInCategory)
```
