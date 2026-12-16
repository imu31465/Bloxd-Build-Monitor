# Changed — Bundle Modifications Report (Part 008 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `8 / 83` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L38-L39` → after: `L31-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L31-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L31-L46) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L38-L39)

```diff
-       function YD() {
-         return !cD && (ED(), !0)
+       function wI(II, JI) {
+         const iI = [];
+         let pI = 0,
+           rI = null,
+           mI = JI;
+         for (let EI = JI; EI < II.length; EI++) {
+           const JI = II[EI];
+           if (null !== rI) "\\" === JI ? EI++ : JI === rI && (rI = null);
+           else if ('"' === JI || "'" === JI || "`" === JI) rI = JI;
+           else if ("([{".includes(JI)) pI++;
+           else if (")]}".includes(JI)) {
+             if (0 === pI) return iI.push(II.slice(mI, EI).trim()), iI;
+             pI--
+           } else "," === JI && 0 === pI && (iI.push(II.slice(mI, EI).trim()), mI = EI + 1)
+         }
+         return null
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L41-L175` → after: `L48-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L48-L53) · [Before (L41-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L41-L175)

```diff
-       return (0, sD.f)("PlayerPhysicsTypeUpdate", (DD => {
-         DD !== KD.current && (KD.current = DD, DD === xD.s.SLEEPING ? (iD.current || (bD.current = pD.gameBridge.lookup("cameraZoom", null), iD.current = !0), TD.current = !0, pD.gameBridge.send("setCameraZoom", 3), FD(!0), ID(function() {
-           for (const DD of pD.gameBridge.lookup("blocksStandingOn", null)) {
-             if (eD.b.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
-             if (eD.b.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
-             if (eD.b.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
-           }
-           return 1
-         }())) : (iD.current = !1, FD(!1), fD(null), ID(1)))
-       })), (0, UD.useEffect)((() => () => {
-         (0, uD.z)(SD)
-       }), []), (0, UD.useEffect)((() => {
-         JD ? (0, uD.A)(SD) : ((0, uD.z)(SD), TD.current && (pD.gameBridge.send("setCameraZoom", bD.current), TD.current = !1))
-       }), [JD]), (0, BD.o)("overlay", mD, YD, JD), (0, LD.jsx)(kD.c, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
- ... (119 more removed lines; see GitHub link above)
+ 
+       function MI(II, JI) {
+         var iI, pI, rI, mI;
+         const EI = null !== (iI = null !== (pI = null === (rI = /^\[\s*(.*?)\s*\]$/.exec(null !== II && void 0 !== II ? II : "")) || void 0 === rI ? void 0 : rI[1]) && void 0 !== pI ? pI : II) && void 0 !== iI ? iI : "",
+           gI = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(EI);
+         return null !== gI ? gI[2] : null !== (mI = JI.get(EI)) && void 0 !== mI ? mI : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L177-L183` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L55-L58) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L177-L183)

```diff
-       update(DD, JD, FD) {
-         const kD = (0, zD.k)(DD, JD.lookDeadzone);
-         if (Math.hypot(kD.x, kD.y) < .9 || Math.abs(kD.x) < Math.abs(kD.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = FD);
-         const sD = (UD = JD.lookSensitivityX, Math.min(1, 100 / UD));
-         var UD;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (FD - this.fullTiltSinceMs - 250 * sD) / (200 * sD)))
+ 
+       function uI(II) {
+         const JI = /\bapi\.\w+\s*\(/.exec(II);
+         return null === JI ? null : wI(II, JI.index + JI[0].length)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L185-L186` → after: `L60-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L60-L73) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L185-L186)

```diff
-       reset() {
-         this.fullTiltSinceMs = null
+ 
+       function xI(II, JI, iI, pI) {
+         var rI, mI;
+         const EI = null === (rI = uI(JI)) || void 0 === rI ? void 0 : rI[0];
+         if (void 0 === II || void 0 === EI) return !1;
+         if (II.replace(/\s+/g, "") === EI.replace(/\s+/g, "")) return !0;
+         const gI = null === (mI = pI.callbacks.find((II => {
+             let {
+               name: JI
+             } = II;
+             return JI === iI
+           }))) || void 0 === mI ? void 0 : mI.params,
+           wI = (null !== gI && void 0 !== gI ? gI : []).filter((II => null !== II && /player|id$|^p$/i.test(II)));
+         return void 0 !== gI && 1 === wI.length
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L188-L192` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L75-L79) · [Before (L188-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L188-L192)

```diff
-     }
-     const tD = (DD, JD, FD, kD, sD) => {
-         let UD = 1;
-         return "boost" === FD.lookCurve ? UD = DD.update(JD, FD, sD) : DD.reset(),
-           function(DD, JD) {
+ 
+       function kI(II, JI, iI) {
+         let uI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === II || null === JI || null === iI || void 0 === iI || II.length > pI.x || /\breplace\b/i.test(JI)) return null;
+         const kI = new Set(iI.callbacks.map((II => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L194-L244` → after: `L81-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L81-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L81-L125) · [Before (L194-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L194-L244)

```diff
-               yawBoost: FD = 1,
-               aiming: kD = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const sD = (0, zD.g)((0, zD.k)(DD, JD.lookDeadzone), JD.lookCurve),
-               UD = 220 * Math.PI / 180,
-               xD = kD ? JD.aimLookSensitivity / 100 : 1,
-               dD = JD.lookSensitivityX / 100 * xD,
-               uD = JD.lookSensitivityY / 100 * xD;
-             return {
-               yawRadPerSec: sD.x * UD * dD * FD * (JD.invertLookX ? -1 : 1),
-               pitchRadPerSec: sD.y * UD * .7 * uD * (JD.invertLookY ? -1 : 1)
-             }
-           }(JD, FD, {
-             yawBoost: UD,
-             aiming: kD
-           })
- ... (35 more removed lines; see GitHub link above)
+               name: JI
+             } = II;
+             return JI
+           }))),
+           eI = [...JI.matchAll(rI.f)].map((II => {
+             let [JI] = II;
+             return JI
+           })).filter((II => kI.has(II)));
+         if (1 !== new Set(eI).size) return null;
+         const PI = eI[0],
+           DI = TI(iI.constants);
+         for (const pI of II.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           var LI;
+           const JI = pI[1],
+             kI = wI(II, pI.index + pI[0].length);
+           if (null === kI) continue;
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L246-L269` → after: `L127-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L127-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L127-L143) · [Before (L246-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L246-L269)

```diff
-       }, {
-         isOpen: SD.c,
-         openButton: () => (0, dD.l)("chat"),
-         aim: DD => {
-           sD.h.zj(SD.e, DD)
-         },
-         commit: DD => {
-           sD.h.zj(SD.j, DD)
-         },
-         close: () => {
-           sD.h.zj(SD.f)
-         },
-         keptOpenBy: [ID]
-       }, {
-         isOpen: fD.o,
-         openButton: () => (0, dD.l)("actionButton"),
- ... (8 more removed lines; see GitHub link above)
+         return null
+       }
+       const eI = /^\s*api\.\w+\s*\(/,
+         PI = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function DI(II, JI, iI) {
+         if (null === II || II.length > pI.x) return null;
+         const rI = II.split("\n"),
+           mI = [],
+           EI = [];
+         let gI = "";
+         for (const pI of rI) {
+           const II = LI(pI) && !HI(gI) ? kI(pI, JI, iI) : null;
+           null !== II && qI(pI, II, iI) ? mI.push({
+             line: pI.trim(),
+             done: II
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L271-L293` → after: `L145-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L145-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L145-L151) · [Before (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L271-L293)

```diff
-       }],
-       ZD = () => {
-         var DD;
-         return null !== (DD = CD.find((DD => DD.isOpen()))) && void 0 !== DD ? DD : null
-       },
-       VD = DD => (0, dD.Q)(DD.openButton()),
-       bD = (DD, JD) => !(0, zD.G)(DD.frame.values, JD);
-     var TD = FD(18),
-       iD = FD(2088),
-       mD = FD(6427),
-       KD = FD(11894),
-       ED = FD(11391),
-       YD = FD(1812),
-       MD = FD(2211),
-       ND = FD(11842),
-       aD = FD(12036),
- ... (7 more removed lines; see GitHub link above)
+         const wI = EI.join("\n").trim(),
+           MI = wI.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
+           uI = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(MI);
+         return 0 !== mI.length && uI ? {
+           code: wI,
+           leftOut: mI
+         } : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L295-L296` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L153-L158) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L295-L296)

```diff
-       update(DD, JD) {
-         return DD ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= JD, JD - this.lostAtMs >= 250)
+ 
+       function LI(II) {
+         const JI = eI.exec(II);
+         if (null === JI) return !1;
+         const iI = XI(II, JI[0].length);
+         return null !== iI && /^\s*;?\s*(?:\/\/.*)?$/.test(II.slice(iI + 1))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L298-L299` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L160-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L160-L174) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L298-L299)

```diff
-       reset() {
-         this.lostAtMs = null
+ 
+       function XI(II, JI) {
+         let iI = 0,
+           pI = null;
+         for (let rI = JI; rI < II.length; rI++) {
+           const JI = II[rI];
+           if (null !== pI) "\\" === JI ? rI++ : JI === pI && (pI = null);
+           else if ('"' === JI || "'" === JI || "`" === JI) pI = JI;
+           else if ("([{".includes(JI)) iI++;
+           else if (")]}".includes(JI)) {
+             if (0 === iI) return rI;
+             iI--
+           }
+         }
+         return null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L301-L304` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L176-L179) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L301-L304)

```diff
-     }
-     class PD {
-       constructor(DD, JD) {
-         this.press = DD, this.release = JD, this.downAtMs = null, this.token = null, this.latched = !1
+ 
+       function HI(II) {
+         const JI = II.replace(/\/\/.*$/, "").trim();
+         return PI.test(JI) && !/[{;]$/.test(JI)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L306-L308` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L181-L187) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L306-L308)

```diff
-       update(DD, JD, FD, kD) {
-         if (DD && null === this.downAtMs) return this.downAtMs = FD, this.latched = kD, void(this.token = this.press(kD));
-         null !== this.downAtMs && (this.latched ? DD && this.end() : !JD && FD - this.downAtMs >= 40 && this.end())
+ 
+       function qI(II, JI, iI) {
+         var pI, rI;
+         if (!EI.has(null !== (pI = oI(II)) && void 0 !== pI ? pI : "") || null === JI.line) return !0;
+         const mI = uI(II),
+           gI = TI(null !== (rI = null === iI || void 0 === iI ? void 0 : iI.constants) && void 0 !== rI ? rI : []);
+         return null !== mI && hI(mI, JI.line, gI)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L310-L311` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L189-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L189-L207) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L310-L311)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+ 
+       function hI(II, JI, iI) {
+         var pI, rI;
+         let mI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const EI = uI(JI);
+         if (null === EI) return !1;
+         const gI = null !== (pI = ZI[null !== (rI = oI(JI)) && void 0 !== rI ? rI : ""]) && void 0 !== pI ? pI : [],
+           wI = II => {
+             var JI;
+             return null !== (JI = MI(II, iI)) && void 0 !== JI ? JI : II.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let uI = 1; uI < Math.max(II.length, EI.length); uI++) {
+           var xI, kI;
+           const JI = null !== (xI = II[uI]) && void 0 !== xI ? xI : gI[uI],
+             pI = null !== (kI = EI[uI]) && void 0 !== kI ? kI : gI[uI];
+           if (void 0 === JI || void 0 === pI) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L313-L314` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L209-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L209-L248) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L313-L314)

```diff
-       unlatch() {
-         this.latched = !1
+       const ZI = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         KI = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         yI = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         cI = /`([^`\n]+)`/g,
+         nI = 1e3;
+ 
+       function CI(II, JI) {
+         if (null === JI || void 0 === JI || II.length > nI || !II.includes("api.")) return null;
+         const iI = new Set([...II.matchAll(rI.f)].map((II => {
+           let [JI] = II;
+           return JI
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L316-L317` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L250-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L250-L278) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L316-L317)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       const FI = 4,
+         NI = 2,
+         AI = 50;
+ 
+       function VI(II) {
+         var JI, iI;
+         if (null === II || void 0 === II) return null;
+         const pI = (null !== (JI = II.calls) && void 0 !== JI ? JI : []).flatMap((II => {
+             let {
+               name: JI,
+               strings: iI,
+               where: pI
+             } = II;
+             return "onPlayerJoin" !== (0, rI.h)(pI) || void 0 === iI[0] ? [] : "giveItem" === JI ? [iI[0]] : "applyEffect" === JI ? [`the ${iI[0]} effect`] : []
+           })),
+           mI = (null !== (iI = II.messages) && void 0 !== iI ? iI : []).filter((II => {
+ ... (13 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L319-L321` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L280-L283) · [Before (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L319-L321)

```diff
-       end() {
-         const DD = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(DD)
+ 
+       function bI(II) {
+         var JI;
+         return II.length <= 1 ? null !== (JI = II[0]) && void 0 !== JI ? JI : "" : `${II.slice(0,-1).join(", ")} and ${II[II.length-1]}`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L323-L389` → after: `L285-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L285-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L285-L357) · [Before (L323-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L323-L389)

```diff
-     }
-     const lD = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       OD = DD => {
-         let JD = null;
-         const FD = new gD.e,
-           kD = () => {
-             JD && (((DD, JD, FD) => {
-               switch (FD.kind) {
-                 case "reload":
-                   return void JD.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void JD.specialActionUp(FD.action);
-                 case "customButton":
- ... (51 more removed lines; see GitHub link above)
+       const WI = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function GI(II) {
+         return new Set(II.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((II => "" === II || WI.has(II) ? [] : /^(?:minutes?|mins?)$/.test(II) ? ["min"] : /^(?:seconds?|secs?)$/.test(II) ? ["sec"] : [II.length > 3 && II … [truncated]
+       }
+ 
+       function jI(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const pI = GI(II),
+           rI = GI(JI);
+         return pI.size >= 2 && pI.size >= iI * rI.size && [...pI].every((II => rI.has(II)))
+       }
+ 
+       function oI(II) {
+         var JI, iI;
+         return void 0 === II ? null : null !== (JI = null === (iI = /\bapi\.(\w+)/.exec(II)) || void 0 === iI ? void 0 : iI[1]) && void 0 !== JI ? JI : null
+ ... (57 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L392-L401` → after: `L360-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L360-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L360-L379) · [Before (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L392-L401)

```diff
-       };
-     var QD = FD(11323);
-     var XD = FD(11969),
-       wD = FD(414),
-       WD = FD(4181),
-       AD = FD(11377),
-       DJ = FD(12101);
-     class JJ {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+         const nI = yI.find((II => void 0 !== II.line && /\bapi\.sendMessage\b/.test(II.line))),
+           CI = sI.test(`${null!==iI&&void 0!==iI?iI:""}\n${EI}`);
+         var FI;
+         if ("onPlayerJoin" === KI && void 0 !== nI && CI && LI.some((II => {
+             let {
+               name: JI
+             } = II;
+             return "sendMessage" === JI
+           }))) return {
+           kind: "secondMessage",
+           where: nI.where,
+           line: null !== (FI = nI.line) && void 0 !== FI ? FI : null,
+           text: nI.text
+         };
+         const NI = (null !== (eI = uI.calls) && void 0 !== eI ? eI : []).filter((II => "giveItem" === II.name && (0, rI.h)(II.where) === KI && void 0 !== II.strings[0]));
+         return tI.test(null !== iI && void 0 !== iI ? iI : "") && II.split("\n").some((II => /\bapi\.giveItem\s*\(/.test(II) && null !== kI(II, JI, uI, !0))) && NI.length > 0 ? {
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L403-L404` → after: `L381-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L381-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L381-L412) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L403-L404)

```diff
-       lostToPadScreen() {
-         this.regainPending = !0
+ 
+       function TI(II) {
+         return new Map(II.flatMap((II => {
+           var JI;
+           let {
+             name: iI,
+             value: pI
+           } = II;
+           const rI = null === (JI = /^(["'`])(.*)\1$/.exec(pI)) || void 0 === JI ? void 0 : JI[2];
+           return void 0 === rI ? [] : [
+             [iI, rI]
+           ]
+         })))
+       }
+     },
+     9635: (II, JI, iI) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L406-L412` → after: `L414-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L414-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L414-L460) · [Before (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L406-L412)

```diff
-       filter(DD, JD) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = JD, this.graceEndsMs = JD + 500);
-         const FD = JD < this.graceEndsMs;
-         return FD && (DD.sneakPressed || DD.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, JD + 300))), DD.sneakHeld ? FD && DD.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: DD.sneakHeld && !this.ignoringHeld,
-           sneakPressed: DD.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: DD.sneakTogglePressed && !FD
+ 
+       function gI(II) {
+         var JI;
+         const iI = II.trim(),
+           pI = null === (JI = /^\((.*)\)$/.exec(iI)) || void 0 === JI ? void 0 : JI[1];
+         if (void 0 === pI) return iI;
+         let rI = 0;
+         for (const mI of pI)
+           if (rI += "(" === mI ? 1 : ")" === mI ? -1 : 0, rI < 0) return iI;
+         return pI.trim()
+       }
+     },
+     9624: (II, JI, iI) => {
+       iI.d(JI, {
+         d: () => nI,
+         f: () => CI
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L415-L422` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L482-L491) · [Before (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L415-L422)

```diff
-     }
-     var FJ = FD(12087),
-       kJ = FD(11971),
-       sJ = FD(11980),
-       UJ = FD(11984);
-     class xJ {
-       constructor(DD) {
-         this.bodies = DD, this.gesture = new gD.e, this.zoomBodies = null
+ 
+       function qI(II) {
+         const JI = HI(II);
+         return /^(?:cost|price)$/.test(JI.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(JI[0]) || /^(?:needed|required)$/.test(JI.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L424-L428` → after: `L493-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L493-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L493-L535) · [Before (L424-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L424-L428)

```diff
-       update(DD, JD, FD, kD, sD) {
-         if (!sD) return this.release(), DD.wasPressed(JD);
-         if (null !== this.zoomBodies) return DD.isHeld(JD) || this.endZoom(), !1;
-         const UD = this.gesture.update(DD.wasPressed(JD), DD.isHeld(JD), FD, kD);
-         return "hold" === UD && DD.isHeld(JD) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === UD
+       const hI = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const ZI = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         KI = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function yI(II, JI, iI) {
+         let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           EI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (JI.length > uI) return null;
+         if (pI) return {
+           hint: `a bigger ${II} makes \`${JI}\` true later, so it lasts longer`,
+           ...PI
+         };
+         const gI = `a bigger ${II} makes \`${JI}\` true ${iI?"more":"less"} often`,
+           wI = function(II, JI, iI, pI) {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L430-L431` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L537-L569) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L430-L431)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+ 
+       function cI(II, JI) {
+         const iI = (0, pI.k)(II);
+         if (function(II, JI) {
+             const iI = new RegExp(`^\\s*${(0,pI.k)(II)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...JI.matchAll(/\bsetTimeout\s*\(/g)].some((II => {
+               const pI = function(II, JI) {
+                 let iI = 0,
+                   pI = null,
+                   rI = -1;
+                 for (let mI = JI; mI < II.length; mI++) {
+                   const JI = II[mI];
+                   if (null !== pI) "\\" === JI ? mI++ : JI === pI && (pI = null);
+                   else if ('"' === JI || "'" === JI || "`" === JI) pI = JI;
+                   else if ("([{".includes(JI)) iI++;
+                   else if (")]}".includes(JI)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L433` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L571-L572) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L433)

```diff
-       endZoom() {
+ 
+       function nI(II, JI) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L435` → after: `L574-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L574-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L574-L602) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L435)

```diff
-         null === (DD = this.zoomBodies) || void 0 === DD || DD.zoom(!1), this.zoomBodies = null
+         return null !== (iI = function(II, JI, iI) {
+           const mI = `${(0,pI.k)(II)}(?![\\w$])`,
+             uI = II => (0, rI.f)(II, new RegExp(mI), rI.j).length > 0;
+           for (const pI of (0, rI.f)(JI, new RegExp(mI, "g"), rI.j)) {
+             const mI = JI.slice(0, pI.index),
+               PI = JI.slice(pI.index + II.length),
+               DI = (0, rI.f)(mI, EI, (0, rI.i)("<>=!"))[0];
+             if (void 0 !== DI && wI.test(PI)) {
+               const pI = DI[1],
+                 rI = eI(JI, mI.length - DI[0].length - 1, -1);
+               if (null !== rI && !uI(rI)) {
+                 const JI = pI.startsWith(">") && kI(II) && xI.test(rI);
+                 return yI(II, `${rI} ${pI} ${II}`, pI.startsWith("<"), JI, rI, iI, hI.test(PI))
+               }
+             }
+             const LI = gI.exec(PI);
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L437-L446` → after: `L604-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L604-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L604-L668) · [Before (L437-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L437-L446)

```diff
-     }
-     var dJ = FD(11848),
-       uJ = FD(11932);
-     const pJ = () => dJ.d[(0, pD.g)().tapHoldTime].wheelMs,
-       zJ = () => ((0, KD.d)(), (0, uJ.e)("controllerMenuKey")),
-       jJ = (DD, JD, FD) => new PD((FD => {
-         const kD = DD.bodies();
-         return {
-           bodies: kD,
-           press: JD(kD, FD)
+     },
+     9616: (II, JI, iI) => {
+         iI.d(JI, {
+           C: () => LI,
+           D: () => aI,
+           F: () => HI,
+           b: () => PI,
+           d: () => uI,
+           h: () => TI,
+           j: () => fI,
+           k: () => wI,
+           n: () => AI,
+           p: () => bI,
+           s: () => KI,
+           t: () => vI,
+           x: () => jI,
+ ... (49 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L461-L505` → after: `L671-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L671-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L671-L677) · [Before (L461-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L461-L505)

```diff
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let FD = tJ;
-         const UD = new JJ,
-           xD = sD.h.subscribe("appManagerUpdated|activeInputDevice", (JD => {
-             DD.deviceChanged(JD)
-           }));
-         let jD = null,
-           tD = 0;
- ... (29 more removed lines; see GitHub link above)
+             sources: .08,
+             events: .38,
+             codeOnlyEvents: .08,
+             callbacks: .15,
+             playerText: .17,
+             constants: .1,
+             notes: .04
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L507-L534` → after: `L679-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L679-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L679-L715) · [Before (L507-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L507-L534)

```diff
-           fJ = function() {
-             let kD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             SJ(), eJ = !1, kD || (lD = !1, FD = tJ, Object.assign(JD, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), DD.stopMoving())
-           };
-         let nJ = !1;
-         const qJ = function(kD, xD, uD) {
-             let jD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (12 more removed lines; see GitHub link above)
+           hI = .15,
+           ZI = 100,
+           KI = "Messages my game sends";
+ 
+         function yI(II) {
+           return II.map((II => {
+                 let {
+                   text: JI,
+                   where: iI,
+                   line: pI
+                 } = II;
+                 return void 0 === pI ? `- ${iI}: ${JSON.stringify(uI(JI,ZI))}` : `- ${iI}, current line ${rI=pI,rI.includes("`")?`\`\` ${rI} \`\``: `\`${rI}\``
+               }
+               `;var rI}))}const cI=/[<>*/%+]|-\s*[\w(]|[!=]==?/,nI=.2;function CI(II){return II>=1e3?Math.round(II/100)/10+"k":String(II)}function FI(II,JI){return II.length>JI?`
+               $ {
+                 MI(II, JI - 2)
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L536-L546` → after: `L717-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L717-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L717-L737) · [Before (L536-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L536-L546)

```diff
-               })(xD, tD.moveDeadzone),
-               yD = (0, dD.l)("sprint");
-             FD = ((DD, JD) => {
-               let {
-                 sprintPressed: FD,
-                 magnitude: kD,
-                 autoSprint: sD,
-                 nowMs: UD
-               } = JD;
-               const xD = FD ? UD : DD.latchedAtMs,
-                 dD = (DD => {
+                 $ {
+                   MI
+                 })`})),wI=iI?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
+               Code goes in the callback
+               for what it does, naming its parameters as here: $ {
+                 gI.join(", ")
+               }.$ {
+                 wI
+               }
+               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
+               t parse / ;
+ 
+               function fI(II) {
+                 return II.omitted.some((II => oI.test(II)))
+               }
+               const sI = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), tI = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, SI = /snapshot|balance|heartbeat|periodic|autosave/i;
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L548-L562` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L739-L744) · [Before (L548-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L548-L562)

```diff
-                     running: JD,
-                     magnitude: FD,
-                     sprintPressed: kD,
-                     autoSprint: sD
-                   } = DD;
-                   return !(FD < .5) && (!!kD || !!(sD && FD >= .9) || JD)
-                 })({
-                   running: DD.running,
-                   magnitude: kD,
-                   sprintPressed: UD - xD <= 1e3,
-                   autoSprint: sD
-                 });
-               return {
-                 running: dD,
-                 latchedAtMs: dD ? -1 / 0 : xD
+                     where: JI,
+                     guard: iI
+                   } = II;
+                   const pI = JI.split(" > ")[0];
+                   return sI.has(pI) || "tick" === JI && (null === iI || tI.test(iI))
+                 })) ? "timed" : SI.test(II) || SI.test(JI) ? "named" : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L564-L623` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L746-L748) · [Before (L564-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L564-L623)

```diff
-             })(FD, {
-               sprintPressed: kD.wasPressed(yD),
-               magnitude: eD.magnitude,
-               autoSprint: tD.autoSprint,
-               nowMs: uD
-             }), JD.running = FD.running, JD.sprintHeld = kD.isHeld(yD), JD.x = eD.x, JD.y = eD.y, JD.magnitude = eD.speed, JD.headingOffset = eD.headingOffset, eD.magnitude > 0 && (!lD || uD - uJ >= 1e3) && (uJ = uD, sD.h.zj("stickMoved")), lD = eD.magnitude > 0;
-             const hD = (0, dD.l)("jump");
-             if (JD.jumpHeld = kD.isHeld(hD), JD.jumpPressed = kD.wasPressed(hD), JD.jumpPressed && DD.bodies().jumpDown(), jD) return void DD.move(JD, null);
-             const rD = (0, dD.l)("sneak"),
-               GD = UD.filter({
-                 sneakHeld: kD.isHeld(rD),
-                 sneakPressed: kD.wasPressed(rD),
-                 sneakTogglePressed: LJ.update(kD, (0, dD.l)("sneakToggle"), uD, pJ(), DD.zoomAllowed())
-               }, uD);
-             DD.move(JD, {
-               ...GD,
- ... (44 more removed lines; see GitHub link above)
+ 
+               function dI(II) {
+                 return `fires when: ${II.where}${null===II.guard?"":` if ${II.guard}`}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L625-L668` → after: `L750-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L750-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L750-L947) · [Before (L625-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L625-L668)

```diff
-               null !== jD && (!JD.isHeld(sD) || DD.selectedSlotEmpty() ? yD() : kD - jD >= tD && (yD(), FD.dropItem(!0)))
-             })(JD, kD, FD), RD.update(kD, JD, FD, pJ()), cJ(JD, FD)
-           },
-           ZJ = uD.e.register({
-             name: "gameplay",
-             isActive: () => {
-               const JD = lD && "keyboardMouse" === TD.e.get("activeInputDevice") && !(0, ED.G)(),
-                 FD = (0, ED.i)() ? [ID] : [];
-               return ((0, ED.i)() || JD) && (0, LD.f)(FD) && DD.hasPlayer()
-             },
-             onFrame: DD => {
-               const JD = performance.now(),
-                 FD = (0, pD.g)(),
-                 sD = ((DD, JD) => JD ? {
-                   ...DD,
-                   isHeld: FD => FD !== JD && DD.isHeld(FD),
- ... (28 more removed lines; see GitHub link above)
+ 
+               function aI(II, JI, iI) {
+                 var rI;
+                 let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI.length;
+                 const gI = II => Math.floor(iI * qI[II]),
+                   wI = [],
+                   MI = II.sources.map((II => `${II.name} (${CI(II.chars)} characters)`)),
+                   xI = `Code: ${CI(II.totalChars)} characters, ${II.codeBlockCount} code block${1===II.codeBlockCount?"":"s"}, ${II.style}. Largest: ${MI.join(", ")}.`;
+                 wI.push(FI(xI, gI("sources")));
+                 const kI = new Map;
+                 for (const pI of II.events) {
+                   var eI;
+                   const II = pI.isLiteralType ? pI.eventType : `(${pI.eventType})`;
+                   kI.set(II, [...null !== (eI = kI.get(II)) && void 0 !== eI ? eI : [], pI])
+                 }
+                 const PI = new Map([...kI].map((II => {
+ ... (182 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L670-L817` → after: `L949-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L949-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L949-L964) · [Before (L670-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L670-L817)

```diff
-                 timeoutLength: 3e3,
-                 type: "Warning"
-               })
-             }));
-             return () => {
-               sD.h.unsubscribe(DD)
-             }
-           })();
-         return () => {
-           fJ(), DD.uninstall(), (0, FJ.f)(!1), (0, UJ.f)(!1), sD.h.unsubscribe(xD), sD.h.unsubscribe(HD), ZJ(), VJ(), bJ(), VD.uninstall()
-         }
-       };
-     var yJ = FD(2742),
-       hJ = FD(43822),
-       rJ = FD(7546),
-       GJ = FD(7532),
- ... (132 more removed lines; see GitHub link above)
+                 rI = new Set(pI.map((II => {
+                   let {
+                     call: JI
+                   } = II;
+                   return /^api\.(\w+)/.exec(JI)[1]
+                 }))),
+                 mI = "Game API calls";
+ 
+               function EI() {
+                 return [`${mI}, the only ones your code may use (playerId: the player, as my callback names it):`, ...pI.map((II => {
+                   let {
+                     call: JI,
+                     does: iI
+                   } = II;
+                   return `- \`${JI}\`: ${iI}`
+                 }))]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L819-L888` → after: `L966-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L966-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L966-L971) · [Before (L819-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L819-L888)

```diff
-             })(FD);
-             null !== (sD = aJ()) && void 0 !== sD && sD.padMove(DD.x, DD.y, DD.magnitude, DD.headingOffset, (DD => hJ.Nd.Active | (DD.jumpHeld ? hJ.Nd.JumpHeld : 0) | (DD.jumpPressed ? hJ.Nd.JumpPressed : 0) | (DD.running ? hJ.Nd.Running : 0) | (DD.sprintHeld ? hJ.Nd.SprintHeld : … [truncated]
-           },
-           stopMoving: () => {
-             var DD;
-             JD && (JD = !(null !== (DD = aJ()) && void 0 !== DD && DD.padMove(0, 0, 0, 0, 0, 0)), kD(), FD = (0, GJ.x)((() => {
-               kD(), (0, FJ.f)(gJ())
-             })))
-           },
-           uninstall: kD,
-           deviceChanged: DD => {
-             var FD;
-             "touch" === DD ? ((0, FJ.f)(!1), null !== (FD = aJ()) && void 0 !== FD && FD.padMove(0, 0, 0, 0, hJ.Nd.EndToggle, 0) && (JD = !1)) : "gamepad" === DD && (0, FJ.f)(gJ())
-           },
-           hasPlayer: () => null !== aJ(),
-           isPlayerDead: () => {
- ... (54 more removed lines; see GitHub link above)
+ 
+               function gI(II) {
+                 const JI = II.lastIndexOf(".");
+                 return -1 === JI ? null : {
+                   object: II.slice(0, JI),
+                   key: II.slice(JI + 1)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L907-L1232` → after: `L974-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L974-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/165.js#L974-L1193) · [Before (L907-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/165.js#L907-L1232)

```diff
-             })
-           })(),
-           FD = null;
-         return () => {
-           DD(), JD(), null === FD || void 0 === FD || FD()
-         }
-       }
-   },
-   43900: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       e: () => UD,
-       g: () => sD
-     });
-     let kD = null;
- 
- ... (310 more removed lines; see GitHub link above)
+ 
+               function wI(II) {
+                 const JI = new Map;
+                 for (const {
+                     name: mI
+                   }
+                   of II) {
+                   var iI, pI, rI;
+                   const II = null !== (iI = null === (pI = gI(mI)) || void 0 === pI ? void 0 : pI.key) && void 0 !== iI ? iI : mI;
+                   JI.set(II, (null !== (rI = JI.get(II)) && void 0 !== rI ? rI : 0) + 1)
+                 }
+                 return JI
+               }
+ 
+               function MI(II, JI) {
+                 var iI;
+ ... (204 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   9622: (DD, JD, FD) => {
+   9612: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/166.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L7)

```diff
-       e: () => xD,
-       g: () => dD
+       e: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L9-L20` → after: `L8-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L8-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L178) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/166.js#L9-L20)

```diff
-     var kD = FD(105);
-     const sD = "AW-16469618203",
-       UD = !(0, kD.isMobileApp)();
- 
-     function xD() {
-       UD && window.gtag("config", sD)
-     }
- 
-     function dD() {
-       UD && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${sD}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     const pI = {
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
+ ... (155 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L23` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/166.js#L181) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/166.js#L23)

```diff
-   41869: (DD, JD, FD) => {
+   9606: (II, JI, iI) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1029` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/166.js#L187-L189) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/166.js#L1029)

```diff
-       l: () => dD
+       k: () => MI,
+       o: () => pI,
+       s: () => gI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L1031-L1059` → after: `L191-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L191-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/166.js#L191-L212) · [Before (L1031-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/166.js#L1031-L1059)

```diff
-     const kD = "cf-";
- 
-     function sD(DD) {
-       return `${kD}${DD}`
-     }
- 
-     function UD(DD) {
-       return DD.slice(kD.length)
-     }
- 
-     function xD(DD) {
-       return DD.startsWith(sD("game-server-"))
-     }
- 
-     function dD(DD) {
-       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(DD)
- ... (13 more removed lines; see GitHub link above)
+     let pI = function(II) {
+         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
+       }({}),
+       rI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
+       }({}),
+       mI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
+       }({}),
+       EI = function(II) {
+         return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", I … [truncated]
+       }({}),
+       gI = function(II) {
+         return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
+       }({}),
+       wI = function(II) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167];
+ export const ids = [167, 274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L230) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   9311: (DD, JD, FD) => {
+   42489: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => LI,
+       f: () => cI
+     });
+     iI(38956);
+     var pI = iI(66),
+       rI = iI(2002),
+       mI = iI(2679),
+       EI = iI(2734),
+       gI = iI(12),
+       wI = iI(4376),
+       MI = iI(42491),
+       uI = iI(42500),
+       xI = iI(38920),
+       kI = iI(38948),
+ ... (211 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L8` → after: `L234-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L234-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L234-L240) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L8)

```diff
-       k: () => UD
+       i: () => pI
+     })
+   },
+   42500: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       h: () => EI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L10-L13` → after: `L242-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L242-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L242-L468) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L10-L13)

```diff
-     var kD = FD(1104);
-     class sD extends Error {
-       constructor(DD) {
-         super("The game server didn't answer in time"), this.leg = DD, this.name = "SeatRequestTimedOut"
+     let pI = null;
+     const rI = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       mI = {
+         crosshairAccuracy: II => {
+           const JI = rI.crosshairAccuracy.at(-1);
+           JI ? JI.hook(II) : pI = II
+         },
+         turnDamageIndicators: II => {
+           var JI;
+           null === (JI = rI.turnDamageIndicators.at(-1)) || void 0 === JI || JI.hook(II)
+         },
+         turnSoundCues: II => {
+ ... (211 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L18-L40` → after: `L473-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L473-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L473-L475) · [Before (L18-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L18-L40)

```diff
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const DD of this.waiting) DD()
-       }
-       remove() {
-         this.count--
-       }
-       whenSlow(DD) {
- ... (7 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
+           const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const iI of JI) iI.setGlobalVolume(II)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L43-L69` → after: `L478-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L478-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L478-L659) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L43-L69)

```diff
-     };
-     class xD {
-       constructor(DD) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kD.b(45e3, DD), this.slow = new kD.b(8e3, (() => {
-           this.countedSlow = !0, UD.add()
-         }))
-       }
-       restart() {
-         UD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
-       }
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
-       }
-       answered() {
-         this.stop(), UD.answer()
-       }
- ... (11 more removed lines; see GitHub link above)
+       play(II, JI) {
+         var iI;
+         let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
+           gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
+           wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
+           uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var PI;
+         (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
+         const DI = (0, pI.l)(II),
+           XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
+         if (!mI) {
+           const II = XI.play(uI);
+           return II.setRelativeVolume(JI), II
+         }
+         const HI = (0, kI.h)(),
+           qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
+ ... (166 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L71` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L661-L664) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L71)

```diff
-       i: () => UD
+       i: () => mI,
+       k: () => MI,
+       o: () => pI,
+       s: () => gI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L73-L402` → after: `L666-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L666-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/167.js#L666-L687) · [Before (L73-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/167.js#L73-L402)

```diff
-     const kD = 1024,
-       sD = 1024 * kD;
- 
-     function UD(DD) {
-       return (DD / sD).toFixed(1)
-     }
-   },
-   41453: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD,
-       e: () => uD,
-       i: () => dD,
-       l: () => xD,
-       p: () => pD,
-       r: () => zD
-     });
- ... (314 more removed lines; see GitHub link above)
+     let pI = function(II) {
+         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
+       }({}),
+       rI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
+       }({}),
+       mI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.IRON = 1] = "IRON", II[II.GOLD = 2] = "GOLD", II[II.DIAMOND = 3] = "DIAMOND", II
+       }({}),
+       EI = function(II) {
+         return II[II.YELLOW = 0] = "YELLOW", II[II.WHITE = 1] = "WHITE", II[II.RED = 2] = "RED", II[II.PURPLE = 3] = "PURPLE", II[II.PINK = 4] = "PINK", II[II.ORANGE = 5] = "ORANGE", II[II.MAGENTA = 6] = "MAGENTA", II[II.LIME = 7] = "LIME", II[II.LIGHT_GRAY = 8] = "LIGHT_GRAY", I … [truncated]
+       }({}),
+       gI = function(II) {
+         return II[II.ROTATION_1 = 0] = "ROTATION_1", II[II.ROTATION_2 = 1] = "ROTATION_2", II[II.ROTATION_3 = 2] = "ROTATION_3", II[II.ROTATION_4 = 3] = "ROTATION_4", II
+       }({}),
+       wI = function(II) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L6)

```diff
-   42790: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getShaderKitDownloads: () => zD
+   42740: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => ZI,
+       h: () => hI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L9` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L26) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L9)

```diff
-     var kD = FD(9321);
-     const sD = "low high ultra".split(" ");
+     var pI = iI(4076),
+       rI = iI(2002),
+       mI = iI(66),
+       EI = iI(9606),
+       gI = iI(4037),
+       wI = iI(1680),
+       MI = iI(2679),
+       uI = iI(2640),
+       xI = iI(2008),
+       kI = iI(1566),
+       eI = iI(42747),
+       PI = iI(1427),
+       DI = iI.n(PI),
+       LI = iI(1821),
+       XI = iI(1908),
+       HI = iI(1653),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L11-L20` → after: `L28-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L28-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L28-L35) · [Before (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L11-L20)

```diff
-     function UD(DD, JD) {
-       var FD, kD;
-       const sD = null !== (FD = null === (kD = /^\/\/ ?(.*)$/m.exec(JD)) || void 0 === kD ? void 0 : kD[1]) && void 0 !== FD ? FD : "";
-       return {
-         name: DD,
-         fileName: DD,
-         detail: /^[^.]*\.?/.exec(sD)[0],
-         blob: () => new Blob([JD], {
-           type: "text/plain"
-         })
+     function ZI() {
+       const {
+         t: II
+       } = (0, kI.D)(), [JI, iI] = (0, mI.useState)(!1), [PI, ZI] = (0, mI.useState)(null), [yI, cI] = (0, mI.useState)(1), [nI, CI] = (0, mI.useState)(!1), [FI, NI] = (0, mI.useState)(!1), AI = (0, mI.useRef)(0), VI = (0, mI.useRef)(!1), bI = (0, mI.useRef)(!1), WI = (0, mI.useRe … [truncated]
+ 
+       function jI() {
+         const II = null !== PI && void 0 !== PI ? PI : "Rested Speed";
+         MI.gameBridge.send("wakeUp", FI ? II : null), GI.current = null, iI(!1), ZI(null), cI(1), CI(!1), NI(!1)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L24-L26` → after: `L38-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L38-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L38-L139) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L24-L26)

```diff
-     function xD(DD) {
-       const JD = sD.indexOf(DD.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === JD ? sD.length : JD
+       function oI() {
+         return !nI && (jI(), !0)
+       }
+       return (0, rI.d)("PlayerPhysicsTypeUpdate", (II => {
+         II !== GI.current && (GI.current = II, II === EI.o.SLEEPING ? (bI.current || (AI.current = MI.gameBridge.lookup("cameraZoom", null), bI.current = !0), VI.current = !0, MI.gameBridge.send("setCameraZoom", 3), iI(!0), cI(function() {
+           for (const II of MI.gameBridge.lookup("blocksStandingOn", null)) {
+             if (eI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
+             if (eI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
+             if (eI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
+           }
+           return 1
+         }())) : (bI.current = !1, iI(!1), ZI(null), cI(1)))
+       })), (0, mI.useEffect)((() => () => {
+         (0, wI.r)(hI)
+       }), []), (0, mI.useEffect)((() => {
+         JI ? (0, wI.u)(hI) : ((0, wI.r)(hI), VI.current && (MI.gameBridge.send("setCameraZoom", AI.current), VI.current = !1))
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L28-L30` → after: `L141-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L141-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L141-L187) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L28-L30)

```diff
- 
-     function dD(DD, JD) {
-       return DD.name.localeCompare(JD.name)
+     const KI = (0, mI.memo)((function(II) {
+       let {
+         children: JI,
+         restedEffect: iI,
+         ru: pI,
+         setChosenRestedEffect: rI
+       } = II;
+       return iI === pI ? (0, qI.jsx)(xI.p, {
+         onClick: II => {
+           II.stopPropagation()
+         },
+         children: JI
+       }) : (0, qI.jsx)(xI.k, {
+         onClick: II => {
+           rI(iI), II.stopPropagation()
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L32-L36` → after: `L189-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L189-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L189-L272) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L32-L36)

```diff
- 
-     function uD(DD) {
-       const JD = new Map,
-         FD = [];
-       for (const [kD, xD] of DD) {
+     const kI = (II, JI, iI, pI, rI) => {
+         let mI = 1;
+         return "boost" === iI.lookCurve ? mI = II.update(JI, iI, rI) : II.reset(),
+           function(II, JI) {
+             let {
+               yawBoost: iI = 1,
+               aiming: pI = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const rI = (0, uI.f)((0, uI.h)(II, JI.lookDeadzone), JI.lookCurve),
+               mI = 220 * Math.PI / 180,
+               EI = pI ? JI.aimLookSensitivity / 100 : 1,
+               gI = JI.lookSensitivityX / 100 * EI,
+               wI = JI.lookSensitivityY / 100 * EI;
+             return {
+               yawRadPerSec: rI.x * mI * gI * iI * (JI.invertLookX ? -1 : 1),
+               pitchRadPerSec: rI.y * mI * .7 * wI * (JI.invertLookY ? -1 : 1)
+ ... (68 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L38-L41` → after: `L274-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L274-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L274-L390) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L38-L41)

```diff
-         const DD = kD.indexOf("/");
-         if (-1 === DD) {
-           kD.endsWith(".wgsl") && FD.push(UD(kD, xD));
-           continue
+         return null !== (II = CI.find((II => II.isOpen()))) && void 0 !== II ? II : null
+       },
+       NI = II => (0, gI.K)(II.openButton()),
+       AI = (II, JI) => !(0, uI.C)(II.frame.values, JI);
+     var VI = iI(12),
+       bI = iI(2228),
+       WI = iI(6703),
+       GI = iI(12247),
+       jI = iI(11750),
+       oI = iI(1928),
+       fI = iI(2350),
+       sI = iI(12199),
+       tI = iI(12378),
+       SI = iI(2679),
+       TI = iI(12305),
+       dI = iI(12296),
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L43-L45` → after: `L392-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L392-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L392-L422) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L43-L45)

```diff
-         const dD = kD.slice(0, DD),
-           uD = null !== (sD = JD.get(dD)) && void 0 !== sD ? sD : new Map;
-         uD.set(kD.slice(DD + 1), xD), JD.set(dD, uD)
+       };
+     var UI = iI(11694);
+     var lI = iI(12316),
+       vI = iI(453),
+       zI = iI(4411),
+       BI = iI(11739),
+       IJ = iI(12454);
+     class JJ {
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(II, JI) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = JI, this.graceEndsMs = JI + 500);
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L47-L49` → after: `L424-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L424-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L424-L800) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L47-L49)

```diff
-       const uD = [...JD].map((DD => {
-           let [JD, FD] = DD;
-           return function(DD, JD) {
+       update(II, JI, iI, pI, rI) {
+         if (!rI) return this.release(), II.wasPressed(JI);
+         if (null !== this.zoomBodies) return II.isHeld(JI) || this.endZoom(), !1;
+         const mI = this.gesture.update(II.wasPressed(JI), II.isHeld(JI), iI, pI);
+         return "hold" === mI && II.isHeld(JI) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === mI
+       }
+       release() {
+         this.gesture.release(), this.endZoom()
+       }
+       endZoom() {
+         var II;
+         null === (II = this.zoomBodies) || void 0 === II || II.zoom(!1), this.zoomBodies = null
+       }
+     }
+     var gJ = iI(12208),
+       wJ = iI(12275);
+ ... (361 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L51-L66` → after: `L802-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L802-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L802-L817) · [Before (L51-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L51-L66)

```diff
-             const sD = JD.get("pack.json");
-             return {
-               name: sD && null !== (FD = JSON.parse(sD).name) && void 0 !== FD ? FD : DD,
-               fileName: `${DD}.zip`,
-               detail: [...JD.keys()].join(", "),
-               blob: () => {
-                 const FD = (0, kD.e)([...JD].map((JD => {
-                   let [FD, kD] = JD;
-                   return {
-                     name: `${DD}/${FD}`,
-                     text: kD
-                   }
-                 })));
-                 return new Blob([FD], {
-                   type: "application/zip"
-                 })
+             pI();
+             const {
+               bits: mI,
+               flips: EI
+             } = (II => {
+               if (null === II) return {
+                 bits: DJ.td.Peek,
+                 flips: 0
+               };
+               const JI = II.sneakHeld ? DJ.td.SneakHeld : 0;
+               return "hold" === II.mode ? {
+                 bits: JI | DJ.td.SneakHoldMode,
+                 flips: II.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: JI,
+                 flips: II.sneakPressed || II.sneakTogglePressed ? 1 : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L69-L76` → after: `L869-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L869-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L869-L912) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L69-L76)

```diff
-           }(JD, FD)
-         })),
-         pD = DD => /^preset_/.test(DD.fileName),
-         zD = DD => Number(/^default\.zip$/.test(DD.fileName));
-       return {
-         packs: uD.filter((DD => !pD(DD))).sort(((DD, JD) => zD(JD) - zD(DD) || dD(DD, JD))),
-         presets: uD.filter(pD).sort(((DD, JD) => xD(DD) - xD(JD) || dD(DD, JD))),
-         apiFiles: FD
+           },
+           pressTouchButton: II => {
+             II ? oJ(WJ) : fJ(WJ)
+           }
+         }
+       },
+       YJ = () => {
+         const II = eJ(OJ()),
+           JI = (() => {
+             let II = null,
+               JI = !1,
+               iI = !1;
+             return wI.b.register({
+               name: "wheel",
+               isActive: () => null !== FI(),
+               peek: () => {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L82` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L932-L933) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L82)

```diff
-       return uD(new Map(pD.keys().filter((DD => DD.startsWith("./"))).sort().map((DD => [DD.slice(2), pD(DD)]))))
+       var II;
+       null === (II = pI) || void 0 === II || II()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L85` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L936) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L85)

```diff
-   9321: (DD, JD, FD) => {
+   44191: (II, JI, iI) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L87` → after: `L938-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L938-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L938-L961) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L87)

```diff
-       e: () => UD
+       A: () => FI,
+       E: () => nI,
+       F: () => yI,
+       J: () => AI,
+       K: () => hI,
+       N: () => ZI,
+       O: () => LI,
+       Q: () => CI,
+       T: () => bI,
+       U: () => PI,
+       V: () => oI,
+       Z: () => HI,
+       ab: () => XI,
+       c: () => rI,
+       db: () => qI,
+       g: () => GI,
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L89-L95` → after: `L963-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L963-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L963-L993) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L89-L95)

```diff
-     const kD = Array.from({
-       length: 256
-     }, ((DD, JD) => {
-       let FD = JD;
-       for (let kD = 0; kD < 8; kD++) FD = 1 & FD ? 3988292384 ^ FD >>> 1 : FD >>> 1;
-       return FD >>> 0
-     }));
+     var pI = iI(3996);
+     const rI = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L97-L100` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L995-L996) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L97-L100)

```diff
-     function sD(DD) {
-       let JD = 4294967295;
-       for (const FD of DD) JD = kD[255 & (JD ^ FD)] ^ JD >>> 8;
-       return (4294967295 ^ JD) >>> 0
+     function mI(II, JI) {
+       return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => JI(II))) : II : Array.from(II, (II => JI(II)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L104-L121` → after: `L1000-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1000-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L1000-L1003) · [Before (L104-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L104-L121)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const FD = new TextEncoder,
-         kD = {
-           time: (UD = JD).getHours() << 11 | UD.getMinutes() << 5 | Math.floor(UD.getSeconds() / 2),
-           date: Math.max(1980, UD.getFullYear()) - 1980 << 9 | UD.getMonth() + 1 << 5 | UD.getDate()
-         };
-       var UD;
-       const xD = [],
-         dD = [];
-       let uD = 0;
-       for (const eD of DD) {
-         const DD = FD.encode(eD.name),
-           JD = FD.encode(eD.text),
-           UD = sD(JD),
-           pD = new DataView(new ArrayBuffer(30));
-         pD.setUint32(0, 67324752, !0), pD.setUint16(4, 20, !0), pD.setUint16(6, 2048, !0), pD.setUint16(8, 0, !0), pD.setUint16(10, kD.time, !0), pD.setUint16(12, kD.date, !0), pD.setUint32(14, UD, !0), pD.setUint32(18, JD.length, !0), pD.setUint32(22, JD.length, !0), pD.setUint1 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+       if ("string" !== typeof II) return II;
+       for (let JI = 0; JI < II.length; JI++) {
+         const iI = II.charCodeAt(JI);
+         if (iI >= 55296 && iI <= 57343) return wI.decode(gI.encode(II))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L131-L181` → after: `L1007-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1007-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L1007-L1061) · [Before (L131-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L131-L181)

```diff
-   },
-   42799: (DD, JD, FD) => {
-     var kD = {
-       "./bloxd-api.wgsl": 7483,
-       "./clouds/clouds.wgsl": 42804,
-       "./clouds/pack.json": 42806,
-       "./clouds/pack.wgsl": 42808,
-       "./crack/pack.json": 42816,
-       "./crack/pack.wgsl": 42822,
-       "./default/pack.json": 42827,
-       "./default/pack.wgsl": 7493,
-       "./dissolve/pack.json": 42835,
-       "./dissolve/pack.wgsl": 42843,
-       "./invert/pack.json": 42852,
-       "./invert/pack.wgsl": 42854,
-       "./preset_high/clouds.wgsl": 42862,
- ... (35 more removed lines; see GitHub link above)
+     const gI = new TextEncoder,
+       wI = new TextDecoder;
+ 
+     function MI(II) {
+       return II
+     }
+     let uI;
+ 
+     function xI(II) {
+       return null === II || "object" !== typeof II ? II : [EI(II.policy), EI(II.SE)]
+     }
+ 
+     function kI(II) {
+       return null === II || "object" !== typeof II ? II : [mI(II.LI, MI), mI(II.mu, MI)]
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L189-L193` → after: `L1068-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1068-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L1068-L1129) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L189-L193)

```diff
-       if (!FD.o(kD, DD)) {
-         var JD = new Error("Cannot find module '" + DD + "'");
-         throw JD.code = "MODULE_NOT_FOUND", JD
-       }
-       return kD[DD]
+       return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.xu), EI(JI.ku), EI(JI.policy), EI(JI.SE), mI(JI.eu, (II => EI(II)))];
+       var JI
+     }
+ 
+     function yI(II) {
+       return xI(II)
+     }
+ 
+     function cI(II) {
+       return xI(II)
+     }
+ 
+     function nI(II) {
+       return null === (JI = II) || "object" !== typeof JI ? JI : [EI(JI.Qg)];
+       var JI
+     }
+ ... (46 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L322-L323` → after: `L1132-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1132-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L1132-L1153) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L322-L323)

```diff
-   43039: DD => {
-     DD.exports = "// Higher colour saturation, cooler shadows and warmer highlights.\n\nconst CONTRAST = 0.4;                     // 0 = normal contrast. 1 = extreme.\nconst SATURATION = 1.3;                   // Colour saturation multiplier.\nconst SHADOW = vec3f(0.0, 0.03, 0.12 … [truncated]
+   42755: (II, JI, iI) => {
+     function pI(II) {
+       return II.includes("Leaf Bed")
+     }
+ 
+     function rI(II) {
+       return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
+     }
+ 
+     function mI(II) {
+       return II.includes(" Strongbed")
+     }
+ 
+     function EI(II) {
+       return pI(II) || rI(II) || mI(II)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L325-L326` → after: `L1155-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1155-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L1155-L1195) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L325-L326)

```diff
-   43044: DD => {
-     DD.exports = '{ "apiVersion": 5, "name": "Water", "author": "Bloxd" }\n'
+   42747: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => gI
+     });
+     var pI = iI(42755),
+       rI = iI(12989);
+     let mI = null;
+ 
+     function EI() {
+       if (null !== mI) return mI;
+       const II = [],
+         JI = [],
+         iI = [],
+         EI = [];
+       for (const mI of Object.keys(rI.i))(0, pI.g)(mI) ? II.push(mI) : (0, pI.k)(mI) && JI.push(mI), (0, pI.i)(mI) && iI.push(mI), (mI.includes(" Bed Head") || mI.includes(" Strongbed Head")) && EI.push(mI);
+       return mI = {
+ ... (25 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L328-L329` → after: `L1197-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1197-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/168.js#L1197-L1228) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/168.js#L328-L329)

```diff
-   43053: DD => {
-     DD.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   9606: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       e: () => rI,
+       f: () => wI,
+       i: () => mI,
+       k: () => MI,
+       o: () => pI,
+       s: () => gI
+     });
+     let pI = function(II) {
+         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
+       }({}),
+       rI = function(II) {
+         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
+       }({}),
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   41642: (DD, JD, FD) => {
+   10003: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L6)

```diff
-       e: () => SD
+       e: () => EI,
+       f: () => gI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L24` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L11) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L24)

```diff
-     var kD = FD(1530),
-       sD = FD(1313),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(66),
-       uD = FD(1927),
-       pD = FD(4801),
-       zD = FD(1447),
-       jD = FD(3945),
-       tD = FD(1875),
-       eD = FD(4724),
-       yD = FD(4467),
-       hD = FD(4850),
-       rD = FD(1385),
-       GD = FD(1349);
-     const BD = 15e3,
- ... (1 more removed lines; see GitHub link above)
+     var pI = iI(114);
+     const rI = "AW-16469618203",
+       mI = !(0, pI.isMobileApp)();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L26-L242` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L13-L14) · [Before (L26-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L26-L242)

```diff
-     function SD(DD) {
-       var JD;
-       let {
-         eventName: FD,
-         inPlace: UD = !1,
-         children: SD
-       } = DD;
-       const {
-         t: nD
-       } = (0, zD.I)(), qD = sD.c[FD], [ID, cD] = (0, dD.useState)((() => Date.now() >= qD.endsAt.getTime())), [CD, ZD] = (0, dD.useState)("overall"), VD = function(DD, JD) {
-         const {
-           userContext: FD,
-           isUserContextUpdating: kD
-         } = (0, rD.b)(), sD = `${DD}:${JD}`, [UD, xD] = (0, dD.useState)({
-           requestKey: sD,
-           leaderboard: {
- ... (201 more removed lines; see GitHub link above)
+     function EI() {
+       mI && window.gtag("config", rI)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L245-L290` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L17-L20) · [Before (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L245-L290)

```diff
-     function fD(DD) {
-       let {
-         event: JD,
-         progress: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, zD.I)(), sD = null !== FD && JD.prizeGoals.some(((DD, JD) => FD[JD] >= DD.target));
-       let UD = 1 === JD.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return sD && (UD = "gameEvents:prizeEarned"), (0, GD.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, GD.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: kD(UD)
-         }), (0, GD.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function gI() {
+       mI && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L293-L295` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L23-L27) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L293-L295)

```diff
-   41633: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => EJ
+   42223: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => mI,
+       i: () => EI,
+       m: () => gI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L297-L324` → after: `L29-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L29-L34) · [Before (L297-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L297-L324)

```diff
-     var kD = FD(1530),
-       sD = FD(414),
-       UD = FD(4987),
-       xD = FD(4928),
-       dD = FD(5e3),
-       uD = FD(6306),
-       pD = FD(1447),
-       zD = FD(27),
-       jD = FD(2481),
-       tD = FD(1761),
-       eD = FD(1862),
-       yD = FD(1319),
-       hD = FD.n(yD),
-       rD = FD(2204),
-       GD = FD(66),
-       BD = FD(84),
- ... (12 more removed lines; see GitHub link above)
+     let pI = !1;
+     const rI = [];
+ 
+     function mI() {
+       return pI
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L327-L338` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L37-L40) · [Before (L327-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L327-L338)

```diff
-       var JD;
-       let {
-         leaderboard: FD,
-         children: kD
-       } = DD;
-       const sD = null === (JD = (0, bD.g)()) || void 0 === JD ? void 0 : JD.gameSide;
-       return void 0 === sD ? (0, TD.jsx)(TD.Fragment, {
-         children: kD
-       }) : (0, TD.jsx)(sD, {
-         leaderboard: FD,
-         children: kD
-       })
+       if (pI === II) return !1;
+       pI = II;
+       for (const JI of rI) JI();
+       return !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L347-L440` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L44) · [Before (L347-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L347-L440)

```diff
-       let {
-         gameNameWithVariation: JD
-       } = DD;
-       const FD = (0, mD.y)(JD),
-         [kD, sD] = (0, GD.useState)(null);
-       if ((0, GD.useEffect)((() => {
-           if (!FD) return;
-           let DD = !0;
-           return (0, KD.h)(FD).then((JD => {
-             DD && sD(JD)
-           })).catch((DD => {
-             console.error(`Failed to load the page copy for ${FD.name}`, DD)
-           })), () => {
-             DD = !1
-           }
-         }), [FD]), !FD || !kD || kD.name !== FD.name) return null;
- ... (78 more removed lines; see GitHub link above)
+       rI.push(II)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L442-L470` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L46-L55) · [Before (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L442-L470)

```diff
-     var aD = FD(1875),
-       RD = FD(1788),
-       HD = FD(105),
-       oD = FD(1927),
-       gD = FD(1393),
-       vD = FD(38871),
-       PD = FD(2157),
-       lD = FD(1952),
-       OD = FD(1942),
-       QD = FD(2068),
-       XD = FD(1887),
-       wD = FD(1748),
-       WD = FD(3086),
-       AD = FD(4724),
-       DJ = FD(748),
-       JJ = FD(734),
- ... (13 more removed lines; see GitHub link above)
+   },
+   42205: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => gI,
+       f: () => EI,
+       h: () => wI
+     });
+     var pI = iI(42210);
+     let rI = 0;
+     const mI = new Set;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L473-L494` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L58-L68) · [Before (L473-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L473-L494)

```diff
-       let {
-         preview: JD,
-         isBroken: FD
-       } = DD;
-       const kD = null === JD ? null : (0, xD.f)(JD, "small"),
-         sD = (0, UD.e)(null !== kD && void 0 !== kD ? kD : xD.p);
-       return null === JD ? (0, TD.jsx)("div", {
-         className: hD()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: FD
-         }),
-         children: (0, TD.jsx)(RD.e, {
-           name: FD ? "triangle-exclamation" : "star"
-         })
-       }) : (0, TD.jsx)("div", {
-         className: hD()("FeaturedGamesPopupSlotThumbnail", uD.i),
-         style: (0, uD.h)(sD),
- ... (6 more removed lines; see GitHub link above)
+       rI++;
+       const JI = (0, pI.f)(),
+         iI = () => {
+           if (JI(), rI--, 0 === rI)
+             for (const II of [...mI]) II()
+         };
+       return II.then(iI, iI), II
+     }
+ 
+     function gI() {
+       return rI > 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L498-L604` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L72-L79) · [Before (L498-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L498-L604)

```diff
-       let {
-         schematicId: JD,
-         gameName: FD
-       } = DD;
-       const {
-         userContext: kD
-       } = (0, nD.b)(), UD = (0, eJ.b)(), [xD, dD] = (0, GD.useState)(null), [uD, pD] = (0, GD.useState)(null), [zD, jD] = (0, GD.useState)(!1), tD = (0, GD.useCallback)((() => {
-         pD(null), oD.b.getFeaturedGames(kD).then((DD => {
-           UD.current && dD(DD.slots)
-         })).catch((DD => {
-           console.error("Failed to get featured games", DD), UD.current && pD("Failed to load featured games")
-         }))
-       }), [kD, UD]);
-       (0, GD.useEffect)((() => {
-         tD()
-       }), [tD]);
- ... (91 more removed lines; see GitHub link above)
+       return new Promise((JI => {
+         let iI = !1;
+         const pI = () => {
+             iI || (iI = !0, clearTimeout(EI), mI.delete(pI), setTimeout(JI, 0))
+           },
+           EI = setTimeout(pI, II);
+         0 !== rI ? mI.add(pI) : pI()
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L606-L611` → after: `L81-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L81-L87) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L606-L611)

```diff
-     var GJ = FD(7039),
-       BJ = FD(2224),
-       LJ = FD(6813),
-       SJ = FD(6184);
-     const fJ = 8,
-       nJ = 12;
+   },
+   42183: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => EI,
+       g: () => mI
+     });
+     const pI = 2;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L614-L636` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L90-L91) · [Before (L614-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L614-L636)

```diff
-       let {
-         customLobbies: JD,
-         favouriteLobbies: FD,
-         toggleLikeLobby: kD,
-         showReport: sD
-       } = DD;
-       const [UD, xD] = (0, GD.useState)(fJ);
-       return (0, GD.useEffect)((() => {
-         if (UD >= JD.length) return;
-         let DD = !0;
-         return (0, SJ.g)().then((() => {
-           DD && xD(UD + nJ)
-         })), () => {
-           DD = !1
-         }
-       }), [UD, JD.length]), (0, TD.jsx)(TD.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       var JI;
+       return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (JI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== JI ? JI : "")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L650-L657` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L95) · [Before (L650-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L650-L657)

```diff
-       const {
-         gameNameWithVariation: DD
-       } = (0, lD.u)();
-       if ((0, GD.useEffect)(ZJ.l, []), DD && (0, DJ.v)(DD)) return (0, TD.jsx)(YJ, {
-         urlId: DD
-       }, DD);
-       const JD = DD && (0, JJ.n)(DD) ? DD : "firstParty";
-       return (0, TD.jsx)(NJ, {}, JD)
+       return rI(navigator.connection)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L661-L697` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L99-L101) · [Before (L661-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L661-L697)

```diff
-       let {
-         urlId: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, pD.I)(), {
-         userContext: kD,
-         isUserContextUpdating: sD
-       } = (0, nD.b)(), UD = (0, GD.useMemo)((() => (0, PD.i)(JD)), [JD]);
-       (0, GD.useMemo)((() => {
-         if (null === UD) return;
-         const DD = gD.userContextManager.peekCurrentUserContext();
-         (null !== DD ? oD.b.getGame(DD, UD.schematicId) : gD.userContextManager.getCurrentUserContext().then((DD => oD.b.getGame(DD, UD.schematicId)))).catch((DD => {
-           null === (0, oD.h)(DD) && console.error(`Failed to get the custom game ${UD.schematicId}`, DD), (0, PD.f)(JD)
-         }))
-       }), [UD, JD]);
- ... (21 more removed lines; see GitHub link above)
+       return function(II, JI, iI) {
+         return void 0 !== II && rI(II) && "cellular" !== II.type && (iI || void 0 !== JI && JI > 0 && JI <= pI)
+       }(navigator.connection, navigator.hardwareConcurrency, II)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L701-L709` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L182) · [Before (L701-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L701-L709)

```diff
-       (0, OD.navigateToHomePage)(), (0, iJ.e)(DD, JD)
-     }
- 
-     function NJ(DD) {
-       var JD, FD, xD, dD, zD, yD, LD, bD;
-       let {
-         gameNameWithVariation: KD,
-         knownCustomGame: ED = null
-       } = DD;
+       if (!II.isError() || JI.direct || JI.review) return null;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L711-L743` → after: `L184-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L184-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L184-L207) · [Before (L711-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L711-L743)

```diff
-         t: YD
-       } = (0, pD.I)();
-       (0, uJ.k)();
-       const MD = (0, uJ.q)(),
-         {
-           userContext: aD,
-           isUserContextUpdating: gD
-         } = (0, nD.b)(),
-         vD = (0, CJ.g)(),
-         PD = (0, OD.useNavigatePreserveSearch)(),
-         XD = (0, lD.u)(),
-         DJ = (0, GD.useMemo)((() => KD ? {
-           gameNameWithVariation: KD
-         } : XD), [KD, XD]),
-         zJ = (0, UJ.o)(DJ),
-         eJ = (0, GD.useMemo)((() => {
- ... (17 more removed lines; see GitHub link above)
+         code: iI,
+         debugResult: pI
+       } = II.asError(), {
+         lJ: mI,
+         gameRefused: EI,
+         rematch: gI,
+         gameServerUnreachable: wI,
+         joinFailure: MI,
+         error: uI
+       } = pI;
+       return !0 === mI || !0 === EI || !0 === gI ? null : iI === rI.n.REQUEST_TO_MATCHMAKING ? (0, QI.f)(uI) && !JI.updateRejoin && !0 !== pI.serverWaitEnded ? "matchmake" : null : iI !== rI.n.CONNECT_TO_GAME_SERVER || void 0 === MI ? null : "refused" === MI.at ? MI.code === aI.e … [truncated]
+     }
+     const zI = {
+       readFlag: () => (0, RI.j)(OI.c, {
+         timeoutMs: 2e3,
+         maxAgeMs: 3e4
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L745-L887` → after: `L209-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L209-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L209-L225) · [Before (L745-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L745-L887)

```diff
-       hJ = zJ.gameNameWithVariation, (0, GD.useEffect)((() => (TJ.c.setViewingGame(hJ), () => {
-         TJ.c.setViewingGame(null)
-       })), [hJ]);
-       const [SJ, fJ] = (0, GD.useState)(""), nJ = GD.useRef(null), [ZJ, iJ] = (0, GD.useState)(), EJ = (0, JJ.n)(eJ.gameNameWithVariation), YJ = (0, GD.useMemo)((() => EJ ? null : (0, mJ.j)(eJ.gameNameWithVariation, MD, YD)), [EJ, eJ.gameNameWithVariation, MD, YD]), [NJ, RJ] = (0 … [truncated]
-         keepPrevious: !0,
-         decode: !0
-       }), {
-         recentlyPlayedPublicLobbies: QJ,
-         recentlyPlayedCustomLobbies: XJ
-       } = (0, GD.useMemo)((() => (0, mJ.o)(eJ.gameNameWithVariation, vD, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies)), [eJ.gameNameWithVariation, vD, PJ.showWorldsInsteadOfCustomLobbies, PJ.canCreateCustomLobbies]), [wJ, WJ] = (0, GD.useState)(!0), [AJ, DF] =  … [truncated]
-         (0, BD.unstable_batchedUpdates)((() => {
-           iJ(DD), vJ((JD => ({
-             ...(0, mJ.g)(DD, YD),
-             isFavourite: JD.isFavourite
-           })))
-         }))
- ... (127 more removed lines; see GitHub link above)
+       let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zI;
+       const mI = await II(!1),
+         EI = vI(mI, JI);
+       if (null === EI || !0 === (null === (pI = JI.matchmadeAgain) || void 0 === pI ? void 0 : pI.call(JI))) return mI;
+       rI.reportFailure(mI);
+       const gI = rI.now();
+       if (!await async function(II, JI, iI, pI) {
+           const {
+             route: rI
+           } = iI;
+           if (JI.aborted || iI.pageHidden() || rI.holdsAlias() || rI.aliasFailurePending() || !rI.hasAutoRetry()) return !1;
+           let mI = await iI.readFlag();
+           if (!1 === mI || JI.aborted) return !1;
+           if (!await rI.waitToRetry(JI) || iI.pageHidden()) return !1;
+           if (null === mI) {
+             if (mI = await iI.readFlag(), JI.aborted) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L889-L1308` → after: `L227-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L227-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L227-L236) · [Before (L889-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L889-L1308)

```diff
-         }), [aD, JF]),
-         SF = (null === ZJ || void 0 === ZJ ? void 0 : ZJ.schematicId) === (0, JJ.y)(zJ.gameNameWithVariation) ? ZJ : null,
-         fF = SF && (0, mD.B)(zJ.gameNameWithVariation, (DD => YD(DD)), SF);
-       (0, QD.h)(SF && (0, mD.t)(zJ.gameNameWithVariation, SF));
-       const nF = HD.featureFlags.canUseCustomLobbies && !0 === PJ.canCreateCustomLobbies;
-       (0, GD.useEffect)((() => {
-         nF && (0, WD.g)()
-       }), [nF]);
-       const qF = (0, TD.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, TD.jsx)(ND, {
-           gameNameWithVariation: eJ.gameNameWithVariation
-         })
-       });
-       return (0, TD.jsx)(TD.Fragment, {
-         children: (0, TD.jsxs)("article", {
- ... (404 more removed lines; see GitHub link above)
+           return !0 === mI && !iI.pageHidden() && rI.takeAutoRetry()
+         }(EI, iI, rI, gI)) return mI;
+       console.log(`Joining again after a ${EI} failure`);
+       const wI = await II(!0);
+       return iI.aborted ? wI.isError() ? mI : wI : wI.isError() && !(0, YI.b)(wI.asError().debugResult) ? wI : (rI.reportOutcome(wI.isError() ? UI[EI].failed : UI[EI].ok, rI.now() - gI), wI.isError() && function(II, JI) {
+         return null !== vI(II, {
+           ...JI,
+           updateRejoin: !1
+         }) || !0 === II.asError().debugResult.rematch
+       }(wI, JI) ? mI : wI)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1312-L1345` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L240) · [Before (L1312-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1312-L1345)

```diff
-       let {
-         variation: JD,
-         isSelected: FD,
-         children: sD
-       } = DD;
-       const pD = pJ.b[JD],
-         jD = (0, xD.n)(JD, (0, xD.o)(pD)),
-         tD = (0, UD.e)(jD),
-         eD = (0, dD.c)([(0, xD.j)(JD, (0, xD.c)(pD))]);
-       return (0, TD.jsxs)(kD.e, {
-         as: OD.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, mD.t)(JD),
-         replace: !0,
-         className: hD()("GameInformationVariation", uD.i, {
- ... (18 more removed lines; see GitHub link above)
+       null !== II && oI.i.afterAliasJoinLeft(performance.now() - II)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1365-L1406` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L243-L246) · [Before (L1365-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1365-L1406)

```diff
-     function hD(DD) {
-       let {
-         info: JD,
-         className: FD
-       } = DD;
-       const {
-         statusText: kD,
-         rowText: sD
-       } = (0, eD.g)();
-       return (0, yD.jsxs)("div", {
-         className: tD()("GameApprovalInfoDetails", FD),
-         children: [(0, yD.jsxs)("div", {
-           className: tD()("GameApprovalInfoSummary", JD.overallPassed ? "Passed" : "Failed"),
-           children: [(0, yD.jsx)(zD.e, {
-             name: JD.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, yD.jsx)("span", {
- ... (26 more removed lines; see GitHub link above)
+     function JJ() {
+       return pI.c.errorWithCode("Left the game while it loaded", rI.n.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         lJ: !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1409-L1411` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L249-L257) · [Before (L1409-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1409-L1411)

```diff
-     var rD = FD(1447),
-       GD = FD(1748),
-       BD = FD(1558);
+ 
+     function iJ(II, JI, iI, pI, rI) {
+       const mI = pJ(II);
+       !(0, qI.G)(mI) && (0, tI.h)() && WI.e.getLobbyKnownPlayers(iI, JI, mI).then((II => {
+         !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)(II.knownPlayers, rI)
+       })).catch((II => {
+         console.warn("Couldn't read the lobby's friends and network players", II), !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)([], rI)
+       }))
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1414-L1421` → after: `L260-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L260-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L260-L311) · [Before (L1414-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1414-L1421)

```diff
-       GD.NotificationProvider.showCustomPopup({
-         body: () => (0, yD.jsx)(SD, {
-           ...DD
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+       return II instanceof hI.d ? II.getLobbyName() : II
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+     const rJ = 1e4;
+ 
+     function mJ(II, JI, iI, mI) {
+       let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EI,
+         wI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, FI.l)();
+       const uI = performance.now();
+       return (0, TI.f)(async function(II, JI, iI, mI) {
+         let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1425-L1515` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L315-L318) · [Before (L1425-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1425-L1515)

```diff
-       let {
-         schematicId: JD,
-         canOverride: FD,
-         onApprovalChanged: jD
-       } = DD;
-       const {
-         t: tD
-       } = (0, rD.I)(), {
-         userContext: eD
-       } = (0, dD.b)(), GD = (0, xD.b)(), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(null), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useCallback)((() => {
-         nD(null), UD.b.getGameApprovalInfo(eD, JD).then((DD => {
-           GD.current && SD(DD)
-         })).catch((DD => {
-           console.error("Failed to get game approval info", DD), GD.current && nD(tD("studio:approvalLoadFailed"))
-         }))
-       }), [eD, JD, GD, tD]);
- ... (75 more removed lines; see GitHub link above)
+       const JI = GI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(II);
+       return JI.isError() ? pI.c.errorWithCode(JI.asError().message, rI.n.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : pI.c.value(JI.getValue())
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1517-L1531` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L320-L321) · [Before (L1517-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1517-L1531)

```diff
-   },
-   9325: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => dD,
-       g: () => xD
-     });
-     var kD = FD(424),
-       sD = FD(1447);
-     const UD = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
+     window.leaveGame = () => {
+       (0, bI.l)("/")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1540-L1555` → after: `L345-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L345-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L345-L498) · [Before (L1540-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1540-L1555)

```diff
-         statusText: JD => DD(UD[JD]),
-         rowText: FD => {
-           const UD = (DD, FD) => (0, kD.hb)((0, sD.s)(JD.code, DD), 0, FD),
-             xD = (JD, FD) => null === FD ? JD : DD("studio:approvalWithMinDays", {
-               value: JD,
-               days: FD
-             });
-           switch (FD.kind) {
-             case "ownerAccountAge": {
-               const JD = FD.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
-                 label: DD("studio:approvalAccountAgeLabel"),
-                 value: xD(DD(JD, {
-                   age: UD(JD, FD.accountAgeMs)
-                 }), FD.minAccountAgeDays)
-               }
+         joinStarted: EI.b,
+         language: XJ.i.get().getCurrentLanguageCode()
+       }
+     }
+ 
+     function cJ() {
+       return new Promise((II => {
+         (0, LJ.r)(II)
+       }))
+     }
+ 
+     function nJ() {
+       (0, EI.b)() || (0, ZJ.loadWasmPlayAhead)().catch((II => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", II)
+       }))
+     }
+ ... (138 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1557-L1587` → after: `L500-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L500-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L500-L542) · [Before (L1557-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1557-L1587)

```diff
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: DD("studio:approvalSinceUnbannedLabel"), value: xD(UD("studio:approvalSinceUnbannedLabel", FD.sinceMs), FD.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: JD
-               } = FD;
-               if (null === JD) return {
-                 label: DD("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const kD = JD.weightedReporters.toFixed(1),
-                 sD = JD.threshold.toFixed(1),
-                 xD = DD("studio:approvalReportHoldLabel", {
-                   hours: JD.windowHours
- ... (15 more removed lines; see GitHub link above)
+             const rI = await (0, dI.m)(JI, (II => LI(!1, !1, !0, II)), DI);
+             if (null === rI) return JJ();
+             rI !== JI && (pI = rI), null !== pI && (null === kI || void 0 === kI || kI.markAnswer("own", pI)), JI = rI;
+             const EI = JI.result;
+             if (PI = JI.at, wI.aborted || AI.f.matchmakingEnded(EI.isError() ? null : JI.at), EI.isError()) {
+               const II = EI.asError();
+               return console.log("Join room did not succeed, reason:", II.message), II.forward()
+             }
+             eI = EI.getValue(), oI.i.afterMatchmade(eI.endpoint)
+           } else {
+             AI.f.skipPlayWait(), iJ(iI, mI, gI, wI, (0, tI.e)());
+             const II = EJ(EI.replace("https://", "").replace("http://", ""));
+             if (II.isError()) return II.asError().forward();
+             eI = {
+               endpoint: II.getValue(),
+               gameNameWithVariation: mI,
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1594` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L635-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L635-L662) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1594)

```diff
-     }
+     }((async function(II, JI) {
+       let {
+         place: iI,
+         userContext: mI,
+         direct: EI,
+         matchedAt: gI,
+         rematch: wI
+       } = II;
+       const MI = EI ? 1 / 0 : gI;
+       let uI;
+       try {
+         uI = await (0, ZJ.loadWasmPlay)()
+       } catch (xI) {
+         return console.error("The wasm client did not load:", xI), (0, bI.s)({
+           websocketUrl: null
+         }), pI.c.errorWithCode(String(xI), rI.n.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1596-L1597` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L664-L665) · [Before (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1596-L1597)

```diff
-     function dD(DD) {
-       return null === DD.manualOverride && DD.rows.some((DD => "reportHold" === DD.kind && !DD.passed))
+     function SJ() {
+       return (0, ZJ.loadWasmPlay)().catch((() => {})), tJ(...arguments)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1600` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L668) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1600)

```diff
-   38871: (DD, JD, FD) => {
+   9660: (II, JI, iI) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1602` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L670-L671) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1602)

```diff
-       d: () => UD
+       e: () => uI,
+       i: () => eI
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1604-L1616` → after: `L673-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L673-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L673-L688) · [Before (L1604-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1604-L1616)

```diff
-     var kD = FD(66),
-       sD = FD(6184);
- 
-     function UD() {
-       const [DD, JD] = (0, kD.useState)(!1);
-       return (0, kD.useLayoutEffect)((() => {
-         let DD = !0;
-         return (0, sD.g)().then((() => {
-           DD && JD(!0)
-         })), () => {
-           DD = !1
-         }
-       }), []), DD
+     var pI = iI(9670),
+       rI = iI(32),
+       mI = iI(870),
+       EI = iI(1592),
+       gI = iI(2549),
+       wI = iI(9666),
+       MI = iI(2485);
+     const uI = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       xI = "gameServerRoute";
+     async function kI(II) {
+       if (!II.ok) {
+         const JI = await II.text().catch((() => ""));
+         return 403 === II.status && JI === pI.e ? "ipv6Refused" : "other"
+       }
+       const JI = await II.json().catch((() => null));
+       return "object" === typeof JI && null !== JI && Number.isFinite(JI.version) ? "ours" : "other"
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1619` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L858) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1619)

```diff
-   12649: (DD, JD, FD) => {
+   42197: (II, JI, iI) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1622-L1626` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L862-L863) · [Before (L1622-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1622-L1626)

```diff
-       g: () => GD,
-       j: () => rD,
-       n: () => LD,
-       o: () => BD,
-       p: () => SD
+       e: () => eI,
+       g: () => xI
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1628-L1641` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L865-L868) · [Before (L1628-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1628-L1641)

```diff
-     var kD = FD(734),
-       sD = FD(409),
-       UD = FD(383),
-       xD = FD(12654),
-       dD = FD(424);
-     const uD = {
-       skyblock: [xD.c]
-     };
-     var pD = FD(723),
-       zD = FD(128),
-       jD = FD(4928),
-       tD = FD(27),
-       eD = FD(2481),
-       yD = FD(3109);
+     var pI = iI(468),
+       rI = iI(1167),
+       mI = iI(1265),
+       EI = iI(32);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1643-L1680` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L870-L875) · [Before (L1643-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1643-L1680)

```diff
-       listedVariations: null,
-       backgroundImage: jD.p,
-       badges: [],
-       category: null,
-       title: null,
-       variationTitle: null,
-       description: null,
-       ownerSocialPreviewWithoutLocation: null,
-       ccu: null,
-       favourites: null,
-       isFavourite: null,
-       useRejoinLastLobbyButton: null,
-       showWorldsInsteadOfCustomLobbies: null,
-       canCreateCustomLobbies: null,
-       countdownInformation: null
-     };
- ... (22 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       wI = "playSessionGameNameWithVariation",
+       MI = "wasMatchmakePlayer";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1682-L1700` → after: `L877-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L877-L879) · [Before (L1682-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1682-L1700)

```diff
-     function GD(DD, JD) {
-       const FD = zD.e[DD.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, jD.f)(DD, "large"),
-         badges: [],
-         category: DD.gameCategory,
-         title: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.title) ? JD(FD.title) : DD.name,
-         variationTitle: null,
-         description: void 0 !== (null === FD || void 0 === FD ? void 0 : FD.description) ? JD(FD.description) : DD.description,
-         ownerSocialPreviewWithoutLocation: "owner" in DD ? DD.owner : null,
-         ccu: DD.ccu,
-         favourites: DD.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in DD ? DD.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
- ... (3 more removed lines; see GitHub link above)
+     function uI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
+       (0, mI.j)(II, gI)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1703-L1727` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L882-L883) · [Before (L1703-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1703-L1727)

```diff
-     function BD(DD, JD, FD, UD) {
-       var xD;
-       const dD = DD => {
-           const FD = (0, kD.y)(DD),
-             sD = JD.find((JD => "custom" === JD.type ? JD.schematicId === FD : JD.gameNameWithVariation === DD));
-           return sD ? [...sD.recentLobbies] : []
-         },
-         uD = (0, eD.getRecentGameNameWithVariationLobbiesKey)(DD),
-         pD = null !== (xD = tD.h.getItem(uD)) && void 0 !== xD ? xD : [],
-         zD = [...dD(DD), ...pD],
-         jD = [];
-       for (const kD of zD)(0, sD.F)(kD) && !jD.includes(kD) && jD.push(kD);
-       let yD = zD;
-       if (FD) {
-         const DD = dD("classic_worlds"),
-           JD = zD.filter((JD => !DD.includes(JD)));
- ... (9 more removed lines; see GitHub link above)
+     function xI() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).setItem(MI, !0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1730-L1738` → after: `L886-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L886-L888) · [Before (L1730-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1730-L1738)

```diff
-     function LD(DD) {
-       var JD, FD, kD;
-       return null !== (JD = null !== (FD = (0, UD.i)() ? function(DD) {
-         for (const [JD, FD] of Object.entries(uD)) {
-           const kD = [JD, ...FD.map((DD => (0, dD.$b)(JD, DD)))];
-           if (kD.includes(DD)) return kD
-         }
-         return null
-       }(DD) : null) && void 0 !== FD ? FD : null === (kD = zD.b[DD]) || void 0 === kD ? void 0 : kD.listedVariations) && void 0 !== JD ? JD : null
+     function kI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
+       return (0, mI.d)(II, gI)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1742-L1746` → after: `L892-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L892-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L892-L911) · [Before (L1742-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1742-L1746)

```diff
-       var JD, FD;
-       const kD = LD(DD);
-       if (!kD || 0 === kD.length || kD.includes(DD)) return DD;
-       const sD = tD.h.getItem((0, yD.n)(DD));
-       return sD && kD.includes(sD) ? sD : null !== (JD = null === (FD = zD.b[DD]) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : kD[0]
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI.k;
+       const iI = (0, mI.d)(JI, gI),
+         uI = function(II) {
+           const JI = II.getItem(wI);
+           return "string" !== typeof JI ? null : JI
+         }(JI),
+         xI = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).getItem(MI)
+         }(JI);
+       let kI;
+       return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
+           const rI = (0, pI.Xb)(II),
+             mI = (0, pI.Xb)(JI),
+             EI = (0, pI.Rb)(II),
+             gI = (0, pI.Rb)(JI);
+           return !(rI !== mI || !iI) || rI === mI && EI === gI
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1749` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L914) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1749)

```diff
-   12279: (DD, JD, FD) => {
+   42192: (II, JI, iI) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1751` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L916) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1751)

```diff
-       c: () => rD,
+       b: () => cI,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1754` → after: `L919-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L919-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L919-L929) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1754)

```diff
-     var kD = FD(708),
+     var pI = iI(792),
+       rI = iI(139),
+       mI = iI(1058),
+       EI = iI(789),
+       gI = iI(4012),
+       wI = iI(468),
+       MI = iI(800),
+       uI = iI(2513),
+       xI = iI(1702),
+       kI = iI(7051),
+       eI = iI(114),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1756-L1806` → after: `L931-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L931-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L931-L939) · [Before (L1756-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1756-L1806)

```diff
-       UD = FD(734),
-       xD = FD(1299),
-       dD = FD(409),
-       uD = FD(2711),
-       pD = FD(3109),
-       zD = FD(1927),
-       jD = FD(1748),
-       tD = FD(1393),
-       eD = FD(12274),
-       yD = FD(1942),
-       hD = FD(1968);
- 
-     function rD(DD, JD) {
-       const FD = !0 === JD.debugResult.gameRefused,
-         UD = FD || JD.code === kD.g.REQUEST_TO_MATCHMAKING ? (0, eD.p)(JD.message) : null;
-       if (null !== UD) return fD(DD, DD((0, eD.s)(UD)), DD(eD.r[UD])), !0;
- ... (35 more removed lines; see GitHub link above)
+       DI = iI(2421),
+       LI = iI(822),
+       XI = iI(42197),
+       HI = iI(32),
+       qI = iI(1259),
+       hI = iI(2247),
+       ZI = iI(1065),
+       KI = iI(41839),
+       yI = iI(1829);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1809-L1824` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L942-L943) · [Before (L1809-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1809-L1824)

```diff
-       return (0, UD.y)(uD.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function LD(DD, JD, FD, kD, sD) {
-       !0 === await jD.NotificationProvider.showPromptPopup({
-         icon: JD,
-         title: FD,
-         confirmText: kD,
-         cancelText: DD("general:cancel")
-       }).getResult() && (0, yD.navigatePreserveSearch)((0, hD.s)((0, xD.b)(sD), "manage"))
-     }
-     async function SD(DD) {
-       try {
-         return await zD.b.getGame(await tD.userContextManager.getCurrentUserContext(), DD, !0)
-       } catch (JD) {
-         return (0, zD.e)(JD) || console.error(`Failed to get game ${DD}`, JD), null
-       }
+       var II, JI;
+       return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (JI = navigator.language) && void 0 !== JI ? JI : "none"], "En-Gb"]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1827-L1834` → after: `L946-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L946-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L946-L998) · [Before (L1827-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1827-L1834)

```diff
-     function fD(DD, JD, FD) {
-       jD.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: JD,
-         subtitle: FD,
-         confirmText: DD("general:ok"),
-         cancelText: ""
-       })
+     function nI(II, JI, iI, nI, CI) {
+       const FI = (0, pI.k)(JI) ? (0, pI.y)(JI) : null,
+         NI = II.isLoggedIn() && void 0 !== (0, rI.b)(mI.o, PI.siteUsed) ? (0, ZI.g)() : null,
+         {
+           review: AI
+         } = (0, yI.c)(),
+         VI = {
+           cookies: (0, DI.getAllCookiesForGameNameWithVariation)(JI),
+           isMobile: (0, eI.isMobile)(),
+           isUsingCustomGameTexturePack: null !== FI && CI(FI),
+           generalCookies: {
+             joinDiscord: !!HI.g.getItem("DiscordPressed"),
+             newGo: kI.c,
+             ...(0, hI.i)(II.getMetricsCookies()),
+             trafficCode: nI,
+             compliance: eI.compliance
+ ... (37 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1837` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1001) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1837)

```diff
-   12274: (DD, JD, FD) => {
+   42225: (II, JI, iI) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1839-L1845` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1003) · [Before (L1839-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1839-L1845)

```diff
-       c: () => UD,
-       d: () => uD,
-       h: () => xD,
-       l: () => zD,
-       p: () => jD,
-       r: () => eD,
-       s: () => tD
+       b: () => rI
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1847-L1848` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1005) · [Before (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1847-L1848)

```diff
-     var kD = FD(870),
-       sD = FD(6837);
+     var pI = iI(1696);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1851` → after: `L1008-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1008-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1008-L1020) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1851)

```diff
-       return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
+       const JI = Math.round(performance.now());
+       if ("finish" === II.step) {
+         const {
+           tookMs: iI,
+           ...rI
+         } = II;
+         (0, pI.logClientMeasurement)("wasm_load_ahead", {
+           ms: JI,
+           took: Math.round(iI)
+         }, rI)
+       } else(0, pI.logClientMeasurement)("wasm_load_ahead", {
+         ms: JI
+       }, II)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1855` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1034) · [Before (L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1855)

```diff
-       return "object" === typeof DD && null !== DD ? DD.code : void 0
+       return `${pI}${II}`
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1860-L1865` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1038) · [Before (L1860-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1860-L1865)

```diff
-       return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
-     }
-     let pD = 0;
- 
-     function zD() {
-       return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return II.slice(pI.length)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1869-L1870` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1042) · [Before (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1869-L1870)

```diff
-       var JD;
-       return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
+       return II.startsWith(rI("game-server-"))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1874-L1880` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1046) · [Before (L1874-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1874-L1880)

```diff
-       return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const eD = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(II)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1883` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1050) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1883)

```diff
-   12654: (DD, JD, FD) => {
+   42217: (II, JI, iI) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1885-L1886` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1052) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1885-L1886)

```diff
-       c: () => sD,
-       g: () => kD
+       e: () => rI
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1888-L1889` → after: `L1054-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1054-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/169.js#L1054-L1059) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/169.js#L1888-L1889)

```diff
-     const kD = "skyblockSkills",
-       sD = "skills_test_gym"
+     var pI = iI(134);
+ 
+     function rI(II) {
+       var JI, iI;
+       return null !== (JI = null === (iI = (0, pI.m)(II)) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : II
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L136) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   38193: (DD, JD, FD) => {
+   9666: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       f: () => rI,
+       g: () => mI
+     });
+     var pI = iI(1169);
+     class rI extends Error {
+       constructor(II) {
+         super("The game server didn't answer in time"), this.leg = II, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const mI = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+ ... (117 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L585-L668` → after: `L144-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L144-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/170.js#L144-L416) · [Before (L585-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/170.js#L585-L668)

```diff
-     let kD = null,
-       sD = null,
-       UD = null;
- 
-     function xD(DD) {
-       kD = DD
-     }
- 
-     function dD() {
-       return kD
-     }
- 
-     function uD(DD) {
-       sD = DD
-     }
- 
- ... (68 more removed lines; see GitHub link above)
+     var pI = iI(41565),
+       rI = iI(41842);
+     const mI = 64 * pI.d,
+       EI = 40 * pI.f,
+       gI = 36 * pI.f,
+       wI = 20 * pI.f,
+       MI = 2 * pI.f,
+       uI = 5 * pI.f,
+       xI = 3 * pI.f;
+ 
+     function kI(II) {
+       return "footprint" !== II && "gcPressure" !== II
+     }
+ 
+     function eI(II) {
+       return kI(II) ? "wasm memory was refused" : "gcPressure" === II ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+ ... (257 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L7)

```diff
-   9375: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       e: () => uD
+   43146: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       getShaderKitDownloads: () => uI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L9-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L9) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L12)

```diff
-     var kD = FD(4801),
-       sD = FD(3940),
-       UD = FD(4975),
-       xD = FD(1349);
+     var pI = iI(9678);
+     const rI = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L14-L24` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L11-L19) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L14-L24)

```diff
-     function dD(DD) {
-       let {
-         item: JD
-       } = DD;
-       if ("giftVoucher" === JD.kind) {
-         const DD = (0, kD.e)(JD.pack);
-         return null === DD ? null : (0, xD.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: DD,
-           alt: "",
-           draggable: !1
+     function mI(II, JI) {
+       var iI, pI;
+       const rI = null !== (iI = null === (pI = /^\/\/ ?(.*)$/m.exec(JI)) || void 0 === pI ? void 0 : pI[1]) && void 0 !== iI ? iI : "";
+       return {
+         name: II,
+         fileName: II,
+         detail: /^[^.]*\.?/.exec(rI)[0],
+         blob: () => new Blob([JI], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L100-L185` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L25-L26) · [Before (L100-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L100-L185)

```diff
-       let {
-         item: JD,
-         close: FD
-       } = DD;
-       const {
-         t: sD
-       } = (0, uD.I)(), {
-         userContext: UD
-       } = (0, rD.b)(), {
-         friends: xD
-       } = (0, LD.j)(), dD = (0, kD.useMemo)((() => (0, LD.f)(xD).slice(0, 5)), [xD]), [jD, tD] = (0, kD.useState)(""), [yD, hD] = (0, kD.useState)(null), [GD, SD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = async DD => {
-         const kD = DD.trim();
-         if ("" === kD || null !== yD) return;
-         hD(kD), SD(null);
-         const xD = await (0, cD.f)(UD, JD.id, kD);
-         if (hD(null), "gifted" === xD) return pD.h.showMessage({
- ... (70 more removed lines; see GitHub link above)
+       const JI = rI.indexOf(II.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === JI ? rI.length : JI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L197` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L29-L30) · [Before (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L197)

```diff
-     function bD(DD, JD, FD) {
-       if (null === DD.expiresAt) return JD("metaInventory:noExpiry");
-       if (DD.expiresAt <= FD) return JD("metaInventory:expired");
-       const kD = (0, VD.c)(Math.ceil((DD.expiresAt - FD) / 6e4));
-       return "blockPass" === DD.source ? JD("metaInventory:expiresWithSeason", {
-         time: kD
-       }) : JD("metaInventory:expiresIn", {
-         time: kD
-       })
+     function gI(II, JI) {
+       return II.name.localeCompare(JI.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L203-L228` → after: `L34-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L34-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L34-L76) · [Before (L203-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L203-L228)

```diff
-       let {
-         item: JD,
-         busy: FD,
-         onAct: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, uD.I)(), UD = () => {
-         kD(JD)
-       };
-       switch (JD.kind) {
-         case "xpBoost":
-           return (0, CD.jsx)(eD.q, {
-             className: "MetaInventoryItemAction",
-             disabled: FD,
-             onClick: UD,
- ... (10 more removed lines; see GitHub link above)
+       const JI = new Map,
+         iI = [];
+       for (const [pI, EI] of II) {
+         var rI;
+         const II = pI.indexOf("/");
+         if (-1 === II) {
+           pI.endsWith(".wgsl") && iI.push(mI(pI, EI));
+           continue
+         }
+         const gI = pI.slice(0, II),
+           wI = null !== (rI = JI.get(gI)) && void 0 !== rI ? rI : new Map;
+         wI.set(pI.slice(II + 1), EI), JI.set(gI, wI)
+       }
+       const wI = [...JI].map((II => {
+           let [JI, iI] = II;
+           return function(II, JI) {
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L231-L334` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L79) · [Before (L231-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L231-L334)

```diff
-     const KD = new Set;
- 
-     function ED(DD) {
-       let {
-         stack: JD,
-         busy: FD,
-         newIds: sD,
-         onAct: UD
-       } = DD;
-       const {
-         t: xD
-       } = (0, uD.I)(), [dD, pD] = (0, kD.useState)(!1), [zD] = JD.items, jD = JD.items.some((DD => sD.has(DD.id))), {
-         title: tD,
-         detail: yD
-       } = (0, ID.e)(zD, xD), hD = () => {
-         pD((DD => !DD))
- ... (88 more removed lines; see GitHub link above)
+     const MI = iI(43153);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L337-L483` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L82) · [Before (L337-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L337-L483)

```diff
-       const {
-         t: DD
-       } = (0, uD.I)(), JD = (0, tD.useNavigatePreserveSearch)(), FD = (0, sD.p)(), {
-         userContext: BD,
-         isUserContextUpdating: LD
-       } = (0, rD.b)(), fD = (0, cD.z)(BD), nD = (0, cD.p)(), [qD, ID] = (0, kD.useState)(!1);
-       (0, kD.useEffect)((() => {
-         xD.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), (0, TD.e)()
-       }), [FD.key]);
-       const VD = () => {
-         const DD = (0, tD.getPreviousLocation)();
-         null === DD || DD.startsWith("/play") ? JD((0, UD.k)({
-           name: BD.getPlayerName()
-         })) : JD(-1)
- ... (131 more removed lines; see GitHub link above)
+       return wI(new Map(MI.keys().filter((II => II.startsWith("./"))).sort().map((II => [II.slice(2), MI(II)]))))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L486` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L85) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L486)

```diff
-   9381: (DD, JD, FD) => {
+   9678: (II, JI, iI) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L488-L489` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L87) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L488-L489)

```diff
-       e: () => zD,
-       f: () => pD
+       d: () => mI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L491-L496` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L89-L95) · [Before (L491-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L491-L496)

```diff
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(1324),
-       xD = FD(1334),
-       dD = FD(1748),
-       uD = FD(5141);
+     const pI = Array.from({
+       length: 256
+     }, ((II, JI) => {
+       let iI = JI;
+       for (let pI = 0; pI < 8; pI++) iI = 1 & iI ? 3988292384 ^ iI >>> 1 : iI >>> 1;
+       return iI >>> 0
+     }));
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L498-L512` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L97-L100) · [Before (L498-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L498-L512)

```diff
-     function pD() {
-       const DD = (0, UD.h)();
-       if (function() {
-           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
-           return (0, kD.useEffect)((() => {
-             const DD = () => {
-               JD(dD.NotificationProvider.hasPopup())
-             };
-             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
-           }), []), DD
-         }()) return "other";
-       if (0 === DD.length) return null;
-       if ((0, xD.n)(DD)) return "hub";
-       const JD = (0, xD.y)(DD);
-       return JD === sD.n.SETTINGS ? "settings" : JD === sD.n.SEASON_PASS && (0, uD.A)() ? "blockPass" : "other"
+     function rI(II) {
+       let JI = 4294967295;
+       for (const iI of II) JI = pI[255 & (JI ^ iI)] ^ JI >>> 8;
+       return (4294967295 ^ JI) >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L515-L518` → after: `L103-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L103-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L103-L129) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L515-L518)

```diff
-     function zD() {
-       UD.d.close({
-         gameState: "landingPage"
-       })
+     function mI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const iI = new TextEncoder,
+         pI = {
+           time: (mI = JI).getHours() << 11 | mI.getMinutes() << 5 | Math.floor(mI.getSeconds() / 2),
+           date: Math.max(1980, mI.getFullYear()) - 1980 << 9 | mI.getMonth() + 1 << 5 | mI.getDate()
+         };
+       var mI;
+       const EI = [],
+         gI = [];
+       let wI = 0;
+       for (const eI of II) {
+         const II = iI.encode(eI.name),
+           JI = iI.encode(eI.text),
+           mI = rI(JI),
+           MI = new DataView(new ArrayBuffer(30));
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L521` → after: `L132-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L132-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L132-L182) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L521)

```diff
-   9387: (DD, JD, FD) => {
+   43153: (II, JI, iI) => {
+     var pI = {
+       "./bloxd-api.wgsl": 7802,
+       "./clouds/clouds.wgsl": 43156,
+       "./clouds/pack.json": 43164,
+       "./clouds/pack.wgsl": 43170,
+       "./crack/pack.json": 43179,
+       "./crack/pack.wgsl": 43181,
+       "./default/pack.json": 43189,
+       "./default/pack.wgsl": 7811,
+       "./dissolve/pack.json": 43194,
+       "./dissolve/pack.wgsl": 43200,
+       "./invert/pack.json": 43205,
+       "./invert/pack.wgsl": 43214,
+       "./preset_high/clouds.wgsl": 43221,
+       "./preset_high/common.wgsl": 43229,
+ ... (35 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L523-L530` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L184-L185) · [Before (L523-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L523-L530)

```diff
-       switch (DD.kind) {
-         case "giftVoucher":
-           return `voucher:${DD.pack}`;
-         case "xpBoost":
-           return `boost:${DD.multiplier}:${DD.minutes}`;
-         case "gameGold":
-           return `gold:${DD.currency}:${DD.amount}`
-       }
+       var JI = mI(II);
+       return iI(JI)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L534-L538` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L191) · [Before (L534-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L534-L538)

```diff
-       const JD = new Map;
-       for (const sD of DD) {
-         var FD;
-         const DD = kD(sD);
-         JD.set(DD, [...null !== (FD = JD.get(DD)) && void 0 !== FD ? FD : [], sD])
+       if (!iI.o(pI, II)) {
+         var JI = new Error("Cannot find module '" + II + "'");
+         throw JI.code = "MODULE_NOT_FOUND", JI
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L540-L549` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L193) · [Before (L540-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L540-L549)

```diff
-       return [...JD.entries()].map((DD => {
-         let [JD, FD] = DD;
-         return {
-           key: JD,
-           items: [...FD].sort(((DD, JD) => {
-             var FD, kD;
-             return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
-           }))
-         }
-       }))
+       return pI[II]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L551-L553` → after: `L195-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L195-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L195-L326) · [Before (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L551-L553)

```diff
-     FD.d(JD, {
-       c: () => sD
-     })
+     rI.keys = function() {
+       return Object.keys(pI)
+     }, rI.resolve = mI, II.exports = rI, rI.id = 43153
+   },
+   43156: II => {
+     II.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
+   },
+   43164: II => {
+     II.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
+   },
+   43170: II => {
+     II.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43179: II => {
+     II.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+ ... (116 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L555-L557` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/171.js#L328-L329) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/171.js#L555-L557)

```diff
-   9366: () => {},
-   9368: DD => {
-     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   43396: II => {
+     II.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L98` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L98)

```diff
-   9375: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       e: () => uD
-     });
-     var kD = FD(4801),
-       sD = FD(3940),
-       UD = FD(4975),
-       xD = FD(1349);
- 
-     function dD(DD) {
-       let {
-         item: JD
-       } = DD;
-       if ("giftVoucher" === JD.kind) {
-         const DD = (0, kD.e)(JD.pack);
- ... (79 more removed lines; see GitHub link above)
+   42045: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L107-L116` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L24) · [Before (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L107-L116)

```diff
-     var kD = FD(66),
-       sD = FD(1517),
-       UD = FD(1447),
-       xD = FD(105),
-       dD = FD(38343),
-       uD = FD(1385),
-       pD = FD(1862),
-       zD = FD(2204),
-       jD = FD(1788),
-       tD = FD(1349);
+     var pI = iI(1639),
+       rI = iI(1422),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(66),
+       wI = iI(2066),
+       MI = iI(5093),
+       uI = iI(1566),
+       xI = iI(4122),
+       kI = iI(2021),
+       eI = iI(5030),
+       PI = iI(4742),
+       DI = iI(5158),
+       LI = iI(1481),
+       XI = iI(1453);
+     const HI = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L121-L123` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L29-L31) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L121-L123)

```diff
-         onRenamed: FD,
-         passEscape: eD = !1,
-         autoFocus: yD = !1
+         eventName: iI,
+         inPlace: mI = !1,
+         children: hI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L127-L169` → after: `L35-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L35-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L35-L59) · [Before (L127-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L127-L169)

```diff
-       } = (0, UD.I)(), {
-         userContext: rD
-       } = (0, uD.b)(), [GD, BD] = (0, kD.useState)(null !== (JD = rD.getPlayerName()) && void 0 !== JD ? JD : ""), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(!1), qD = (0, kD.useRef)(null), ID = (0, kD.useRef)(FD);
-       ID.current = FD;
-       const cD = (0, kD.useRef)(!0);
- 
-       function CD(DD) {
-         DD !== GD && ((0, sD.t)(DD) ? (DD = (0, sD.w)(DD), SD(hD("homePage:nameCharacters"))) : SD(null), qD.current && (qD.current.value = DD), BD(DD))
-       }
-       return (0, kD.useEffect)((() => (cD.current = !0, () => {
-         cD.current = !1
-       })), []), (0, kD.useEffect)((() => {
-         var DD;
-         BD(null !== (DD = rD.getPlayerName()) && void 0 !== DD ? DD : "")
-       }), [rD]), (0, kD.useEffect)((() => {
-         var DD;
- ... (27 more removed lines; see GitHub link above)
+       } = (0, uI.D)(), yI = rI.f[iI], [cI, nI] = (0, gI.useState)((() => Date.now() >= yI.endsAt.getTime())), [CI, FI] = (0, gI.useState)("overall"), NI = function(II, JI) {
+         const {
+           userContext: iI,
+           isUserContextUpdating: pI
+         } = (0, LI.b)(), rI = `${II}:${JI}`, [mI, EI] = (0, gI.useState)({
+           requestKey: rI,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, gI.useEffect)((() => {
+           if (pI) return;
+           let mI, gI = !1;
+           const MI = async () => {
+             if ("visible" === document.visibilityState) try {
+               const pI = await wI.e.getGameEventLeaderboard(iI, {
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L171-L173` → after: `L61-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L61-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L61-L168) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L171-L173)

```diff
-             }), !xD.featureFlags.canChangeName && (0, tD.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, sD.d)(GD, !xD.featureFlags.canSeeRealPlayerNames)
+             } catch {
+               gI || EI((II => II.requestKey === rI && "loaded" === II.leaderboard.status ? II : {
+                 requestKey: rI,
+                 leaderboard: {
+                   status: "unavailable"
+                 }
+               }))
+             }
+             gI || (mI = setTimeout(MI, HI))
+           };
+           return MI(), () => {
+             gI = !0, clearTimeout(mI)
+           }
+         }), [II, JI, rI, iI, pI]), mI.requestKey === rI ? mI.leaderboard : {
+           status: "loading"
+         }
+ ... (92 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L175-L194` → after: `L170-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L170-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L170-L241) · [Before (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L175-L194)

```diff
-           }), (0, tD.jsx)(pD.h, {
-             className: "ChooseNameButton",
-             disabled: fD || GD === rD.getPlayerName(),
-             onClick: () => {
-               GD.length < sD.p ? SD(hD("homePage:changeNameMinLengthError", {
-                 length: sD.p
-               })) : GD.length > sD.l ? SD(hD("homePage:changeNameMaxLengthError", {
-                 length: sD.l
-               })) : (nD(!0), SD(null), (0, dD.h)(rD, GD).then((DD => {
-                 var JD;
-                 "changed" === DD.outcome && (null === (JD = ID.current) || void 0 === JD || JD.call(ID, DD.name));
-                 cD.current && (nD(!1), "taken" === DD.outcome ? SD(hD("homePage:nameTaken")) : "refused" === DD.outcome ? SD(DD.message) : "failed" === DD.outcome && SD(hD((0, dD.f)(DD.failure))))
-               })))
-             },
-             children: hD("general:choose")
-           })]
- ... (4 more removed lines; see GitHub link above)
+           }), (0, XI.jsxs)("div", {
+             className: "GameEventPanelLeaderboard",
+             children: [(0, XI.jsxs)("div", {
+               className: "GameEventPanelLeaderboardHeader",
+               children: [(0, XI.jsx)("h3", {
+                 className: "GameEventPanelLeaderboardTitle",
+                 children: KI(yI.leaderboard.titleKey)
+               }), (0, XI.jsx)(DI.c, {
+                 ariaLabel: KI("gameEvents:leaderboardScope"),
+                 options: rI.e.map((II => ({
+                   value: II,
+                   label: KI(`gameEvents:${II}Scope`)
+                 }))),
+                 value: CI,
+                 onChange: FI
+               })]
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L217` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L247-L248) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L217)

```diff
-         className: JD
+         event: JI,
+         progress: iI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L236` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L252-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L252-L290) · [Before (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L221-L236)

```diff
-       } = (0, kD.I)(), {
-         userContext: sD
-       } = (0, xD.b)();
-       return zD(sD) ? (0, pD.jsxs)(dD.S, {
-         onClick: () => {
-           (0, UD.h)(sD.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: sD.type
-         },
-         className: JD,
-         children: [(0, pD.jsx)(uD.e, {
-           name: "right-from-bracket"
-         }), FD("auth:signOut")]
-       }) : null
+       } = (0, uI.D)(), rI = null !== iI && JI.prizeGoals.some(((II, JI) => iI[JI] >= II.target));
+       let mI = 1 === JI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return rI && (mI = "gameEvents:prizeEarned"), (0, XI.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, XI.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: pI(mI)
+         }), (0, XI.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: JI.prizeGoals.map(((II, JI) => {
+             const rI = null === iI ? null : Math.min(iI[JI], II.target);
+             return (0, XI.jsxs)(gI.Fragment, {
+               children: [JI > 0 && (0, XI.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: pI("gameEvents:goalsOr")
+               }), (0, XI.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L239` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L293) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L239)

```diff
-   41702: (DD, JD, FD) => {
+   42041: (II, JI, iI) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L243-L271` → after: `L297-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L297-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L297-L308) · [Before (L243-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L243-L271)

```diff
-     var kD = FD(66),
-       sD = FD(1952),
-       UD = FD(748),
-       xD = FD(424),
-       dD = FD(2071),
-       uD = FD(1517),
-       pD = FD(1972),
-       zD = FD(1927),
-       jD = FD(5329);
-     const tD = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var eD = FD(1377),
-       yD = FD(2068),
-       hD = FD(1385),
- ... (13 more removed lines; see GitHub link above)
+     var pI = iI(1639),
+       rI = iI(453),
+       mI = iI(5288),
+       EI = iI(5222),
+       gI = iI(5307),
+       wI = iI(6590),
+       MI = iI(1566),
+       uI = iI(32),
+       xI = iI(2421),
+       kI = iI(1868),
+       eI = iI(2008),
+       PI = iI(1427),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L273-L328` → after: `L310-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L310-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L310-L324) · [Before (L273-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L273-L328)

```diff
-       TD = FD(1788),
-       iD = FD(1862),
-       mD = FD(1349);
- 
-     function KD(DD) {
-       let {
-         status: JD,
-         shownName: FD,
-         onRetry: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, GD.I)();
-       return (0, mD.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, mD.jsx)(TD.e, {
- ... (40 more removed lines; see GitHub link above)
+       LI = iI(2346),
+       XI = iI(66),
+       HI = iI(88),
+       qI = iI(3153),
+       hI = iI(128),
+       ZI = iI(2207),
+       KI = iI(1481),
+       yI = iI(6449),
+       cI = iI(7113),
+       nI = iI(4742),
+       CI = iI(2640),
+       FI = iI(6569),
+       NI = iI(42045),
+       AI = iI(4646),
+       VI = iI(1453);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L333` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L329-L330) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L333)

```diff
-         profile: FD
+         leaderboard: iI,
+         children: pI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L335-L375` → after: `L332-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L332-L337) · [Before (L335-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L335-L375)

```diff
-       const {
-         t: kD,
-         selectedLanguage: sD
-       } = (0, GD.I)();
-       let UD = kD("homePage:profileUnknown");
-       if (FD.lastOnline) {
-         const DD = (0, GD.s)(sD.code, "homePage:profileTimeAgo");
-         UD = kD("homePage:profileTimeAgo", {
-           time: (0, xD.hb)(DD, FD.lastOnline, Date.now())
-         })
-       }
-       let dD = kD("homePage:profileUnknown");
-       FD.accountCreatedAt && (dD = new Date(FD.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
- ... (25 more removed lines; see GitHub link above)
+       const rI = null === (JI = (0, AI.r)()) || void 0 === JI ? void 0 : JI.gameSide;
+       return void 0 === rI ? (0, VI.jsx)(VI.Fragment, {
+         children: pI
+       }) : (0, VI.jsx)(rI, {
+         leaderboard: iI,
+         children: pI
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L340-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L340-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L340-L344) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L378)

```diff
-     var aD = FD(6275);
+     var WI = iI(2114),
+       GI = iI(2176),
+       jI = iI(1408),
+       oI = iI(1278),
+       fI = iI(6557);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L382` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L348) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L382)

```diff
-         releasedGames: JD
+         gameNameWithVariation: JI
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L384-L494` → after: `L350-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L350-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L350-L360) · [Before (L384-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L384-L494)

```diff
-       const {
-         t: FD
-       } = (0, GD.I)();
-       return (0, mD.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, mD.jsx)("div", {
-           className: "PlayerProfileGamesTitle SmallTextBold",
-           children: FD("homePage:profileReleasedGames")
-         }), 0 === JD.length && (0, mD.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: FD("homePage:profileNoReleasedGames")
-         }), JD.length > 0 && (0, mD.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
-           children: JD.map((DD => (0, mD.jsx)(aD.h, {
-             source: {
-               type: "preview",
- ... (95 more removed lines; see GitHub link above)
+       const iI = (0, WI.x)(JI),
+         [pI, rI] = (0, XI.useState)(null);
+       if ((0, XI.useEffect)((() => {
+           if (!iI) return;
+           let II = !0;
+           return (0, GI.k)(iI).then((JI => {
+             II && rI(JI)
+           })).catch((II => {
+             console.error(`Failed to load the page copy for ${iI.name}`, II)
+           })), () => {
+             II = !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L496-L566` → after: `L362-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L362-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L362-L391) · [Before (L496-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L496-L566)

```diff
-         }), [HD, ND, rD]);
-         const WD = (0, kD.useCallback)(((DD, JD) => {
-             cD(null === DD ? null : {
-               refusal: DD,
-               day: JD
-             })
-           }), []),
-           [AD, DJ] = (0, kD.useState)(null),
-           JJ = null === ID || null === MD || ID.day !== MD && "dayChanged" !== ID.refusal || "inGame" === ID.refusal && null === HD ? null : ID.refusal,
-           FJ = (0, oD.w)(ZD),
-           {
-             weeks: kJ,
-             daysPlayed: sJ,
-             streak: UJ
-           } = (0, kD.useMemo)((() => {
-             const {
- ... (55 more removed lines; see GitHub link above)
+         }), [iI]), !iI || !pI || pI.name !== iI.name) return null;
+       const mI = (0, GI.g)(pI),
+         EI = new Set((0, jI.d)((0, oI.l)()).map((II => (0, WI.r)(II)))),
+         gI = pI.similarGames.filter((II => EI.has((0, WI.r)(II))));
+       return (0, VI.jsx)("div", {
+         className: "GamePageContent",
+         children: (0, VI.jsxs)("div", {
+           className: "GamePageContentColumns",
+           children: [(0, VI.jsxs)("section", {
+             className: "GamePageContentSection",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.whatIs
+             }), pI.whatIs.map((II => (0, VI.jsx)("p", {
+               children: II
+             }, II)))]
+           }), (0, VI.jsxs)("section", {
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L568-L598` → after: `L393-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L393-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L393-L416) · [Before (L568-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L568-L598)

```diff
-           }), !uD && (0, mD.jsxs)(mD.Fragment, {
-             children: [(0, mD.jsxs)("div", {
-               className: "PlayerProfilePlayGraphHeader",
-               children: [(0, mD.jsx)("div", {
-                 className: "PlayerProfilePlayGraphTitle SmallTextBold",
-                 children: 1 === sJ ? BD("homePage:profileDaysPlayedCountOne") : BD("homePage:profileDaysPlayedCount", {
-                   count: sJ.toLocaleString(LD.code)
-                 })
-               }), UJ > 0 && (0, mD.jsx)("div", {
-                 className: "PlayerProfilePlayGraphStreak SmallTextLight",
-                 children: BD("homePage:profileDaysPlayedStreak", {
-                   count: UJ.toLocaleString(LD.code)
-                 })
-               }), (null !== iD || null !== KD) && (0, mD.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphStreakActions",
-                 children: [null !== MD && null !== iD && (0, mD.jsx)(lD.e, {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, VI.jsxs)("aside", {
+             className: "GamePageContentSection",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.tips
+             }), (0, VI.jsx)("ul", {
+               children: pI.tips.map((II => (0, VI.jsx)("li", {
+                 children: II
+               }, II)))
+             })]
+           }), (0, VI.jsxs)("section", {
+             className: "GamePageContentSection GamePageContentFaq",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.faq
+             }), pI.faq.map((II => {
+               let {
+                 question: JI,
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L600-L606` → after: `L418-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L418-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L418-L430) · [Before (L600-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L600-L606)

```diff
-               }), (0, mD.jsxs)("div", {
-                 className: "PlayerProfilePlayGraphControls",
-                 children: [(0, mD.jsx)(gD.e, {
-                   options: xJ,
-                   value: null !== (UD = xJ.find((DD => DD.value === String(SD)))) && void 0 !== UD ? UD : xJ[0],
-                   onChange: DD => {
-                     qD(null), fD("last12Months" === DD.value ? "last12Months" : Number(DD.value))
+               }, JI)
+             }))]
+           }), gI.length > 0 && (0, VI.jsxs)("nav", {
+             className: "GamePageContentSection GamePageContentSimilarGamesSection",
+             children: [(0, VI.jsx)("h2", {
+               children: mI.similarGames
+             }), (0, VI.jsx)("ul", {
+               className: "GamePageContentSimilarGames",
+               children: gI.map((II => (0, VI.jsx)("li", {
+                 children: (0, VI.jsx)(fI.f, {
+                   source: {
+                     type: "game",
+                     gameNameWithVariation: II
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L608-L667` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L432-L437) · [Before (L608-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L608-L667)

```diff
-                   compact: !0,
-                   keyboard: !0
-                 }), null !== zD && (0, mD.jsx)(gD.e, {
-                   options: uJ,
-                   value: zD,
-                   label: BD("homePage:profileVisibility"),
-                   onChange: DD => {
-                     DD.value !== zD && jD(DD.value)
-                   },
-                   compact: !0,
-                   keyboard: !0
-                 })]
-               })]
-             }), (0, mD.jsx)("div", {
-               className: "PlayerProfilePlayGraphWeeks",
-               onPointerOver: pJ,
- ... (44 more removed lines; see GitHub link above)
+                   entrySource: "other",
+                   gameWidth: "100%",
+                   useLongRatio: !0
+                 })
+               }, II)))
+             })]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L670-L798` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L440) · [Before (L670-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L670-L798)

```diff
-       })),
-       AD = {
-         teamRaceChampion: {
-           nameKey: "homePage:profileTagTeamRaceChampion",
-           descriptionKey: "homePage:profileTagTeamRaceChampionDescription",
-           grantedBy: "event",
-           rarity: "legendary",
-           maxHolders: 10
-         },
-         teamRaceTop10: {
-           nameKey: "homePage:profileTagTeamRaceTop10",
-           descriptionKey: "homePage:profileTagTeamRaceTop10Description",
-           grantedBy: "event",
-           rarity: "epic",
-           maxHolders: 10
-         },
- ... (113 more removed lines; see GitHub link above)
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L800-L811` → after: `L442-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L442-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L442-L470) · [Before (L800-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L800-L811)

```diff
-     const zJ = {
-       sun: {
-         team: "homePage:profileTagDetailTeamSun",
-         won: "homePage:profileTagDetailTeamSunWon",
-         lost: "homePage:profileTagDetailTeamSunLost"
-       },
-       moon: {
-         team: "homePage:profileTagDetailTeamMoon",
-         won: "homePage:profileTagDetailTeamMoonWon",
-         lost: "homePage:profileTagDetailTeamMoonLost"
-       }
-     };
+     var tI = iI(2021),
+       SI = iI(1908),
+       TI = iI(114),
+       dI = iI(2066),
+       aI = iI(1488),
+       OI = iI(39209),
+       YI = iI(2293),
+       RI = iI(2089),
+       QI = iI(2083),
+       UI = iI(2200),
+       lI = iI(2037),
+       vI = iI(1857),
+       zI = iI(3120),
+       BI = iI(5030),
+       IJ = iI(805),
+       JJ = iI(792),
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L815-L817` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L474-L475) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L815-L817)

```diff
-         tag: JD,
-         holders: FD,
-         detail: kD
+         preview: JI,
+         isBroken: iI
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L819-L856` → after: `L477-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L477-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L477-L493) · [Before (L819-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L819-L856)

```diff
-       const {
-         t: sD
-       } = (0, GD.I)(), UD = uJ(), {
-         rarity: xD,
-         descriptionKey: dD
-       } = kJ(JD), uD = function(DD) {
-         const {
-           t: JD
-         } = (0, GD.I)();
-         if (!DD) return null;
-         const FD = [];
-         void 0 !== DD.place && FD.push(JD("homePage:profileTagDetailPlace", {
-           place: DD.place
-         }));
-         const kD = void 0 !== DD.team ? zJ[DD.team] : void 0;
-         return kD && (FD.push(JD(kD.team)), void 0 !== DD.teamWon && FD.push(JD(DD.teamWon ? kD.won : kD.lost))), FD.length > 0 ? FD.join(" \xb7 ") : null
- ... (22 more removed lines; see GitHub link above)
+       const pI = null === JI ? null : (0, EI.e)(JI, "small"),
+         rI = (0, mI.c)(null !== pI && void 0 !== pI ? pI : EI.o);
+       return null === JI ? (0, VI.jsx)("div", {
+         className: DI()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: iI
+         }),
+         children: (0, VI.jsx)(SI.d, {
+           name: iI ? "triangle-exclamation" : "star"
+         })
+       }) : (0, VI.jsx)("div", {
+         className: DI()("FeaturedGamesPopupSlotThumbnail", wI.g),
+         style: (0, wI.e)(rI),
+         role: "img",
+         "aria-label": JI.name,
+         children: (0, VI.jsx)(wI.d, {
+           image: rI
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L872-L873` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L499-L500) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L872-L873)

```diff
-         privacy: JD,
-         setVisibility: FD
+         schematicId: JI,
+         gameName: iI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L876-L880` → after: `L503-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L503-L522) · [Before (L876-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L876-L880)

```diff
-         t: sD
-       } = (0, GD.I)(), UD = (0, yJ.e)(JD), xD = (0, kD.useMemo)((() => eJ.map((DD => ({
-         value: DD,
-         label: sD(XD[DD])
-       })))), [sD]);
+         userContext: pI
+       } = (0, KI.b)(), mI = (0, eJ.b)(), [EI, gI] = (0, XI.useState)(null), [wI, MI] = (0, XI.useState)(null), [uI, xI] = (0, XI.useState)(!1), kI = (0, XI.useCallback)((() => {
+         MI(null), dI.e.getFeaturedGames(pI).then((II => {
+           mI.current && gI(II.slots)
+         })).catch((II => {
+           console.error("Failed to get featured games", II), mI.current && MI("Failed to load featured games")
+         }))
+       }), [pI, mI]);
+       (0, XI.useEffect)((() => {
+         kI()
+       }), [kI]);
+       const PI = (II, JI) => {
+         uI || (xI(!0), dI.e.setFeaturedGame(pI, II, JI).then((() => {
+           mI.current && kI()
+         })).catch((II => {
+           console.error("Failed to set featured game", II), mI.current && MI("Failed to update the featured slot")
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L882-L903` → after: `L524-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L524-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L524-L602) · [Before (L882-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L882-L903)

```diff
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, mD.jsx)(rJ.c, {
-           children: sD("homePage:profilePrivacy")
-         }), (0, mD.jsx)("div", {
-           className: "PlayerProfilePrivacySections",
-           children: tJ.map((DD => {
-             var JD;
-             return (0, mD.jsxs)("div", {
-               className: "PlayerProfilePrivacySection",
-               children: [(0, mD.jsx)("div", {
-                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-                 children: sD(GJ[DD])
-               }), (0, mD.jsx)(hJ.c, {
-                 options: xD,
-                 value: null !== (JD = null === UD || void 0 === UD ? void 0 : UD[DD]) && void 0 !== JD ? JD : null,
-                 onChange: JD => {
- ... (6 more removed lines; see GitHub link above)
+         className: "FeaturedGamesPopupBody",
+         children: [(0, VI.jsx)(PJ.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !EI && !wI && (0, VI.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, VI.jsx)(tI.d, {})
+         }), wI && (0, VI.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: wI
+         }), EI && (0, VI.jsxs)(VI.Fragment, {
+           children: [(0, VI.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: EI.map((II => {
+               const iI = II.schematicId === JI,
+ ... (63 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L910-L911` → after: `L615-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L615-L618) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L910-L911)

```diff
-         privacy: JD,
-         setVisibility: FD
+         customLobbies: JI,
+         favouriteLobbies: iI,
+         toggleLikeLobby: pI,
+         showReport: rI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L913-L959` → after: `L620-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L620-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L620-L635) · [Before (L913-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L913-L959)

```diff
-       const {
-         t: sD
-       } = (0, GD.I)(), UD = (0, kD.useMemo)((() => new yJ.c), []);
-       (0, kD.useEffect)((() => {
-         UD.set(JD)
-       }), [UD, JD]);
-       const xD = (0, kD.useRef)(FD);
-       xD.current = FD;
-       const dD = (0, kD.useRef)(null);
-       return (0, kD.useEffect)((() => () => {
-         var DD;
-         null === (DD = dD.current) || void 0 === DD || DD.tearDownNotification()
-       }), []), (0, mD.jsxs)(ED.e, {
-         as: "button",
-         level: 3,
-         surface: "control",
- ... (31 more removed lines; see GitHub link above)
+       const [mI, EI] = (0, XI.useState)(ZJ);
+       return (0, XI.useEffect)((() => {
+         if (mI >= JI.length) return;
+         let II = !0;
+         return (0, hJ.i)().then((() => {
+           II && EI(mI + KJ)
+         })), () => {
+           II = !1
+         }
+       }), [mI, JI.length]), (0, VI.jsx)(VI.Fragment, {
+         children: JI.slice(0, mI).map((II => (0, VI.jsx)(qJ.g, {
+           customLobby: II,
+           favouriteLobbies: iI,
+           toggleLikeLobby: pI,
+           showReport: rI
+         }, II.name)))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L962-L968` → after: `L638-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L638-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L638-L647) · [Before (L962-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L962-L968)

```diff
-     FD(9366);
-     var SJ = FD(6440),
-       fJ = FD(9375),
-       nJ = FD(9387),
-       qJ = FD(7320),
-       IJ = FD(5141);
-     const cJ = 6;
+     var cJ = iI(7146),
+       nJ = iI(7164),
+       CJ = iI(7128),
+       FJ = iI(6625),
+       NJ = iI(7319),
+       AJ = iI(3144),
+       VJ = iI(2243);
+     var bJ = iI(12630);
+     var WJ = iI(38380);
+     const GJ = (0, uJ.c)() ? (0, XI.lazy)((() => Promise.all([iI.e(271), iI.e(315), iI.e(269), iI.e(321), iI.e(301)]).then((() => iI(56049))))) : null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L972-L1012` → after: `L651-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L651-L657) · [Before (L972-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L972-L1012)

```diff
-         t: DD
-       } = (0, GD.I)(), {
-         userContext: JD
-       } = (0, hD.b)(), FD = (0, IJ.z)(JD);
-       if (null === FD || 0 === FD.items.length) return null;
-       const kD = (0, nJ.c)(FD.items),
-         sD = function(DD) {
-           return DD.items.filter((DD => DD.isNew)).length
-         }(FD) > 0;
-       return (0, mD.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, mD.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, mD.jsx)(SJ.b, {}), DD("metaInventory:title")]
-         }), (0, mD.jsxs)(nD.LinkPreserveSearch, {
-           className: "MetaInventoryProfileRowLink",
- ... (25 more removed lines; see GitHub link above)
+         gameNameWithVariation: II
+       } = (0, RI.A)();
+       if ((0, XI.useEffect)(FJ.m, []), II && (0, IJ.u)(II)) return (0, VI.jsx)(oJ, {
+         urlId: II
+       }, II);
+       const JI = II && (0, JJ.k)(II) ? II : "firstParty";
+       return (0, VI.jsx)(sJ, {}, JI)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1094-L1098` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L662) · [Before (L1094-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1094-L1098)

```diff
-         profile: JD,
-         isEditing: FD,
-         onEdit: kD,
-         onClose: sD,
-         onRenamed: UD
+         urlId: JI
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1102-L1125` → after: `L666-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L666-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L666-L697) · [Before (L1102-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1102-L1125)

```diff
-       } = (0, GD.I)();
-       return FD ? (0, mD.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, mD.jsx)(MJ.d, {
-           onRenamed: UD,
-           passEscape: !0,
-           autoFocus: !0
-         }), (0, mD.jsx)(iD.X, {
-           className: "PlayerProfileNameEditorCancel",
-           onClick: sD,
-           children: xD("general:cancel")
-         })]
-       }) : (0, mD.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileName PlayerProfileOwnName FullyFancyText",
-         title: xD("playerProfile:changeName"),
- ... (8 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), {
+         userContext: pI,
+         isUserContextUpdating: rI
+       } = (0, KI.b)(), mI = (0, XI.useMemo)((() => (0, YI.e)(JI)), [JI]);
+       (0, XI.useMemo)((() => {
+         if (null === mI) return;
+         const II = aI.userContextManager.peekCurrentUserContext();
+         (null !== II ? dI.e.getGame(II, mI.schematicId) : aI.userContextManager.getCurrentUserContext().then((II => dI.e.getGame(II, mI.schematicId)))).catch((II => {
+           null === (0, dI.k)(II) && console.error(`Failed to get the custom game ${mI.schematicId}`, II), (0, YI.d)(JI)
+         }))
+       }), [mI, JI]);
+       const [EI, gI] = (0, XI.useState)(null), wI = (0, OI.c)();
+       (0, XI.useEffect)((() => {
+         if (null !== mI || rI) return;
+         let II = !0;
+         return dI.e.getGameByUrlId(pI, JI).then((pI => {
+ ... (16 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1130-L1153` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L700-L701) · [Before (L1130-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1130-L1153)

```diff
-     function HJ(DD) {
-       let {
-         previewRef: JD,
-         onClosed: FD
-       } = DD;
-       const {
-         t: sD
-       } = (0, GD.I)(), {
-         userContext: UD
-       } = (0, hD.b)(), xD = (0, bJ.g)(), dD = (0, kD.useRef)(!1);
-       return (0, kD.useEffect)((() => {
-         var DD;
-         !xD && dD.current && (dD.current = !1, null !== (DD = JD.current) && void 0 !== DD && DD.isReady() && JD.current.setAllCosmetics(UD.getPlayerCosmetics()), (0, RJ.e)().then((DD => {
-           DD && FD()
-         })))
-       }), [xD]), (0, mD.jsxs)(iD.h, {
- ... (8 more removed lines; see GitHub link above)
+     function fJ(II, JI) {
+       (0, QI.navigateToHomePage)(), (0, bJ.f)(II, JI)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1161` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L707-L708) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1161)

```diff
-         mode: JD
+         gameNameWithVariation: jI,
+         knownCustomGame: oI = null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1165-L1255` → after: `L712-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L712-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L712-L736) · [Before (L1165-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1165-L1255)

```diff
-       } = (0, GD.I)(), [sD, UD] = (0, kD.useState)(!1);
-       return "prominent" === JD ? (0, mD.jsxs)(ED.e, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, mD.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, mD.jsx)(TD.e, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), FD("socialBar:logInToSaveProgress")]
-         }), (0, mD.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: FD("savePrompt:popupBodyNoMinutes")
-         }), (0, mD.jsx)(gJ.c, {
- ... (75 more removed lines; see GitHub link above)
+       } = (0, MI.D)();
+       (0, wJ.i)();
+       const tI = (0, wJ.m)(),
+         {
+           userContext: aI,
+           isUserContextUpdating: OI
+         } = (0, KI.b)(),
+         YI = (0, CJ.d)(),
+         lI = (0, QI.useNavigatePreserveSearch)(),
+         IJ = (0, RI.A)(),
+         uJ = (0, XI.useMemo)((() => jI ? {
+           gameNameWithVariation: jI
+         } : IJ), [jI, IJ]),
+         eJ = (0, mJ.p)(uJ),
+         PJ = (0, XI.useMemo)((() => {
+           const II = (0, WJ.o)(eJ.gameNameWithVariation);
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1257-L1261` → after: `L738-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L738-L761) · [Before (L1257-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1257-L1261)

```diff
-       }), [YD.key]);
-       const sJ = () => {
-         const DD = (0, nD.getPreviousLocation)();
-         null === DD || DD.startsWith("/play") ? (0, nD.navigateToHomePage)() : VD(-1)
-       };
+       }), [PJ.gameNameWithVariation, eJ.gameNameWithVariation, lI]);
+       const DJ = (0, AJ.j)({
+         kind: "play",
+         gameNameWithVariation: PJ.gameNameWithVariation,
+         lobbyName: null
+       });
+       var hJ;
+       hJ = eJ.gameNameWithVariation, (0, XI.useEffect)((() => (VJ.d.setViewingGame(hJ), () => {
+         VJ.d.setViewingGame(null)
+       })), [hJ]);
+       const [ZJ, KJ] = (0, XI.useState)(""), FJ = XI.useRef(null), [bJ, jJ] = (0, XI.useState)(), oJ = (0, JJ.k)(PJ.gameNameWithVariation), sJ = (0, XI.useMemo)((() => oJ ? null : (0, WJ.i)(PJ.gameNameWithVariation, tI, fI)), [oJ, PJ.gameNameWithVariation, tI, fI]), [SJ, TJ] = (0 … [truncated]
+         keepPrevious: !0,
+         decode: !0
+       }), {
+         recentlyPlayedPublicLobbies: lJ,
+         recentlyPlayedCustomLobbies: vJ
+ ... (8 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1263-L1282` → after: `L763-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L763-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L763-L771) · [Before (L1263-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1263-L1282)

```diff
-         var DD;
-         if (vD) return;
-         if (!MD) return void JJ({
-           status: "notFound",
-           playerKey: aD
-         });
-         const JD = "urlId" in MD && (null === (DD = lD.current) || void 0 === DD ? void 0 : DD.urlId) === MD.urlId && QD.current === gD;
-         if (JD && XD.current) return;
-         const FD = JD ? null : cD.e.peek(gD, MD);
-         let kD = !1;
-         const sD = DD => "loaded" === DD.status && (DD.playerKey === aD || "urlId" in MD && DD.profile.urlId === MD.urlId);
-         return FD ? (QD.current = gD, XD.current = !1, JJ({
-           status: "loaded",
-           profile: FD,
-           playerKey: aD
-         }), cD.e.invalidate(MD)) : JJ((DD => sD(DD) ? DD : {
- ... (4 more removed lines; see GitHub link above)
+         null === gJ.d.get("gameEntrySource") && (0, gJ.k)("gameInformationPageDirect")
+       }), []);
+       const Mi = (0, XI.useRef)(null);
+       (0, XI.useEffect)((() => {
+         const II = II => {
+             Mi.current = II.target instanceof Element ? II.target.closest("a, button") : null
+           },
+           JI = II => {
+             "Tab" === II.key && (Mi.current = null)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1284-L1294` → after: `L773-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L773-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L773-L802) · [Before (L1284-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1284-L1294)

```diff
-           try {
-             return {
-               status: "loaded",
-               profile: await zD.b.getPlayerProfile(DD, JD, tD)
-             }
-           } catch (FD) {
-             return (0, jD.d)(FD) ? {
-               status: "notFound"
-             } : (console.error("Failed to load user profile", FD), {
-               status: "failed"
-             })
+         return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", JI, !0), () => {
+           document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", JI, !0)
+         }
+       }), []), (0, yI.d)("Enter", (II => {
+         const JI = II.target instanceof Element ? II.target : null;
+         if (II.defaultPrevented || null !== JI && void 0 !== JI && JI.closest("input, textarea, select")) return;
+         const iI = null === JI || void 0 === JI ? void 0 : JI.closest("a, button");
+         iI && iI !== Mi.current || (II.preventDefault(), Zi())
+       })), (0, cI.b)((() => {
+         (0, AI.d)() ? (0, QI.navigateBackOr)(QI.navigateToHomePage) : (0, QI.navigateToHomePage)()
+       }));
+       const ui = lJ.length > 0 || vJ.length > 0,
+         xi = lJ[0],
+         ki = DJ.asksLeader || !RJ.useRejoinLastLobbyButton || 0 === lJ.length,
+         ei = oJ && null === RJ.ownerSocialPreviewWithoutLocation,
+         Pi = aI.getPlayerName() === (null === bJ || void 0 === bJ || null === (JI = bJ.owner) || void 0 === JI ? void 0 : JI.name),
+ ... (14 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1296-L1297` → after: `L804-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L804-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L804-L841) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1296-L1297)

```diff
-         }(gD, MD).then((DD => {
-           kD || ("loaded" === DD.status && (QD.current = gD, XD.current = !0), JJ((JD => "failed" === DD.status && sD(JD) ? JD : {
+         }(ZJ, xi, !ki, fI),
+         Hi = (0, VI.jsx)(kI.g, {
+           tooltipInner: (0, VI.jsx)("div", {
+             children: fI("homePage:quickPlayInfo")
+           }),
+           hoverOnly: !0,
+           children: (0, VI.jsx)(Li, {
+             className: "GameInformationButton",
+             padDefaultFocus: ki,
+             disabled: DJ.requested,
+             onClick: () => {
+               Zi()
+             },
+             children: (0, VI.jsxs)("div", {
+               className: "GameInformationButtonInner",
+               children: [ki && !DJ.requested && (0, VI.jsxs)(VI.Fragment, {
+ ... (22 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1299` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L843) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1299)

```diff
-             playerKey: aD
+             isFavourite: iI.includes(JI)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1302` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L848) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1302)

```diff
-           kD = !0
+           II = !1
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1304-L1319` → after: `L850-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L850-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L850-L889) · [Before (L1304-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1304-L1319)

```diff
-       }), [vD, aD, gD, FJ]);
-       const UJ = "loading" === DJ.status || DJ.playerKey === aD || "loaded" === DJ.status && !!MD && "urlId" in MD && DJ.profile.urlId === MD.urlId ? DJ : {
-           status: "loading"
-         },
-         xJ = "loaded" === UJ.status ? UJ.profile : null,
-         dJ = "loading" === UJ.status ? null : function(DD) {
-           if ("loaded" === DD.status) {
-             const {
-               profile: JD
-             } = DD;
-             return (0, pD.P)({
-               urlId: JD.urlId,
-               name: JD.player.name,
-               ranks: JD.player.ranks,
-               socialLinks: JD.socialLinks
-             })
+       }), [oJ, OI, PJ.gameNameWithVariation, wi, aI]), (0, XI.useEffect)((() => {
+         null !== dJ && fJ(fI, dJ.ownGame)
+       }), [dJ, fI]);
+       const qi = !oJ && null === sJ;
+ 
+       function Zi(II) {
+         (0, AJ.g)(PJ.gameNameWithVariation, null !== II && void 0 !== II ? II : null, "game_page", void 0 !== II) || function(II) {
+           (0, NJ.e)();
+           const JI = void 0 === II ? (0, EJ.f)() : null;
+           lI(null !== JI && void 0 !== JI ? JI : (0, hI.d)(PJ.gameNameWithVariation, II))
+         }(II)
+       }(0, XI.useEffect)((() => {
+         qi && (0, QI.navigateToHomePage)()
+       }), [qi]), (0, XI.useEffect)((() => {
+         if (!1 === RJ.canCreateCustomLobbies) return;
+         let II = !0;
+ ... (24 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1350-L1489` → after: `L892-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L892-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L892-L909) · [Before (L1350-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1350-L1489)

```diff
-         hJ = (0, kD.useMemo)((() => function(DD) {
-           return null !== DD && void 0 !== DD && DD.privacy ? DD.privacy : void 0 === (null === DD || void 0 === DD ? void 0 : DD.playDaysVisibility) ? null : {
-             playDays: DD.playDaysVisibility
-           }
-         }(xJ)), [xJ]),
-         {
-           privacy: rJ,
-           setVisibility: GJ
-         } = ZJ(gD, null !== (DD = null === xJ || void 0 === xJ ? void 0 : xJ.player.name) && void 0 !== DD ? DD : null, hJ, yJ),
-         BJ = (0, kD.useCallback)((DD => {
-           GJ("playDays", DD)
-         }), [GJ]),
-         SJ = function(DD) {
-           const {
-             userContext: JD,
-             isUserContextUpdating: FD
- ... (124 more removed lines; see GitHub link above)
+         yi = (null === bJ || void 0 === bJ ? void 0 : bJ.schematicId) === (0, JJ.y)(eJ.gameNameWithVariation) ? bJ : null,
+         ci = yi && (0, WI.B)(eJ.gameNameWithVariation, (II => fI(II)), yi);
+       (0, UI.g)(yi && (0, WI.t)(eJ.gameNameWithVariation, yi));
+       const ni = TI.featureFlags.canUseCustomLobbies && !0 === RJ.canCreateCustomLobbies;
+       (0, XI.useEffect)((() => {
+         ni && (0, zI.l)()
+       }), [ni]);
+       const Ci = (0, VI.jsx)("div", {
+         className: "GameInformationPageContentAnchor",
+         children: (0, VI.jsx)(sI, {
+           gameNameWithVariation: PJ.gameNameWithVariation
+         })
+       });
+       return (0, VI.jsx)(VI.Fragment, {
+         children: (0, VI.jsxs)("article", {
+           className: DI()("GameInformation", {
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1491-L1515` → after: `L911-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L911-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L911-L1224) · [Before (L1491-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1491-L1515)

```diff
-           children: [(0, mD.jsxs)("div", {
-             className: "PlayerProfileLeft",
-             children: [jJ && (0, mD.jsx)(NJ, {
-               profile: xJ,
-               isEditing: fJ,
-               onEdit: () => {
-                 nJ(xJ)
-               },
-               onClose: qJ,
-               onRenamed: IJ
-             }), !jJ && (0, mD.jsx)("div", {
-               className: "PlayerProfileName FullyFancyText",
-               children: (0, mD.jsx)(rD.d, {
-                 text: (0, BD.s)(xJ.player.ranks, xJ.player.name, xJ.player.nameColour),
-                 friendBadgeFor: tJ ? xJ.player.name : void 0
-               })
- ... (9 more removed lines; see GitHub link above)
+           children: [ci && (0, VI.jsx)(ZI.d, {
+             meta: ci
+           }), (0, VI.jsx)(HJ.c, {
+             inPage: !0
+           }), (0, VI.jsxs)("div", {
+             className: "GameInformationInner",
+             children: [(0, VI.jsxs)("div", {
+               className: "GameInformationTop",
+               children: [(0, VI.jsxs)("div", {
+                 className: "GameInformationTopBackgroundContainer",
+                 children: [(0, VI.jsx)("div", {
+                   className: "GameInformationTopBackgroundColor"
+                 }), (0, VI.jsx)("div", {
+                   className: DI()("GameInformationTopBackgroundImage", wI.g),
+                   style: (0, wI.e)(UJ),
+                   children: (0, VI.jsx)(wI.d, {
+ ... (298 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1569-L1570` → after: `L1308-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1308-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1308-L1346) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1569-L1570)

```diff
-           })]
-         })]
+           }), !ni && Ci]
+         })
+       })
+     }
+ 
+     function tJ(II) {
+       let {
+         variation: JI,
+         isSelected: iI,
+         children: rI
+       } = II;
+       const MI = MJ.d[JI],
+         xI = (0, EI.k)(JI, (0, EI.m)(MI)),
+         kI = (0, mI.c)(xI),
+         eI = (0, gI.f)([(0, EI.g)(JI, (0, EI.d)(MI))]);
+       return (0, VI.jsxs)(pI.d, {
+ ... (23 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1574` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1350) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1574)

```diff
-   38400: (DD, JD, FD) => {
+   9689: (II, JI, iI) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1578` → after: `L1354-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1354-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1354-L1362) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1578)

```diff
-     var kD = FD(1319),
+     var pI = iI(66),
+       rI = iI(2008),
+       mI = iI(2066),
+       EI = iI(3028),
+       gI = iI(1481),
+       wI = iI(2021),
+       MI = iI(1868),
+       uI = iI(1908),
+       xI = iI(1427),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1580-L1615` → after: `L1364-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1364-L1365) · [Before (L1580-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1580-L1615)

```diff
-       UD = FD(6841),
-       xD = FD(1447),
-       dD = FD(1788),
-       uD = FD(1862),
-       pD = FD(1927),
-       zD = FD(1748),
-       jD = FD(4292),
-       tD = FD(1530),
-       eD = FD(1349);
-     const yD = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
- ... (20 more removed lines; see GitHub link above)
+       eI = iI(9680),
+       PI = iI(1453);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1619` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1369-L1370) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1619)

```diff
-         platform: JD
+         info: JI,
+         className: iI
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1621-L1630` → after: `L1372-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1372-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1372-L1407) · [Before (L1621-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1621-L1630)

```diff
-       const FD = "youtube" === JD;
-       return (0, eD.jsxs)("span", {
-         className: sD()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: FD
-         }),
-         children: [FD && (0, eD.jsx)(jD.c, {
-           variant: "white"
-         }), !FD && (0, eD.jsx)(dD.e, {
-           name: yD[JD].icon,
-           kit: "brands"
+       const {
+         statusText: pI,
+         rowText: rI
+       } = (0, eI.e)();
+       return (0, PI.jsxs)("div", {
+         className: kI()("GameApprovalInfoDetails", iI),
+         children: [(0, PI.jsxs)("div", {
+           className: kI()("GameApprovalInfoSummary", JI.overallPassed ? "Passed" : "Failed"),
+           children: [(0, PI.jsx)(uI.d, {
+             name: JI.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, PI.jsx)("span", {
+             children: pI(JI.status)
+           })]
+         }), JI.rows.length > 0 && (0, PI.jsx)("div", {
+           className: "GameApprovalInfoRows",
+           children: JI.rows.map((II => {
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1637-L1641` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1428-L1430) · [Before (L1637-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1637-L1641)

```diff
-         platform: JD,
-         link: FD,
-         editable: kD,
-         userContext: sD,
-         onLinksUpdated: jD
+         schematicId: JI,
+         canOverride: iI,
+         onApprovalChanged: xI
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1645-L1672` → after: `L1434-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1434-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1434-L1440) · [Before (L1645-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1645-L1672)

```diff
-       } = (0, xD.I)(), GD = yD[JD];
-       if (!FD && !kD) return null;
- 
-       function BD() {
-         var DD;
-         if (!sD || !jD) return;
-         zD.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: GD.name
-             }
-           },
-           prefixText: UD.w[JD],
-           placeholderText: "playBloxd",
-           initialValue: null !== (DD = null === FD || void 0 === FD ? void 0 : FD.handle) && void 0 !== DD ? DD : "",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, LI.D)(), {
+         userContext: eI
+       } = (0, gI.b)(), XI = (0, EI.b)(), [qI, hI] = (0, pI.useState)(null), [ZI, KI] = (0, pI.useState)(null), [yI, cI] = (0, pI.useState)(!1), nI = (0, pI.useCallback)((() => {
+         KI(null), mI.e.getGameApprovalInfo(eI, JI).then((II => {
+           XI.current && hI(II)
+         })).catch((II => {
+           console.error("Failed to get game approval info", II), XI.current && KI(kI("studio:approvalLoadFailed"))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1674-L1696` → after: `L1442-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1442-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1442-L1512) · [Before (L1674-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1674-L1696)

```diff
-       }
-       if (FD) {
-         const DD = `@${FD.handle}`;
-         return (0, eD.jsxs)(tD.e, {
-           as: "a",
-           level: 3,
-           interactive: !0,
-           className: "PlayerProfileSocialLink",
-           style: {
-             "--boxBackground": GD.color
-           },
-           href: FD.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, eD.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
- ... (7 more removed lines; see GitHub link above)
+       }), [eI, JI, XI, kI]);
+       (0, pI.useEffect)((() => {
+         nI()
+       }), [nI]);
+       const CI = II => {
+         yI || (cI(!0), mI.e.setGameApproval(eI, JI, II).then((() => {
+           null === xI || void 0 === xI || xI(), XI.current && nI()
+         })).catch((II => {
+           console.error("Failed to set game approval", II)
+         })).finally((() => {
+           XI.current && cI(!1)
+         })))
+       };
+       return (0, PI.jsxs)("div", {
+         className: "ApprovalInfoPopupBody",
+         children: [(0, PI.jsx)(HI.b, {
+ ... (55 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1781` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1520) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1781)

```diff
-   38963: (DD, JD, FD) => {
+   9680: (II, JI, iI) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1783` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1522) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1783)

```diff
-       c: () => dD,
+       b: () => gI,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1786-L1830` → after: `L1525-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1525-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1525-L1533) · [Before (L1786-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1786-L1830)

```diff
-     var kD = FD(2711),
-       sD = FD(1927);
-     const UD = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(DD, JD) {
-         DD !== this.userContext && this.sendHeld(), this.userContext = DD;
-         for (const [kD, sD] of JD) this.pending.set(kD, sD);
-         if (null !== this.timer) return;
-         const FD = this.lastSentAt + 1100 - Date.now();
-         FD <= 0 ? this.send(DD) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), FD), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (29 more removed lines; see GitHub link above)
+     var pI = iI(468),
+       rI = iI(1566);
+     const mI = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1834` → after: `L1537-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1537-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1537-L1595) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1834)

```diff
-       return UD.whenSaved()
+       const {
+         t: II,
+         selectedLanguage: JI
+       } = (0, rI.D)();
+       return {
+         statusText: JI => II(mI[JI]),
+         rowText: iI => {
+           const mI = (II, iI) => (0, pI.hb)((0, rI.m)(JI.code, II), 0, iI),
+             EI = (JI, iI) => null === iI ? JI : II("studio:approvalWithMinDays", {
+               value: JI,
+               days: iI
+             });
+           switch (iI.kind) {
+             case "ownerAccountAge": {
+               const JI = iI.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+ ... (43 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1837-L1844` → after: `L1598-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1598-L1599) · [Before (L1837-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1837-L1844)

```diff
-     function dD(DD, JD) {
-       for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
-       if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
-       else
-         for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
-           BD: FD,
-           LD: sD
-         })
+     function gI(II) {
+       return null === II.manualOverride && II.rows.some((II => "reportHold" === II.kind && !II.passed))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1847` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1602) · [Before (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1847)

```diff
-   41707: (DD, JD, FD) => {
+   39209: (II, JI, iI) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1849-L1850` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1604) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1849-L1850)

```diff
-       c: () => sD,
-       e: () => UD
+       c: () => mI
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1852-L1860` → after: `L1606-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1606-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1606-L1616) · [Before (L1852-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1852-L1860)

```diff
-     var kD = FD(66);
-     class sD {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(DD) {
-         if (DD !== this.value) {
-           this.value = DD;
-           for (const DD of this.listeners) DD()
+     var pI = iI(66),
+       rI = iI(6468);
+ 
+     function mI() {
+       const [II, JI] = (0, pI.useState)(!1);
+       return (0, pI.useLayoutEffect)((() => {
+         let II = !0;
+         return (0, rI.i)().then((() => {
+           II && JI(!0)
+         })), () => {
+           II = !1
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1863-L1866` → after: `L1682-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1682-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1682-L1701) · [Before (L1863-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1863-L1866)

```diff
-       claim(DD) {
-         return this.set(DD), () => {
-           this.value === DD && this.set(null)
-         }
+     }
+ 
+     function XI(II, JI) {
+       const iI = uI.h[II.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, xI.e)(II, "large"),
+         badges: [],
+         category: II.gameCategory,
+         title: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.title) ? JI(iI.title) : II.name,
+         variationTitle: null,
+         description: void 0 !== (null === iI || void 0 === iI ? void 0 : iI.description) ? JI(iI.description) : II.description,
+         ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
+         ccu: II.ccu,
+         favourites: II.favourites,
+         isFavourite: null,
+ ... (4 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1868-L1869` → after: `L1703-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1703-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1703-L1721) · [Before (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1868-L1869)

```diff
-       get() {
-         return this.value
+     }
+ 
+     function HI(II, JI, iI, mI) {
+       var EI;
+       const gI = II => {
+           const iI = (0, pI.y)(II),
+             rI = JI.find((JI => "custom" === JI.type ? JI.schematicId === iI : JI.gameNameWithVariation === II));
+           return rI ? [...rI.recentLobbies] : []
+         },
+         wI = (0, eI.getRecentGameNameWithVariationLobbiesKey)(II),
+         MI = null !== (EI = kI.g.getItem(wI)) && void 0 !== EI ? EI : [],
+         uI = [...gI(II), ...MI],
+         xI = [];
+       for (const pI of uI)(0, rI.w)(pI) && !xI.includes(pI) && xI.push(pI);
+       let PI = uI;
+       if (iI) {
+ ... (3 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1871-L1874` → after: `L1723-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1723-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1723-L1728) · [Before (L1871-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1871-L1874)

```diff
-       subscribe(DD) {
-         return this.listeners.add(DD), () => {
-           this.listeners.delete(DD)
-         }
+       const DI = [],
+         LI = !1 === mI ? [] : PI;
+       for (const pI of LI)(0, rI.w)(pI) || DI.includes(pI) || DI.push(pI);
+       return {
+         recentlyPlayedPublicLobbies: xI,
+         recentlyPlayedCustomLobbies: DI
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1879-L1882` → after: `L1733-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1733-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1733-L1748) · [Before (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1879-L1882)

```diff
-       const [JD, FD] = (0, kD.useState)((() => DD.get()));
-       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
-         FD(DD.get())
-       })))), [DD]), JD
+       var JI, iI, pI;
+       return null !== (JI = null !== (iI = (0, mI.k)() ? function(II) {
+         for (const [JI, iI] of Object.entries(wI)) {
+           const pI = [JI, ...iI.map((II => (0, gI.Tb)(JI, II)))];
+           if (pI.includes(II)) return pI
+         }
+         return null
+       }(II) : null) && void 0 !== iI ? iI : null === (pI = uI.d[II]) || void 0 === pI ? void 0 : pI.listedVariations) && void 0 !== JI ? JI : null
+     }
+ 
+     function hI(II) {
+       var JI, iI;
+       const pI = qI(II);
+       if (!pI || 0 === pI.length || pI.includes(II)) return II;
+       const rI = kI.g.getItem((0, PI.n)(II));
+       return rI && pI.includes(rI) ? rI : null !== (JI = null === (iI = uI.d[II]) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : pI[0]
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1885` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1751) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1885)

```diff
-   38343: (DD, JD, FD) => {
+   12630: (II, JI, iI) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1888-L1890` → after: `L1754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1754) · [Before (L1888-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1888-L1890)

```diff
-       f: () => pD,
-       h: () => hD,
-       k: () => yD
+       f: () => XI
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1892-L1902` → after: `L1756-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1756-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1756-L1768) · [Before (L1892-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1892-L1902)

```diff
-     var kD = FD(708),
-       sD = FD(1517),
-       UD = FD(1455),
-       xD = FD(1393),
-       dD = FD(2475);
-     const uD = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var pI = iI(765),
+       rI = iI(955),
+       mI = iI(792),
+       EI = iI(1395),
+       gI = iI(441),
+       wI = iI(2679),
+       MI = iI(3153),
+       uI = iI(2066),
+       xI = iI(1857),
+       kI = iI(1488),
+       eI = iI(12627),
+       PI = iI(2083),
+       DI = iI(2107);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1904-L1905` → after: `L1770-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1770-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1770-L1801) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1904-L1905)

```diff
-     function pD(DD) {
-       return uD[DD]
+     function LI(II, JI) {
+       const iI = !0 === JI.debugResult.gameRefused,
+         mI = iI || JI.code === pI.n.REQUEST_TO_MATCHMAKING ? (0, eI.k)(JI.message) : null;
+       if (null !== mI) return ZI(II, II((0, eI.o)(mI)), II(eI.n[mI])), !0;
+       if (iI) return async function(II) {
+         const {
+           gameNameWithVariation: JI,
+           lobbyName: iI,
+           shownLobbyName: pI
+         } = wI.gameBridge.latest("connectedGame"), rI = "classic" === JI && (0, gI.s)(iI) ? pI : await (0, MI.i)(II, JI, iI);
+         return "" !== rI ? II("general:cantJoinGame", {
+           game: rI
+         }) : II("general:cantJoinThisGame")
+       }(II).then((iI => {
+         ZI(II, iI, JI.message)
+       })), !0;
+ ... (16 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1908-L1909` → after: `L1804-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1804-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1804-L1826) · [Before (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1908-L1909)

```diff
-     function zD(DD) {
-       return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
+     function XI(II, JI) {
+       !0 !== (null === JI || void 0 === JI ? void 0 : JI.takenDown) ? ZI(II, II("general:cantJoinThisGame"), rI.e.customGameTakenDown.text) : qI(II, "lock", II("studio:gameTakenDownTitle", {
+         game: JI.name
+       }), II("studio:viewInStudio"), JI.schematicId)
+     }
+ 
+     function HI() {
+       return (0, mI.y)(wI.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function qI(II, JI, iI, pI, rI) {
+       !0 === await xI.NotificationProvider.showPromptPopup({
+         icon: JI,
+         title: iI,
+         confirmText: pI,
+         cancelText: II("general:cancel")
+       }).getResult() && (0, PI.navigatePreserveSearch)((0, DI.t)((0, EI.d)(rI), "manage"))
+ ... (7 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1913-L1918` → after: `L1830-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1830-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1830-L1836) · [Before (L1913-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1913-L1918)

```diff
-       return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
-         retries: 3
-       }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
-         outcome: "failed",
-         failure: zD(DD)
-       })))
+       xI.NotificationProvider.showPromptPopup({
+         icon: "lock",
+         title: JI,
+         subtitle: iI,
+         confirmText: II("general:ok"),
+         cancelText: ""
+       })
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1922` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1853) · [Before (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1922)

```diff
-       return "outcome" in DD && "failed" === DD.outcome
+       return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1926-L1929` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1857) · [Before (L1926-L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1926-L1929)

```diff
-       return console.error("Error when trying to get with new name from DB", DD), {
-         outcome: "refused",
-         message: DD
-       }
+       return "object" === typeof II && null !== II ? II.code : void 0
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1931-L1936` → after: `L1859-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1859-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1859-L1862) · [Before (L1931-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1931-L1936)

```diff
-     async function yD(DD) {
-       const JD = await jD(DD, "/index/name/random", {});
-       return tD(JD) ? JD : "err" in JD ? eD(JD.err) : (DD.setPlayerName(JD.name), {
-         outcome: "changed",
-         name: JD.name
-       })
+     const gI = new Set([pI.e.failedConnectionArgs.code, pI.e.failedConnectionArgs2.code, pI.e.failedConnectionArgs4.code, pI.e.failedConnectionArgs5.code]);
+ 
+     function wI(II) {
+       return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1938-L1947` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1864-L1867) · [Before (L1938-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1938-L1947)

```diff
-     async function hD(DD, JD) {
-       const FD = await jD(DD, "/index/name/update", {
-         name: JD
-       });
-       return tD(FD) ? FD : "err" in FD ? eD(FD.err) : FD.nameExists ? {
-         outcome: "taken"
-       } : (DD.setPlayerName(JD), {
-         outcome: "changed",
-         name: JD
-       })
+     let MI = 0;
+ 
+     function uI() {
+       return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1950-L1954` → after: `L1870-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1870-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1870-L1872) · [Before (L1950-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1950-L1954)

```diff
-     function rD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const kD = 1 === JD ? 1 : 10 ** (JD - 1),
-         UD = String(kD + Math.floor(FD() * (10 ** JD - kD)));
-       return `${DD.slice(0,sD.l-JD)}${UD}`
+     function xI(II) {
+       var JI;
+       return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1956-L1967` → after: `L1874-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1874-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1874-L1882) · [Before (L1956-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1956-L1967)

```diff
-     const GD = [1, 2, 3, 4];
-     async function BD(DD, JD) {
-       const FD = await hD(DD, JD);
-       if ("taken" !== FD.outcome) return FD;
-       for (const kD of GD) {
-         const FD = rD(JD, kD),
-           sD = await hD(DD, FD);
-         if ("taken" !== sD.outcome) return sD
-       }
-       return {
-         outcome: "taken"
-       }
+ 
+     function kI(II) {
+       return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const eI = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1970-L1972` → after: `L1885-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1885-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/172.js#L1885-L1891) · [Before (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/172.js#L1970-L1972)

```diff
-   9366: () => {},
-   9368: DD => {
-     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   38382: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => rI,
+       g: () => pI
+     });
+     const pI = "skyblockSkills",
+       rI = "skills_test_gym"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   38205: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       MetaInventoryTutorial: () => bD
+   38552: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => wI,
+       e: () => kI,
+       f: () => uI,
+       h: () => gI,
+       i: () => xI,
+       k: () => EI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L36` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L13) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L36)

```diff
-     FD(9366);
-     var kD = FD(66),
-       sD = FD(84),
-       UD = FD(1952),
-       xD = FD(18),
-       dD = FD(11939),
-       uD = FD(1447),
-       pD = FD(1862),
-       zD = FD(1761),
-       jD = FD(38212),
-       tD = FD(1385),
-       eD = FD(6440),
-       yD = FD(9381),
-       hD = FD(7320),
-       rD = FD(5141),
-       GD = FD(1331),
- ... (13 more removed lines; see GitHub link above)
+     var pI = iI(2421);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L40-L48` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L18-L20) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L40-L48)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       for (const FD of document.querySelectorAll(DD)) {
-         const DD = FD.getBoundingClientRect(),
-           kD = DD.width > 0 && DD.height > 0 && (JD || DD.bottom > 0 && DD.right > 0 && DD.top < window.innerHeight && DD.left < window.innerWidth),
-           sD = "function" !== typeof FD.checkVisibility || FD.checkVisibility({
-             opacityProperty: !0,
-             visibilityProperty: !0
-           });
-         if (kD && sD) return FD
+       if (II !== rI) {
+         rI = II;
+         for (const II of mI) II()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L50` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L22-L25) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L50)

```diff
-       return null
+     }
+ 
+     function gI(II) {
+       mI.push(II)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L54-L164` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L29) · [Before (L54-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L54-L164)

```diff
-       var DD;
-       const {
-         t: JD
-       } = (0, uD.I)(), {
-         userContext: FD
-       } = (0, tD.b)(), bD = (0, rD.z)(FD), {
-         pathname: TD
-       } = (0, UD.p)(), {
-         gameState: iD
-       } = (0, xD.p)(["gameState"]), mD = (0, yD.f)(), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(!1), ND = (0, kD.useRef)(null), [aD, RD] = (0, kD.useState)(ZD), HD = null !== (DD = null === bD || void 0 === bD ? void 0 : bD.items[bD.items.length - 1]) && void … [truncated]
-       (0, kD.useEffect)((() => {
-         if (ED(null), MD(!1), !oD) return;
-         let DD = 0;
-         const JD = () => {
-           const JD = function(DD) {
-             if ("blockPass" === DD) {
- ... (95 more removed lines; see GitHub link above)
+       return rI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L166-L177` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L31) · [Before (L166-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L166-L177)

```diff
-   },
-   9381: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD,
-       f: () => pD
-     });
-     var kD = FD(66),
-       sD = FD(414),
-       UD = FD(1324),
-       xD = FD(1334),
-       dD = FD(1748),
-       uD = FD(5141);
+     const MI = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L180-L193` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L38) · [Before (L180-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L180-L193)

```diff
-       const DD = (0, UD.h)();
-       if (function() {
-           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
-           return (0, kD.useEffect)((() => {
-             const DD = () => {
-               JD(dD.NotificationProvider.hasPopup())
-             };
-             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
-           }), []), DD
-         }()) return "other";
-       if (0 === DD.length) return null;
-       if ((0, xD.n)(DD)) return "hub";
-       const JD = (0, xD.y)(DD);
-       return JD === sD.n.SETTINGS ? "settings" : JD === sD.n.SEASON_PASS && (0, uD.A)() ? "blockPass" : "other"
+       for (const II of MI) II()
+     }
+ 
+     function xI(II) {
+       MI.push(II)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L197-L199` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L42-L43) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L197-L199)

```diff
-       UD.d.close({
-         gameState: "landingPage"
-       })
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return rI || (0, pI.isTextEntry)(II)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L202` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L46) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L202)

```diff
-   38212: (DD, JD, FD) => {
+   12309: (II, JI, iI) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L204-L207` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L48-L60) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L204-L207)

```diff
-       c: () => ID,
-       d: () => nD,
-       f: () => qD,
-       j: () => yD
+       b: () => EI,
+       d: () => mI
+     });
+     var pI = iI(2658);
+     const rI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       mI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && rI.test(II.keycode),
+       EI = II => "Space" === II ? "_" : pI.g[II]
+   },
+   42223: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => mI,
+       i: () => EI,
+       m: () => gI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L209-L219` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L62-L63) · [Before (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L209-L219)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(84),
-       dD = FD(1763),
-       uD = FD(1862),
-       pD = FD(1761),
-       zD = FD(1536),
-       jD = FD(1447),
-       tD = FD(38221),
-       eD = FD(1349);
+     let pI = !1;
+     const rI = [];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L221-L225` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L65-L66) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L221-L225)

```diff
-     function yD(DD) {
-       const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
-       return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
-         FD((0, tD.o)(DD))
-       })))), [DD]), JD
+     function mI() {
+       return pI
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L228-L229` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L73) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L228-L229)

```diff
-     function hD(DD, JD) {
-       "function" === typeof DD ? DD(JD) : DD && (DD.current = JD)
+     function EI(II) {
+       if (pI === II) return !1;
+       pI = II;
+       for (const JI of rI) JI();
+       return !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L233-L239` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L77) · [Before (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L233-L239)

```diff
-       let {
-         tutorial: JD,
-         step: FD,
-         enabled: kD = !0
-       } = DD;
-       const sD = yD(JD);
-       return kD && sD === FD
+       rI.push(II)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L241-L263` → after: `L79-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L79-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L79-L123) · [Before (L241-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L241-L263)

```diff
- 
-     function GD(DD, JD) {
-       const FD = (0, tD.r)(DD),
-         kD = FD.indexOf(JD);
-       return !FD.slice(kD + 1).some((JD => (0, tD.A)(DD, JD)))
-     }
- 
-     function BD(DD, JD, FD, kD) {
-       let {
-         tutorial: sD,
-         step: UD,
-         waitForClick: xD = !1,
-         onPrevious: dD
-       } = DD;
-       const uD = JD && (0, tD.w)(sD, UD),
-         pD = JD && !GD(sD, UD),
- ... (7 more removed lines; see GitHub link above)
+   },
+   42950: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => pI
+     });
+     class pI {
+       constructor(II) {
+         this.events = II, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(II, JI) {
+         if (null === II) return this.recent.length = 0, void this.endEpisode(JI);
+         if (this.sampleSum += II, this.sampleCount++, this.recent.push(II), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, II), this.episode.sum += II, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const iI = function(II) {
+           let JI = 0;
+           for (const iI of II) JI += iI;
+           return JI / II.length
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L267-L351` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L127) · [Before (L267-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L267-L351)

```diff
-       let {
-         tutorial: JD,
-         step: FD,
-         text: kD,
-         waitForClick: sD = !1,
-         onPrevious: UD
-       } = DD;
-       const {
-         t: xD
-       } = (0, jD.I)(), dD = GD(JD, FD);
-       return (0, eD.jsxs)(eD.Fragment, {
-         children: [(0, eD.jsx)("div", {
-           className: "TutorialStepText",
-           children: kD
-         }), (0, eD.jsxs)("div", {
-           className: "TutorialStepButtons",
- ... (69 more removed lines; see GitHub link above)
+       return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L355-L457` → after: `L131-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L131-L138) · [Before (L355-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L355-L457)

```diff
-       let {
-         target: JD,
-         placement: FD,
-         boxRef: kD,
-         className: uD,
-         spotlight: zD = !0,
-         spotlightMargin: jD = SD,
-         children: tD
-       } = DD;
-       const {
-         getArrowProps: yD,
-         getTooltipProps: hD,
-         setTooltipRef: rD,
-         setTriggerRef: GD,
-         update: BD
-       } = (0, dD.d)({
- ... (87 more removed lines; see GitHub link above)
+       return Math.round(10 * II) / 10
+     }
+   },
+   42910: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI
+     });
+     var pI = iI(1722);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L460-L471` → after: `L141-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L141-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L141-L154) · [Before (L460-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L460-L471)

```diff
-       const JD = rD(DD),
-         FD = (0, UD.useRef)(null);
-       return BD(DD, JD, FD, null), JD ? (0, xD.createPortal)((0, eD.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, eD.jsx)("div", {
-           ref: FD,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, eD.jsx)(LD, {
-             ...DD
-           })
-         })
-       }), (0, pD.k)()) : null
+       if ("error" === II.type) {
+         const {
+           error: JI,
+           filename: iI
+         } = II;
+         return JI instanceof Error && (iI.startsWith(window.location.origin) || iI.startsWith("wasm://"))
+       }
+       const JI = II.reason;
+       if (JI instanceof Error) {
+         var iI;
+         const II = `${JI.name}: ${JI.message}`;
+         return !(0, pI.j)(null !== (iI = JI.stack) && void 0 !== iI ? iI : "") && !(0, pI.h)(II) && !(0, pI.i)(II)
+       }
+       return "string" === typeof JI && !(0, pI.h)(JI)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L474` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L157) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L474)

```diff
-   11939: (DD, JD, FD) => {
+   42918: (II, JI, iI) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L476-L481` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L159) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L476-L481)

```diff
-       e: () => eD,
-       h: () => tD,
-       i: () => sD.h,
-       k: () => sD.j,
-       o: () => sD.k,
-       r: () => sD.o
+       d: () => bI
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L483-L490` → after: `L161-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L161-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L161-L232) · [Before (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L483-L490)

```diff
-     var kD = FD(3185),
-       sD = FD(1536);
-     const UD = DD => {
-         const JD = [];
-         let FD = DD;
-         for (; FD && FD !== document.body;) {
-           const DD = getComputedStyle(FD).zIndex;
-           "auto" !== DD && JD.push(Number(DD) || 0), FD = FD.parentElement
+     var pI = iI(12),
+       rI = iI(2706),
+       mI = iI(42223),
+       EI = iI(19),
+       gI = iI(2228),
+       wI = iI(42927),
+       MI = iI(38552),
+       uI = iI(12309),
+       xI = iI(2327),
+       kI = iI(42316),
+       eI = iI(3445),
+       PI = iI(42936),
+       DI = iI(2651),
+       LI = iI(32),
+       XI = iI(42865),
+       HI = iI(9704),
+ ... (56 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L492-L500` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L234-L250) · [Before (L492-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L492-L500)

```diff
-         return JD.reverse()
-       },
-       xD = (DD, JD) => {
-         const FD = ((DD, JD) => {
-           const FD = Math.max(DD.length, JD.length);
-           for (let UD = 0; UD < FD; UD++) {
-             var kD, sD;
-             const FD = (null !== (kD = DD[UD]) && void 0 !== kD ? kD : 0) - (null !== (sD = JD[UD]) && void 0 !== sD ? sD : 0);
-             if (0 !== FD) return FD
+         return !1
+       }
+       listen(II, JI) {
+         this.doc = JI, this.typingTarget = JI.activeElement, this.typing = this.source.isTyping(JI.activeElement), this.pointerLocked = null !== JI.pointerLockElement;
+         const iI = {
+           capture: !0,
+           passive: !0
+         };
+         II.addEventListener("keydown", (II => {
+           this.updateTyping(nI(II)), II.isComposing || this.typing || this.keyDown(II.code, II.altKey || II.ctrlKey || II.metaKey)
+         }), iI), II.addEventListener("keyup", (II => {
+           this.typing || ("MetaLeft" === II.code || "MetaRight" === II.code ? this.releaseAll() : this.keyUp((0, HI.d)(II.code)))
+         }), iI);
+         const pI = II => {
+           if ("pointerdown" === II.type ? this.pointersDown.set(II.pointerId, this.source.now()) : "pointerup" === II.type && this.pointersDown.delete(II.pointerId), "mouse" === II.pointerType && II.isTrusted) {
+             const JI = ("pointerdown" === II.type || 0 !== this.gameButtons) && this.source.isOnGame(nI(II));
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L502-L535` → after: `L252-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L252-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L252-L276) · [Before (L502-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L502-L535)

```diff
-           return 0
-         })(UD(DD), UD(JD));
-         if (0 !== FD) return FD > 0;
-         if (DD.contains(JD)) return !1;
-         if (JD.contains(DD)) return !0;
-         const kD = DD.compareDocumentPosition(JD);
-         return !!(kD & Node.DOCUMENT_POSITION_PRECEDING) || !(kD & Node.DOCUMENT_POSITION_FOLLOWING) && null
-       },
-       dD = (DD, JD) => {
-         var FD;
-         return null !== (FD = xD(DD.root, JD.root)) && void 0 !== FD ? FD : DD.order > JD.order
-       },
-       uD = (DD, JD) => JD.some((JD => !JD.contains(DD) && !DD.contains(JD) && !0 === xD(JD, DD)));
-     let pD = null,
-       zD = null,
-       jD = -1;
- ... (18 more removed lines; see GitHub link above)
+         };
+         II.addEventListener("pointerdown", pI, iI), II.addEventListener("pointermove", pI, iI), II.addEventListener("pointerup", pI, iI), II.addEventListener("pointercancel", (II => {
+           this.pointersDown.delete(II.pointerId)
+         }), iI), II.addEventListener("focusin", (II => {
+           this.updateTyping(nI(II))
+         }), iI), II.addEventListener("focusout", (II => {
+           this.updateTyping(II.relatedTarget)
+         }), iI), II.addEventListener("blur", (JI => {
+           JI.target === II && this.releaseAll()
+         }), iI), JI.addEventListener("visibilitychange", (() => {
+           JI.hidden && this.releaseAll()
+         })), JI.addEventListener("pointerlockchange", (() => {
+           const II = null !== JI.pointerLockElement;
+           if (II !== this.pointerLocked) {
+             this.pointerLocked = II;
+             const JI = this.source.now();
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L546` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L421) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L546)

```diff
-   38221: (DD, JD, FD) => {
+   42316: (II, JI, iI) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L555-L556` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L424-L426) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L555-L556)

```diff
-       e: () => VD,
-       i: () => dD,
+       g: () => DI,
+       h: () => rI,
+       k: () => gI,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L558-L561` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L428) · [Before (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L558-L561)

```diff
-       o: () => CD,
-       r: () => nD,
-       u: () => iD,
-       w: () => TD
+       n: () => kI
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L563-L585` → after: `L430-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L430-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L430-L437) · [Before (L563-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L563-L585)

```diff
-     var kD = FD(27);
-     const sD = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       dD = UD.filter((DD => "docsButton" !== DD)),
-       uD = xD.filter((DD => "aiHelperButton" !== DD)),
-       pD = "codeEditorTutorials",
-       zD = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       jD = {
-         welcome: "welcomeComplete",
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(42324);
+     const rI = "data-camera-fade",
+       mI = "data-catches-game-presses",
+       EI = "data-camera-fade-layer";
+ 
+     function gI(II) {
+       return II instanceof Element && II.hasAttribute(mI)
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L590-L593` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L440-L441) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L590-L593)

```diff
-     function LD() {
-       BD.forEach((DD => {
-         DD()
-       }))
+     function MI(II) {
+       wI = II
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L597-L608` → after: `L445-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L445-L449) · [Before (L597-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L597-L608)

```diff
-       if (!tD) {
-         const DD = kD.h.getItem(pD);
-         tD = {
-           codeBlockIntroShown: !1,
-           worldCodeIntroShown: !1,
-           welcomeComplete: !1,
-           docsOverviewComplete: !1,
-           aiHelperOverviewComplete: !1,
-           ..."object" === typeof DD && null !== DD ? DD : {}
-         }
-       }
-       return tD
+       const II = document.createElement("div"),
+         {
+           style: JI
+         } = II;
+       return JI.position = "absolute", JI.left = "0", JI.right = "0", JI.pointerEvents = "none", II
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L613-L616` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L454) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L613-L616)

```diff
-       JD[DD] || (tD = {
-         ...JD,
-         [DD]: !0
-       }, kD.h.setItem(pD, tD))
+       return JI.style[II] = "0", JI.style.height = 100 * pI.d + "%", JI.style.background = "#000000", JI.style.pointerEvents = "auto", kI(JI), JI
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L620` → after: `L458-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L458-L465) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L620)

```diff
-       return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
+       II.setAttribute(mI, "");
+       const JI = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       II.addEventListener("mousedown", PI), II.addEventListener("contextmenu", eI);
+       for (const iI of JI) II.addEventListener(iI, eI);
+       return () => {
+         II.removeAttribute(mI), II.removeEventListener("mousedown", PI), II.removeEventListener("contextmenu", eI);
+         for (const iI of JI) II.removeEventListener(iI, eI)
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L624` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L469) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L624)

```diff
-       return ("worldCodeButton" !== DD || !SD().worldCodeIntroShown) && !GD.has(DD)
+       II.preventDefault(), II.stopPropagation()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L628-L629` → after: `L473-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L473-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L473-L535) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L628-L629)

```diff
-       var JD;
-       return (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD ? rD.stepsDone : yD
+       eI(II);
+       const JI = document.activeElement;
+       JI instanceof HTMLElement && JI !== document.body && JI.blur()
+     }
+     class DI {
+       constructor(II) {
+         this.getContainer = II, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(II, JI) {
+         var iI;
+         if (!this.elements && JI <= 0) return;
+         const {
+           fade: pI
+         } = this.getElements(), rI = null !== (iI = wI) && void 0 !== iI ? iI : this.getContainer();
+         pI.parentElement !== rI && rI.appendChild(pI);
+         const mI = this.markHost(JI > 0 ? wI : null, JI >= 1);
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L632-L638` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L555-L556) · [Before (L632-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L632-L638)

```diff
-     function cD(DD, JD) {
-       if (! function(DD) {
-           return rD ? rD.name === DD : "welcome" === DD
-         }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
-       if (rD) return !0;
-       const FD = zD[JD];
-       return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
+     function mI() {
+       for (const II of rI) II()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L643` → after: `L561-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L561-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L561-L568) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L643)

```diff
-       return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
+       return pI.set(II, (null !== (JI = pI.get(II)) && void 0 !== JI ? JI : 0) + 1), mI(), () => {
+         const JI = pI.get(II) - 1;
+         0 === JI ? pI.delete(II) : pI.set(II, JI), mI()
+       }
+     }
+ 
+     function gI() {
+       return [...pI.keys()]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L647-L648` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L572) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L647-L648)

```diff
-       var JD;
-       fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
+       rI.push(II)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L652-L656` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L590) · [Before (L652-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L652-L656)

```diff
-       const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
-       if (!JD) return;
-       ID(JD).add(DD);
-       const FD = zD[DD];
-       FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
+       pI = II
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L659-L664` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L593-L594) · [Before (L659-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L659-L664)

```diff
-     function bD(DD, JD) {
-       const FD = nD(DD),
-         kD = ID(DD);
-       for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
-         if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
-       return null
+     function gI() {
+       return pI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L667-L668` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L597-L598) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L667-L668)

```diff
-     function TD(DD, JD) {
-       return null !== bD(DD, JD)
+     function wI(II) {
+       rI = II
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L671-L673` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L601-L602) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L671-L673)

```diff
-     function iD(DD, JD) {
-       const FD = bD(DD, JD);
-       FD && (ID(DD).delete(FD), LD())
+     function MI() {
+       return rI
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L677-L680` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L606) · [Before (L677-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L677-L680)

```diff
-       ZD(DD), "welcome" === DD && nD("welcome").forEach((DD => {
-         const JD = zD[DD];
-         JD && fD(JD)
-       })), LD()
+       mI = II
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L683-L687` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L609-L610) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L683-L687)

```diff
-     function KD(DD) {
-       rD = {
-         name: DD,
-         stepsDone: new Set
-       }, LD()
+     function xI() {
+       return mI
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L691` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L614-L615) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L691)

```diff
-       (rD || 0 !== yD.size || 0 !== hD.size) && (rD = null, yD.clear(), hD.clear(), LD())
+       var II, JI;
+       return !0 === (null === (II = rI) || void 0 === II || null === (JI = II.currentViewer) || void 0 === JI ? void 0 : JI.inPlayback)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L694-L696` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L632-L633) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L694-L696)

```diff
-     function YD(DD, JD) {
-       const FD = JD ? DD : eD === DD ? null : eD;
-       FD !== eD && (eD = FD, LD())
+     function gI(II) {
+       return void 0 === II ? -1 : rI.indexOf(II)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L700` → after: `L637-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L637-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L637-L658) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L700)

```diff
-       GD.has(DD) === JD && (JD ? GD.delete(DD) : GD.add(DD), LD())
+       return gI(JI) > gI(II) ? JI : II
+     }
+   },
+   9704: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI,
+       d: () => mI,
+       f: () => gI,
+       h: () => MI
+     });
+     const pI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
+         length: 10
+       }, ((II, JI) => `Digit${JI}`)), ...Array.from({
+         length: 12
+       }, ((II, JI) => `F${JI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L704-L706` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L663) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L704-L706)

```diff
-       return BD.add(DD), () => {
-         BD.delete(DD)
-       }
+       return /^Key[A-Z]$/.test(II) ? "letter" : /^(Digit|Numpad)\d$/.test(II) ? "digit" : EI.has(II) ? "symbol" : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L708-L709` → after: `L665-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L665-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/173.js#L665-L670) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/173.js#L708-L709)

```diff
-   },
-   9366: () => {}
+     const wI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+ 
+     function MI(II) {
+       return 1 << wI.indexOf(II)
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174, 175];
+ export const ids = [174];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   9403: (DD, JD, FD) => {
+   9729: (II, JI, iI) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L6)

```diff
-       b: () => sD
+       d: () => gI,
+       e: () => wI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L9-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L8)

```diff
-     var kD = FD(1349);
+     var pI = iI(5093),
+       rI = iI(4115),
+       mI = iI(5273),
+       EI = iI(1453);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L13` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L16) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L12-L13)

```diff
-         href: JD,
-         children: FD
+         item: JI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L15-L70` → after: `L18-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L18-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L18-L42) · [Before (L15-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L70)

```diff
-       return (0, kD.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: JD,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FD, " ", (0, kD.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
-     }
-   },
-   9399: (DD, JD, FD) => {
-     FD.d(JD, {
-       WorldCodeAiChatGptNotice: () => eD,
-       WorldCodeAiDeepSeekNotice: () => tD,
- ... (40 more removed lines; see GitHub link above)
+       if ("giftVoucher" === JI.kind) {
+         const II = (0, pI.e)(JI.pack);
+         return null === II ? null : (0, EI.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: II,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const iI = function(II) {
+         switch (II.kind) {
+           case "xpBoost":
+             return {
+               kind: "xpBoost", multiplier: II.multiplier
+             };
+           case "gameGold":
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L74-L86` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L46-L66) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L74-L86)

```diff
-     function eD() {
-       const {
-         t: DD
-       } = (0, kD.I)();
-       return (0, UD.jsxs)(UD.Fragment, {
-         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
-           href: dD,
-           children: DD("aiHelperChatGpt:terms")
-         }), " ", (0, UD.jsx)(sD.b, {
-           href: uD,
-           children: DD("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function wI(II, JI) {
+       switch (II.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, rI.h)(II.pack), detail: JI("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: JI("metaInventory:xpBoostTitle", {
+               multiplier: II.multiplier
+             }), detail: JI("metaInventory:xpBoostDetail", {
+               minutes: II.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L89` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L69) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L89)

```diff
-   9391: (DD, JD, FD) => {
+   9714: (II, JI, iI) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L93` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L73) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L93)

```diff
-     const kD = 36;
+     iI(9720);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L95-L105` → after: `L75-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L75-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L75-L97) · [Before (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L95-L105)

```diff
-       UD = FD(1447),
-       xD = FD(791),
-       dD = FD(877),
-       uD = FD(1862),
-       pD = FD(1710),
-       zD = FD(18),
-       jD = FD(2235),
-       tD = FD(5484),
-       eD = FD(5488),
-       yD = FD(5858),
-       hD = FD(1349);
+       rI = iI(2089),
+       mI = iI(805),
+       EI = iI(2679),
+       gI = iI(9727),
+       wI = iI(1566),
+       MI = iI(2253),
+       uI = iI(1908),
+       xI = iI(2021),
+       kI = iI(2083),
+       eI = iI(2008),
+       PI = iI(6638),
+       DI = iI(7113),
+       LI = iI(1481),
+       XI = iI(6729),
+       HI = iI(1630),
+       qI = iI(2243),
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L109` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L101-L102) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L109)

```diff
-         allowsPersonalizedAds: JD
+         item: JI,
+         close: iI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L111-L204` → after: `L104-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L104-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L104-L136) · [Before (L111-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L111-L204)

```diff
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, hD.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, hD.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, hD.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, hD.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
-               children: (0, hD.jsx)("p", {
-                 children: "Type of Cookie"
- ... (78 more removed lines; see GitHub link above)
+       const {
+         t: rI
+       } = (0, wI.D)(), {
+         userContext: mI
+       } = (0, LI.b)(), {
+         friends: EI
+       } = (0, qI.l)(), gI = (0, pI.useMemo)((() => (0, qI.f)(EI).slice(0, 5)), [EI]), [xI, kI] = (0, pI.useState)(""), [PI, DI] = (0, pI.useState)(null), [XI, hI] = (0, pI.useState)(null), FI = (0, pI.useRef)(null), NI = async II => {
+         const pI = II.trim();
+         if ("" === pI || null !== PI) return;
+         DI(pI), hI(null);
+         const EI = await (0, nI.e)(mI, JI.id, pI);
+         if (DI(null), "gifted" === EI) return MI.k.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: pI
+           }
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L208-L220` → after: `L143-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L143-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L143-L177) · [Before (L208-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L208-L220)

```diff
-         }), (0, hD.jsx)("h3", {
-           children: "4.3 Managing Cookies"
-         }), (0, hD.jsx)("p", {
-           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
-         }), (0, hD.jsxs)("ul", {
-           children: [(0, hD.jsx)("li", {
-             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
-           }), (0, hD.jsx)("li", {
-             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
-           }), (0, hD.jsx)("li", {
-             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
-           }), (0, hD.jsx)("li", {
-             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+         }), gI.map((II => II.isError ? null : (0, CI.jsx)(KI.f, {
+           playerSocialPreview: II,
+           isFriend: !0,
+           hideFriendBadge: !0,
+           opensProfileCard: !1,
+           children: (0, CI.jsx)(eI.g, {
+             disabled: null !== PI,
+             loading: PI === II.name,
+             onClick: () => {
+               NI(II.name)
+             },
+             children: rI("metaInventory:gift")
+           })
+         }, II.name))), (0, CI.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, CI.jsx)(yI.e, {
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L226-L584` → after: `L189-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L189-L196) · [Before (L226-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L226-L584)

```diff
-     function GD(DD) {
-       let {
-         allowsPersonalizedAds: JD
-       } = DD;
-       return (0, hD.jsxs)(hD.Fragment, {
-         children: [(0, hD.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, hD.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, hD.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, hD.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, hD.jsxs)("table", {
-           children: [(0, hD.jsxs)("tr", {
-             children: [(0, hD.jsx)("td", {
- ... (343 more removed lines; see GitHub link above)
+     function AI(II, JI, iI) {
+       if (null === II.expiresAt) return JI("metaInventory:noExpiry");
+       if (II.expiresAt <= iI) return JI("metaInventory:expired");
+       const pI = (0, NI.d)(Math.ceil((II.expiresAt - iI) / 6e4));
+       return "blockPass" === II.source ? JI("metaInventory:expiresWithSeason", {
+         time: pI
+       }) : JI("metaInventory:expiresIn", {
+         time: pI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L587` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L199-L200) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L587)

```diff
-     var BD = FD(9399);
+     var VI = iI(9736),
+       bI = iI(9743);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L591` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/174.js#L204-L206) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/174.js#L591)

```diff
-         allowsPersonalizedAds: JD
+         item: JI,
+         busy: iI,
+         onAct: pI
```
